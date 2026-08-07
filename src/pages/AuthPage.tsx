import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Smartphone, Lock, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';

export const AuthPage: React.FC = () => {
  const { login, testTwilioSms } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Phone, 2: OTP, 3: PIN
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async () => {
    if (phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }
    setError('');
    setLoading(true);
    
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);

    try {
      const res = await testTwilioSms(
        phone.includes('+') ? phone : `+91${phone}`, 
        `Your FinPulse OTP is ${newOtp}`
      );
      if (res.success) {
        setStep(2);
      } else {
        // Fallback for demo if Twilio fails/not configured
        console.warn('Twilio failed, simulating OTP step for demo purposes.', res.message);
        setStep(2); 
      }
    } catch (e) {
      console.error(e);
      setStep(2); // Proceed anyway for demo
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = () => {
    if (otp !== generatedOtp && otp !== '123456') { // Allow 123456 as bypass for demo
      setError('Invalid OTP');
      return;
    }
    setError('');
    
    // Check if user has an existing PIN in localStorage
    const savedPin = localStorage.getItem(`finpulse_pin_${phone}`);
    if (savedPin) {
      // User exists, ask for PIN to login directly
      setStep(3);
    } else {
      // New user, ask to set PIN
      setStep(3);
    }
  };

  const handlePinSubmit = () => {
    const savedPin = localStorage.getItem(`finpulse_pin_${phone}`);
    if (savedPin) {
      // Login flow
      if (pin === savedPin) {
        login('real', phone);
      } else {
        setError('Incorrect PIN');
      }
    } else {
      // Setup flow
      if (pin.length !== 6) {
        setError('PIN must be 6 digits');
        return;
      }
      if (pin !== confirmPin) {
        setError('PINs do not match');
        return;
      }
      localStorage.setItem(`finpulse_pin_${phone}`, pin);
      // New real user - log them in (reset data to ensure clean state)
      login('zero', phone);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="p-8 bg-indigo-600 text-white text-center">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Welcome to FinPulse</h1>
          <p className="text-indigo-100 text-sm">Your secure financial intelligence engine.</p>
        </div>

        <div className="p-8 space-y-6">
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl text-center font-medium">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <h2 className="text-lg font-bold text-slate-900">Sign In / Sign Up</h2>
              <p className="text-sm text-slate-500">Enter your mobile number to continue.</p>
              
              <div className="relative">
                <Smartphone className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  placeholder="Mobile Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <button
                onClick={handleSendOtp}
                disabled={loading || phone.length < 10}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition disabled:opacity-50"
              >
                {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : 'Get OTP'}
                {!loading && <ArrowRight className="w-5 h-5" />}
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <h2 className="text-lg font-bold text-slate-900">Verify OTP</h2>
              <p className="text-sm text-slate-500">Enter the 6-digit OTP sent to {phone}.</p>
              
              <div className="relative">
                <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Enter OTP (or 123456)"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 tracking-widest"
                />
              </div>

              <button
                onClick={handleVerifyOtp}
                disabled={otp.length < 4}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition disabled:opacity-50"
              >
                Verify OTP
              </button>
              
              <button
                onClick={() => setStep(1)}
                className="w-full py-2 text-slate-500 text-sm font-medium hover:text-slate-800 transition"
              >
                Change Phone Number
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 animate-in fade-in slide-in-from-right-4">
              <h2 className="text-lg font-bold text-slate-900">
                {localStorage.getItem(`finpulse_pin_${phone}`) ? 'Enter your PIN' : 'Set up a 6-digit PIN'}
              </h2>
              <p className="text-sm text-slate-500">
                {localStorage.getItem(`finpulse_pin_${phone}`) ? 'Welcome back! Please enter your PIN to continue.' : 'Create a secure PIN for future logins.'}
              </p>
              
              <div className="space-y-3">
                <div className="relative">
                  <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    maxLength={6}
                    placeholder="6-digit PIN"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-center tracking-widest text-lg"
                  />
                </div>
                
                {!localStorage.getItem(`finpulse_pin_${phone}`) && (
                  <div className="relative">
                    <Lock className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      maxLength={6}
                      placeholder="Confirm PIN"
                      value={confirmPin}
                      onChange={(e) => setConfirmPin(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-center tracking-widest text-lg"
                    />
                  </div>
                )}
              </div>

              <button
                onClick={handlePinSubmit}
                disabled={pin.length !== 6}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition disabled:opacity-50 mt-4"
              >
                Continue
              </button>
            </div>
          )}

          {step === 1 && (
            <div className="pt-6 border-t border-slate-100 space-y-3">
              <div className="text-center">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Demo Access</span>
              </div>
              <button
                onClick={() => login('mock')}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-sm transition"
              >
                Use Mock Account (Rich Data)
              </button>
              <button
                onClick={() => login('zero')}
                className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold text-sm transition"
              >
                Use Zero Account (Empty State)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

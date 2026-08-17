const fs = require('fs');
let code = fs.readFileSync('src/components/LinkAccountModal.tsx', 'utf8');

code = code.replace(
  "const [discoveredAccounts, setDiscoveredAccounts] = useState<LinkedAccount[]>([]);",
  "const [discoveredAccounts, setDiscoveredAccounts] = useState<LinkedAccount[]>([]);\n  const [generatedOtp, setGeneratedOtp] = useState('');"
);

code = code.replace(
  "setOtp('');\n      setLoading(false);",
  "setOtp('');\n      setGeneratedOtp('');\n      setLoading(false);"
);

const discoverMatch = `  const handleDiscover = async () => {
    if (phone.length < 10) return;
    setLoading(true);
    // Simulate API call to Setu AA Discover Accounts
    await new Promise(r => setTimeout(r, 2000));
    setLoading(false);
    setStep(2);
  };`;

const newDiscover = `  const handleDiscover = async () => {
    if (phone.length < 10) return;
    setLoading(true);
    
    // Generate a 6-digit OTP
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);

    try {
      const res = await fetch('/api/twilio/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: phone.startsWith('+') ? phone : '+91' + phone.replace(/\\D/g, '').slice(-10),
          message: \`Your Setu Account Aggregator verification OTP is: \${newOtp}. Do not share this with anyone.\`,
        })
      });
      const data = await res.json();
      console.log('Twilio response:', data);
    } catch (e) {
      console.error('Failed to send OTP', e);
    }

    setLoading(false);
    setStep(2);
  };`;

code = code.replace(discoverMatch, newDiscover);

const verifyMatch = `  const handleVerifyOtp = async () => {
    if (otp.length < 4) return;
    setLoading(true);
    // Simulate AA Linking & Consent approval
    await new Promise(r => setTimeout(r, 2500));`;

const newVerify = `  const handleVerifyOtp = async () => {
    if (otp.length < 4) return;
    setLoading(true);

    if (otp !== generatedOtp) {
      alert("Invalid OTP. Please try again.");
      setLoading(false);
      return;
    }

    // Simulate AA Linking & Consent approval
    await new Promise(r => setTimeout(r, 2500));`;

code = code.replace(verifyMatch, newVerify);

fs.writeFileSync('src/components/LinkAccountModal.tsx', code);

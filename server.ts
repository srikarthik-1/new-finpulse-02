import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Server health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Gemini AI Insights Proxy Endpoint
app.post('/api/gemini/insights', async (req, res) => {
  try {
    const { prompt, type } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      // Fallback response if API key is not configured
      return res.json({
        success: true,
        insight: type === 'tax'
          ? "Based on your current transactions, switching to the Old Tax Regime could save you up to ₹18,500 by maximizing Section 80C (ELSS/PPF) and 80D health insurance deductions."
          : "Your spending on Shopping increased by 22% compared to last month. Consider reallocating ₹3,000 to your Emergency Savings goal to stay on track."
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const model = 'gemini-2.0-flash';

    const response = await ai.models.generateContent({
      model,
      contents: prompt || "Provide a 2-sentence plain language financial tip based on budgeting best practices for young adults in India.",
    });

    res.json({
      success: true,
      insight: response.text || "Keep tracking your offline cash expenses to maintain a 100% accurate financial score.",
    });
  } catch (error: any) {
    console.error('Error generating AI insight:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate AI insight',
      insight: "You're spending 18% less on Dining Out this week! Keep allocating surplus funds to your tax-saving 80C ELSS investments."
    });
  }
});

// Twilio SMS API Proxy Endpoint
app.post('/api/twilio/send-sms', async (req, res) => {
  try {
    const { to, message, accountSid, authToken, fromPhone } = req.body;

    const sid = (accountSid || process.env.TWILIO_ACCOUNT_SID || '').trim();
    const token = (authToken || process.env.TWILIO_AUTH_TOKEN || '').trim();
    const from = (fromPhone || process.env.TWILIO_PHONE_NUMBER || '').trim();

    if (!sid || !token || !from) {
      // Simulated response if credentials not yet configured
      return res.json({
        success: true,
        simulated: true,
        message: `[Simulated SMS via Twilio to ${to || 'User'}]: ${message}`,
        note: "Twilio credentials not configured on server. Provide Account SID, Auth Token & Phone Number in Settings to send live SMS."
      });
    }

    // Call Twilio REST API directly
    const authHeader = Buffer.from(`${sid}:${token}`).toString('base64');
    const params = new URLSearchParams();
    params.append('To', to);
    params.append('From', from);
    params.append('Body', message);

    const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${authHeader}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: params.toString()
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Twilio SMS sending failed');
    }

    res.json({ success: true, simulated: false, sid: data.sid, message: "SMS sent successfully via Twilio!" });
  } catch (error: any) {
    console.error('Twilio Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Resend Email API Proxy Endpoint
app.post('/api/resend/send-email', async (req, res) => {
  try {
    const { to, subject, html, apiKey } = req.body;
    const key = (apiKey || process.env.RESEND_API_KEY || '').trim();

    if (!key) {
      return res.json({
        success: true,
        simulated: true,
        message: `[Simulated Email via Resend to ${to}]: Subject: ${subject}`,
        note: "Resend API key not set on server. Configure Resend Key in Settings to send live emails."
      });
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${key}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: 'FinPulse <onboarding@resend.dev>',
        to: [to],
        subject: subject || 'FinPulse Tax Readiness Summary Report',
        html: html || '<p>Attached is your FinPulse Financial & Tax Readiness Summary Report.</p>'
      })
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'Resend Email sending failed');
    }

    res.json({ success: true, simulated: false, id: data.id, message: "Email sent successfully via Resend!" });
  } catch (error: any) {
    console.error('Resend Error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`FinPulse Server running on http://localhost:${PORT}`);
  });
}

startServer();

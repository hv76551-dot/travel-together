const emailService = require('../services/emailService');

const getFromAddress = () => process.env.EMAIL_FROM || process.env.EMAIL_USER;

const ensureTransporter = async () => {
  if (!emailService.transporter) {
    console.log('Email transporter not initialized. Attempting to initialize...');
    await emailService.initializeTransporter();
  }
  return emailService.transporter;
};

const sendLoginNotificationEmail = async (user) => {
  try {
    const transporter = await ensureTransporter();
    if (!transporter) {
      console.warn('Email service is disabled. Skipping login notification email.');
      return;
    }
    const mail = {
      from: getFromAddress(),
      to: user.email,
      subject: 'Login Notification',
      html: (() => {
        const baseUrl = process.env.FRONTEND_URL || process.env.CLIENT_URL || 'http://localhost:3000';
        return `
          <div style="background-color:#f4f7fb;padding:24px 0;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
            <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,0.06);">
              <div style="background:linear-gradient(90deg,#2563eb,#0ea5e9);padding:18px 24px;color:#ffffff;">
                <h1 style="margin:0;font-size:20px;letter-spacing:0.3px;">TravelApp Security Alert</h1>
              </div>
              <div style="padding:24px;">
                <p style="margin:0 0 12px;font-size:16px;">Hello <strong>${user.firstName || 'Traveler'}</strong>,</p>
                <p style="margin:0 0 16px;line-height:1.6;font-size:15px;">
                  We noticed a successful sign‑in to your TravelApp account. If this was you, no action is needed.
                </p>
                <div style="background:#f1f5f9;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;margin:16px 0;font-size:14px;">
                  <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;">
                    <span style="width:8px;height:8px;border-radius:50%;background:#22c55e;display:inline-block;"></span>
                    <strong>Details</strong>
                  </div>
                  <ul style="padding-left:18px;margin:0;">
                    <li style="margin:4px 0;">Time: ${new Date().toLocaleString()}</li>
                    <li style="margin:4px 0;">Account: ${user.email}</li>
                  </ul>
                </div>
                <p style="margin:0 0 16px;line-height:1.6;font-size:15px;">
                  Didn’t recognize this activity? Please secure your account immediately.
                </p>
                <div style="text-align:center;margin:22px 0;">
                  <a href="${baseUrl}/profile" style="background:#2563eb;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:8px;display:inline-block;font-weight:600;">Review Account</a>
                </div>
                <p style="margin:0;color:#64748b;font-size:13px;">Safe travels and happy planning! — The TravelApp Team</p>
              </div>
            </div>
            <div style="max-width:560px;margin:12px auto 0;text-align:center;color:#94a3b8;font-size:12px;">
              You’re receiving this email because login alerts are enabled for your account.
            </div>
          </div>`;
      })()
    };
    console.log('Sending login notification email:', {
      to: mail.to,
      from: mail.from,
      subject: mail.subject
    });
    const info = await transporter.sendMail(mail);
    console.log('Login notification email result:', {
      messageId: info.messageId,
      response: info.response,
      accepted: info.accepted,
      rejected: info.rejected
    });
  } catch (err) {
    console.error('Login notification email failed:', err);
  }
};

const sendWelcomeEmail = async (user) => {
  try {
    const transporter = await ensureTransporter();
    if (!transporter) {
      console.warn('Email service is disabled. Skipping welcome email.');
      return;
    }
    const baseUrl = process.env.FRONTEND_URL || process.env.CLIENT_URL || 'http://localhost:3000';
    await transporter.sendMail({
      from: getFromAddress(),
      to: user.email,
      subject: 'Welcome to Our App!',
      html: `
        <div style="background-color:#f4f7fb;padding:24px 0;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
          <div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 6px 18px rgba(0,0,0,0.06);">
            <div style="background:linear-gradient(90deg,#22c55e,#06b6d4);padding:18px 24px;color:#ffffff;">
              <h1 style="margin:0;font-size:20px;letter-spacing:0.3px;">Welcome to TravelApp</h1>
            </div>
            <div style="padding:24px;">
              <p style="margin:0 0 12px;font-size:16px;">Hey <strong>${user.firstName || 'Traveler'}</strong>,</p>
              <p style="margin:0 0 16px;line-height:1.6;font-size:15px;">
                We're thrilled to have you on board. Discover destinations, plan smart, and collaborate with friends — all in one place.
              </p>
              <ul style="padding-left:18px;margin:0 0 16px;color:#334155;font-size:14px;">
                <li style="margin:6px 0;">Personalized trip recommendations</li>
                <li style="margin:6px 0;">Real‑time itinerary collaboration</li>
                <li style="margin:6px 0;">Smart tools for budgets, weather and more</li>
              </ul>
              <div style="text-align:center;margin:22px 0;">
                <a href="${baseUrl}" style="background:#10b981;color:#ffffff;text-decoration:none;padding:12px 20px;border-radius:8px;display:inline-block;font-weight:600;">Start Exploring</a>
              </div>
              <p style="margin:0;color:#64748b;font-size:13px;">Have questions? Just reply to this email — we’re here to help.</p>
            </div>
          </div>
        </div>
      `
    });
  } catch (err) {
    console.error('Welcome email failed:', err);
  }
};

module.exports = { sendLoginNotificationEmail, sendWelcomeEmail };
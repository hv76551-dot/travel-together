const nodemailer = require('nodemailer');

class EmailService {
  constructor() {
    // Debug logging for SMTP configuration
    console.log('Email Configuration:');
    console.log('EMAIL_USER:', process.env.EMAIL_USER ? 'Set' : 'Not set');
    console.log('EMAIL_PASSWORD:', (process.env.EMAIL_PASSWORD || process.env.EMAIL_PASS) ? 'Set' : 'Not set');
    console.log('EMAIL_HOST:', process.env.EMAIL_HOST || 'gmail (default)');
    console.log('EMAIL_PORT:', process.env.EMAIL_PORT || '(default)');
    console.log('EMAIL_SECURE:', process.env.EMAIL_SECURE || '(default)');
    console.log('CLIENT_URL:', process.env.CLIENT_URL);
    console.log('FRONTEND_URL:', process.env.FRONTEND_URL);

    this.initializeTransporter();
  }

  async initializeTransporter() {
    // Check if email configuration exists
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASSWORD || process.env.EMAIL_PASS;

    if (!emailUser || !emailPass) {
      console.warn('Email configuration missing. Email service will be disabled.');
      console.warn('Missing variables:', {
        EMAIL_USER: !emailUser,
        EMAIL_PASSWORD_or_PASS: !emailPass
      });
      this.transporter = null;
      return;
    }

    try {
      // Create transporter
      const hasCustomSmtp = !!process.env.EMAIL_HOST;
      if (hasCustomSmtp) {
        this.transporter = nodemailer.createTransport({
          host: process.env.EMAIL_HOST,
          port: process.env.EMAIL_PORT ? Number(process.env.EMAIL_PORT) : 587,
          secure: process.env.EMAIL_SECURE ? process.env.EMAIL_SECURE === 'true' : false,
          auth: { user: emailUser, pass: emailPass }
        });
      } else {
        // Default to Gmail
        this.transporter = nodemailer.createTransport({
          host: 'smtp.gmail.com',
          port: 465,
          secure: true,
          auth: { user: emailUser, pass: emailPass }
        });
      }

      // Verify connection
      await this.transporter.verify();
      console.log('Email server is ready to send emails');
    } catch (error) {
      console.error('Failed to initialize email connection:', error);
      this.transporter = null;
    }
  }

  async sendCollaborationInvite(tripId, email) {
    try {
      // If transporter is not initialized, try to initialize it
      if (!this.transporter) {
        console.log('Transporter not initialized, attempting to initialize...');
        await this.initializeTransporter();
      }

      if (!this.transporter) {
        console.warn('Email service is disabled. Skipping email send.');
        return { success: false, message: 'Email service is not configured' };
      }

      // Verify SMTP connection before sending
      try {
        await this.transporter.verify();
      } catch (verifyError) {
        console.error('Email connection verification failed:', verifyError);
        // Try to reinitialize the transporter
        await this.initializeTransporter();
        if (!this.transporter) {
          return { success: false, message: 'Email connection failed' };
        }
      }

      // Use configured base URL when available
      const baseUrl = process.env.FRONTEND_URL || process.env.CLIENT_URL || 'http://localhost:3001';
      const collaborationUrl = `${baseUrl}/trips/${tripId}/collaboration`;

      console.log('Sending collaboration invite with URL:', collaborationUrl);

      // Send the email
      const info = await this.transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Trip Collaboration Invitation',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h1 style="color: #2196F3;">You've been invited to collaborate on a trip!</h1>
            <p>Someone has invited you to collaborate on their trip in TravelApp.</p>
            <p>Click the button below to accept the invitation:</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${collaborationUrl}" 
                 style="background-color: #2196F3; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px;">
                Accept Invitation
              </a>
            </div>
            <p style="color: #666; font-size: 14px;">
              If you didn't expect this invitation, you can safely ignore this email.
            </p>
            <p style="color: #666; font-size: 12px; margin-top: 20px;">
              If the button above doesn't work, copy and paste this link into your browser:<br>
              ${collaborationUrl}
            </p>
          </div>
        `
      });
      
      console.log(`Successfully sent collaboration invite to ${email} for trip ${tripId}`);
      console.log('Email details:', {
        messageId: info.messageId,
        response: info.response,
        accepted: info.accepted,
        rejected: info.rejected
      });
      
      return { success: true, message: 'Invitation sent successfully' };
    } catch (error) {
      console.error('Error sending collaboration invite:', error);
      return { 
        success: false, 
        message: `Failed to send invitation email: ${error.message}`,
        error: error
      };
    }
  }
}

module.exports = new EmailService(); 
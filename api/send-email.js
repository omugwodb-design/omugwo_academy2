import nodemailer from 'nodemailer';

/**
 * API endpoint for sending emails
 * Supports both Resend and Custom SMTP
 */
export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { to, subject, html, text, from } = req.body;

  if (!to || !subject || (!html && !text)) {
    return res.status(400).json({ error: 'Missing required fields: to, subject, and html or text' });
  }

  // Supabase Configuration
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;

  try {
    let emailSettings = null;
    // 1. Check if test settings are provided
    if (req.body.testSettings) {
      emailSettings = req.body.testSettings;
    } 
    // 2. Otherwise fetch from Supabase
    else if (serviceRoleKey && supabaseUrl) {
      try {
        const configResponse = await fetch(`${supabaseUrl}/rest/v1/site_config?select=global_styles&order=updated_at.desc&limit=1`, {
          headers: {
            'apikey': serviceRoleKey,
            'Authorization': `Bearer ${serviceRoleKey}`,
          },
        });

        if (configResponse.ok) {
          const configData = await configResponse.json();
          if (configData && configData[0]?.global_styles?.admin_settings) {
            emailSettings = configData[0].global_styles.admin_settings;
          }
        }
      } catch (err) {
        console.error('Error fetching site settings for email:', err);
      }
    }

    // Determine which service to use
    // Priority: SMTP (if enabled and configured) > Resend
    const useSmtp = emailSettings?.useSmtp && emailSettings?.smtpHost && emailSettings?.smtpUser && emailSettings?.smtpPass;
    const fromAddress = from || emailSettings?.emailSenderAddress || 'Omugwo Academy <noreply@omugwo.academy>';
    const fromName = emailSettings?.emailSenderName || 'Omugwo Academy';

    if (useSmtp) {
      console.log('Sending email via SMTP...');
      const transporter = nodemailer.createTransport({
        host: emailSettings.smtpHost,
        port: parseInt(emailSettings.smtpPort) || 587,
        secure: emailSettings.smtpSecure || false,
        auth: {
          user: emailSettings.smtpUser,
          pass: emailSettings.smtpPass,
        },
      });

      const info = await transporter.sendMail({
        from: `"${fromName}" <${fromAddress.includes('<') ? fromAddress.split('<')[1].replace('>', '') : fromAddress}>`,
        to: Array.isArray(to) ? to.join(', ') : to,
        replyTo: emailSettings.replyToEmail || fromAddress,
        subject,
        text,
        html,
      });

      return res.status(200).json({ success: true, id: info.messageId });
    } else {
      // Fallback to Resend
      const RESEND_API_KEY = process.env.RESEND_API_KEY;
      if (!RESEND_API_KEY) {
        console.error('Email service not fully configured (No SMTP settings and no RESEND_API_KEY)');
        return res.status(500).json({ error: 'Email service not configured' });
      }

      console.log('Sending email via Resend...');
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: fromAddress,
          to: Array.isArray(to) ? to : [to],
          subject,
          html,
          text,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error('Resend API error:', data);
        return res.status(response.status).json({ 
          error: data.message || 'Failed to send email' 
        });
      }

      return res.status(200).json({ success: true, id: data.id });
    }
  } catch (error) {
    console.error('Error in email service:', error);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}

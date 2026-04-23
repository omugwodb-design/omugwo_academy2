import nodemailer from 'nodemailer';

/**
 * API endpoint for creating users via Supabase Admin API
 * Uses service role key server-side to avoid exposing it to the client
 * Sends invitation email with magic link for account setup
 */

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Check for service role key
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const resendApiKey = process.env.RESEND_API_KEY;
  const appUrl = process.env.VITE_APP_URL || process.env.APP_URL || 'http://localhost:3000';

  if (!serviceRoleKey || !supabaseUrl) {
    console.error('Missing SUPABASE_SERVICE_ROLE_KEY or SUPABASE_URL');
    return res.status(500).json({ error: 'Server configuration error' });
  }

  try {
    const { email, fullName, role, sendInvite } = req.body;

    if (!email || !fullName) {
      return res.status(400).json({ error: 'Email and full name are required' });
    }

    // Create user using Supabase Admin API with service role key
    const response = await fetch(`${supabaseUrl}/auth/v1/admin/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': serviceRoleKey,
        'Authorization': `Bearer ${serviceRoleKey}`,
      },
      body: JSON.stringify({
        email,
        email_confirm: sendInvite ? false : true,
        user_metadata: {
          full_name: fullName,
          role: role || 'student',
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Supabase admin createUser error:', data);
      return res.status(response.status).json({ 
        error: data.message || data.error_description || 'Failed to create user' 
      });
    }

    // Generate a magic link for the user to set up their account
    if (sendInvite) {
      const magicLinkResponse = await fetch(`${supabaseUrl}/auth/v1/magiclink`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'apikey': serviceRoleKey,
          'Authorization': `Bearer ${serviceRoleKey}`,
        },
        body: JSON.stringify({
          email,
          options: {
            emailRedirectTo: `${appUrl}/dashboard`
          }
        }),
      });

      if (!magicLinkResponse.ok) {
        console.error('Failed to send magic link, trying custom email');
        
        // Fetch SMTP/Email settings from DB
        let emailSettings = null;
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
        } catch (e) {
          console.error('Error fetching email settings:', e);
        }

        const inviteUrl = `${appUrl}/auth/setup?email=${encodeURIComponent(email)}`;
        const emailSubject = 'Welcome to Omugwo Academy - Set Up Your Account';
        const emailHtml = `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
              <h1 style="color: #2563eb; margin: 0;">Welcome to Omugwo Academy!</h1>
            </div>
            <p style="font-size: 16px; color: #333;">Hi ${fullName},</p>
            <p style="font-size: 16px; color: #333;">
              An account has been created for you on Omugwo Academy. You have been assigned the role of <strong>${role || 'student'}</strong>.
            </p>
            <p style="font-size: 16px; color: #333;">
              Click the button below to set up your account and get started:
            </p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${inviteUrl}" style="background-color: #2563eb; color: white; padding: 12px 30px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">
                Set Up My Account
              </a>
            </div>
            <p style="font-size: 14px; color: #666;">
              If you did not expect this email, you can safely ignore it.
            </p>
            <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
            <p style="font-size: 12px; color: #999; text-align: center;">
              © ${new Date().getFullYear()} Omugwo Academy. All rights reserved.
            </p>
          </div>
        `;

        const useSmtp = emailSettings?.useSmtp && emailSettings?.smtpHost && emailSettings?.smtpUser && emailSettings?.smtpPass;
        const fromAddress = emailSettings?.emailSenderAddress || 'support@omugwo.academy';
        const fromName = emailSettings?.emailSenderName || 'Omugwo Academy';

        if (useSmtp) {
          try {
            const transporter = nodemailer.createTransport({
              host: emailSettings.smtpHost,
              port: parseInt(emailSettings.smtpPort) || 587,
              secure: emailSettings.smtpSecure || false,
              auth: { user: emailSettings.smtpUser, pass: emailSettings.smtpPass }
            });
            await transporter.sendMail({
              from: `"${fromName}" <${fromAddress.includes('<') ? fromAddress.split('<')[1].replace('>', '') : fromAddress}>`,
              to: email,
              subject: emailSubject,
              html: emailHtml
            });
          } catch (smtpErr) {
            console.error('SMTP Invite Error:', smtpErr);
          }
        } else if (resendApiKey) {
          await fetch('https://api.resend.com/emails', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${resendApiKey}`,
            },
            body: JSON.stringify({
              from: `${fromName} <${fromAddress}>`,
              to: [email],
              subject: emailSubject,
              html: emailHtml,
            }),
          });
        }
      }
    }

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error('Error in admin-create-user:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

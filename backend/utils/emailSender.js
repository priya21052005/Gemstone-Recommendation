const nodemailer = require('nodemailer');

/**
 * Sends an email with optional attachments.
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.html - Email body (HTML)
 * @param {Array} options.attachments - Email attachments (e.g. PDF buffer)
 * @returns {Promise<Object>} - Object indicating status
 */
const sendEmail = async (options) => {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;

  // Check if SMTP is configured
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.warn('[Email Utility] SMTP is not fully configured. Email was not sent. Logged content:');
    console.warn(`To: ${options.to}`);
    console.warn(`Subject: ${options.subject}`);
    return {
      success: false,
      message: 'SMTP is not configured in environment variables. Email could not be sent.',
    };
  }

  try {
    // Create reusable transporter object
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: parseInt(SMTP_PORT) || 587,
      secure: parseInt(SMTP_PORT) === 465, // true for 465, false for other ports
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
      },
    });

    // Send mail with defined transport object
    const info = await transporter.sendMail({
      from: SMTP_FROM || '"Gemstone Recommendations" <no-reply@gemstoneapp.com>',
      to: options.to,
      subject: options.subject,
      html: options.html,
      attachments: options.attachments || [],
    });

    console.log(`[Email Utility] Message sent: ${info.messageId}`);
    return {
      success: true,
      messageId: info.messageId,
    };
  } catch (error) {
    console.error(`[Email Utility] Error sending email: ${error.message}`);
    return {
      success: false,
      message: error.message,
    };
  }
};

module.exports = { sendEmail };

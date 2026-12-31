const nodemailer = require("nodemailer");

function createTransporter() {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null;
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

async function sendAdminEmail({ subject, html, replyTo }) {
  const transporter = createTransporter();
  const adminRecipient = process.env.ADMIN_EMAIL || process.env.EMAIL_USER;

  if (!transporter || !adminRecipient) {
    console.warn("Email skipped: missing EMAIL_USER, EMAIL_PASS, or ADMIN_EMAIL");
    return false;
  }

  await transporter.sendMail({
    from: `"Tutu Lulu Tourism" <${process.env.EMAIL_USER}>`,
    to: adminRecipient,
    ...(replyTo ? { replyTo } : {}),
    subject,
    html,
  });

  return true;
}

module.exports = { sendAdminEmail };
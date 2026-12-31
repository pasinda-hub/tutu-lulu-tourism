import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;

export async function sendAdminEmail({ subject, html, text, replyTo }) {
  const to = process.env.ADMIN_EMAIL || "pasindahimantha7@gmail.com";
  const from = process.env.RESEND_FROM || "Tutu & Lulu <onboarding@resend.dev>";

  if (!resend) {
    console.warn("RESEND_API_KEY is missing; skipping admin email.");
    return { skipped: true };
  }

  const { data, error } = await resend.emails.send({
    from,
    to,
    subject,
    html,
    text,
    ...(replyTo ? { replyTo } : {}),
  });

  if (error) {
    console.error("Resend email error:", error);
    throw new Error(error.message || "Failed to send admin email");
  }

  return data;
}
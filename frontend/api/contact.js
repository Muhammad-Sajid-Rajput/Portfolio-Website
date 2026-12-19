// Vercel serverless function: receives portfolio contact form submissions
// and forwards them by email through Resend.
// Required environment variable in Vercel: RESEND_API_KEY
// Optional: CONTACT_RECEIVER (defaults to Muhammad's inbox)

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const limits = { nameMax: 80, emailMax: 254, subjectMax: 150, messageMax: 2000 };

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export default async function handler(request, response) {
  if (request.method !== "POST") {
    return response.status(405).json({ message: "Method not allowed." });
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactReceiver =
    process.env.CONTACT_RECEIVER?.trim() || "muhammadsajidrajput20@gmail.com";

  if (!resendApiKey) {
    return response.status(500).json({
      message:
        "The contact form is not configured yet. Please email me directly at muhammadsajidrajput20@gmail.com.",
    });
  }

  const body =
    typeof request.body === "string"
      ? JSON.parse(request.body || "{}")
      : request.body || {};
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();

  if (!name || !email || !message) {
    return response
      .status(400)
      .json({ message: "Please provide name, email, and message." });
  }
  if (name.length > limits.nameMax) {
    return response.status(400).json({
      message: `Name is too long. Maximum ${limits.nameMax} characters allowed.`,
    });
  }
  if (email.length > limits.emailMax || !emailPattern.test(email)) {
    return response
      .status(400)
      .json({ message: "Please provide a valid email address." });
  }
  if (subject.length > limits.subjectMax) {
    return response.status(400).json({
      message: `Subject is too long. Maximum ${limits.subjectMax} characters allowed.`,
    });
  }
  if (message.length > limits.messageMax) {
    return response.status(400).json({
      message: `Message is too long. Maximum ${limits.messageMax} characters allowed.`,
    });
  }

  const subjectLine = subject
    ? `New Contact | ${subject} | ${name}`
    : `New Contact | ${name}`;

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <contact@muhammadsajid.dev>",
        to: [contactReceiver],
        reply_to: email,
        subject: subjectLine,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        html: `<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#1a1a1a;">
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          ${subject ? `<p><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ""}
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
        </div>`,
      }),
    });

    if (!resendResponse.ok) {
      console.error("Resend request failed with status", resendResponse.status);
      return response.status(502).json({
        message:
          "Your message could not be sent right now. Please email me directly at muhammadsajidrajput20@gmail.com.",
      });
    }

    return response.status(200).json({
      message: "Message sent successfully. I will get back to you soon.",
    });
  } catch (error) {
    console.error("Contact form error:", error?.message || error);
    return response.status(500).json({
      message:
        "Your message could not be sent right now. Please email me directly at muhammadsajidrajput20@gmail.com.",
    });
  }
}

import { NextResponse } from "next/server";
import { PROFILE } from "@/lib/constants";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot field
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }

  // Silently ignore bot submissions that fill the hidden honeypot field
  if (body.website && body.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Submission could not be processed." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter your full name (2–120 characters)." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email) || email.length > 200) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (subject.length < 3 || subject.length > 160) {
    return NextResponse.json(
      { error: "Please enter a brief subject (3–160 characters)." },
      { status: 400 }
    );
  }
  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { error: "Please enter a message (10–4000 characters)." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const web3FormsKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || PROFILE.email;
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || "onboarding@resend.dev";

  if (resendKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        }),
      });

      if (!response.ok) {
        const errText = await response.text().catch(() => "");
        console.error("Resend delivery failed:", response.status, errText);
        return NextResponse.json(
          {
            error:
              "Email delivery service rejected the message. Please contact varshinisridhar06@gmail.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ success: true });
    } catch (error) {
      console.error("Resend network error:", error);
      return NextResponse.json(
        {
          error:
            "Unable to reach the email service right now. Please try emailing directly.",
        },
        { status: 502 }
      );
    }
  }

  if (web3FormsKey) {
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message,
          from_name: "Varshini Sridhar Portfolio",
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
      } | null;

      if (!response.ok || !data?.success) {
        return NextResponse.json(
          {
            error:
              "Unable to deliver your message via Web3Forms. Please email varshinisridhar06@gmail.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({ success: true });
    } catch (error) {
      console.error("Web3Forms network error:", error);
      return NextResponse.json(
        {
          error:
            "Network error while sending message. Please try emailing directly.",
        },
        { status: 502 }
      );
    }
  }

  // Honest fallback — never fake a successful send when no mail provider is configured.
  return NextResponse.json(
    {
      configured: false,
      error:
        "Direct server email delivery is not yet configured on this deployment. Add RESEND_API_KEY or WEB3FORMS_ACCESS_KEY to enable it, or use the pre-filled email button below to send directly from your email app.",
    },
    { status: 503 }
  );
}

import { NextRequest, NextResponse } from "next/server";

type ContactPayload = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
};

type FieldErrors = Partial<Record<keyof ContactPayload, string>>;

const SUBJECT_OPTIONS = new Set([
  "Architecture Consulting",
  "Product Development",
  "Technical Advisory",
  "Other"
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

type RateLimitEntry = {
  count: number;
  resetAt: number;
};

const globalForRateLimit = globalThis as typeof globalThis & {
  contactRateLimit?: Map<string, RateLimitEntry>;
};

const rateLimitStore = globalForRateLimit.contactRateLimit ?? new Map<string, RateLimitEntry>();
globalForRateLimit.contactRateLimit = rateLimitStore;

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0]?.trim() ?? "unknown";
  }

  const realIp = request.headers.get("x-real-ip");
  return realIp?.trim() || "unknown";
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const existing = rateLimitStore.get(ip);

  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }

  existing.count += 1;
  rateLimitStore.set(ip, existing);
  return true;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateContactPayload(payload: ContactPayload): { valid: boolean; errors: FieldErrors } {
  const errors: FieldErrors = {};

  if (!payload.name || payload.name.trim().length < 2 || payload.name.trim().length > 100) {
    errors.name = "Name must be between 2 and 100 characters.";
  }

  if (!payload.email || !isValidEmail(payload.email.trim())) {
    errors.email = "Please provide a valid email address.";
  }

  if (!payload.subject || !SUBJECT_OPTIONS.has(payload.subject)) {
    errors.subject = "Please choose a valid subject.";
  }

  const messageLength = payload.message?.trim().length ?? 0;
  if (messageLength < 20 || messageLength > 3000) {
    errors.message = "Message must be between 20 and 3000 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

function formatTextBody(payload: ContactPayload): string {
  return [
    "New portfolio contact submission",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Subject: ${payload.subject}`,
    "",
    "Message:",
    payload.message,
    "",
    "---",
    "Sent from: paschalokafor portfolio contact form"
  ].join("\n");
}

async function sendViaResend(payload: ContactPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    throw new Error("Resend configuration is incomplete.");
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email,
      subject: `[Portfolio] ${payload.subject} - ${payload.name}`,
      text: formatTextBody(payload)
    })
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Resend failed: ${details}`);
  }
}

async function sendViaSendGrid(payload: ContactPayload): Promise<void> {
  const apiKey = process.env.SENDGRID_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !from || !to) {
    throw new Error("SendGrid configuration is incomplete.");
  }

  const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      personalizations: [
        {
          to: [{ email: to }],
          subject: `[Portfolio] ${payload.subject} - ${payload.name}`
        }
      ],
      from: { email: from },
      reply_to: { email: payload.email },
      content: [
        {
          type: "text/plain",
          value: formatTextBody(payload)
        }
      ]
    })
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`SendGrid failed: ${details}`);
  }
}

async function sendContactEmail(payload: ContactPayload): Promise<"resend" | "sendgrid"> {
  if (process.env.RESEND_API_KEY) {
    await sendViaResend(payload);
    return "resend";
  }

  if (process.env.SENDGRID_API_KEY) {
    await sendViaSendGrid(payload);
    return "sendgrid";
  }

  throw new Error("No email provider configured. Set RESEND_API_KEY or SENDGRID_API_KEY.");
}

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          success: false,
          message: "Too many submissions. Please try again in a few minutes."
        },
        { status: 429 }
      );
    }

    const payload = (await request.json()) as ContactPayload;

    if (payload.website && payload.website.trim().length > 0) {
      return NextResponse.json({ success: true, message: "Message received." }, { status: 200 });
    }

    const normalizedPayload: ContactPayload = {
      name: payload.name?.trim() ?? "",
      email: payload.email?.trim() ?? "",
      subject: payload.subject?.trim() ?? "",
      message: payload.message?.trim() ?? "",
      website: payload.website?.trim() ?? ""
    };

    const validation = validateContactPayload(normalizedPayload);
    if (!validation.valid) {
      return NextResponse.json(
        {
          success: false,
          message: "Please correct the highlighted fields.",
          errors: validation.errors
        },
        { status: 400 }
      );
    }

    const provider = await sendContactEmail(normalizedPayload);

    return NextResponse.json(
      {
        success: true,
        message: "Message sent successfully. I will get back to you shortly.",
        provider
      },
      { status: 200 }
    );
  } catch (error) {
    const details = error instanceof Error ? error.message : "Unknown server error";

    return NextResponse.json(
      {
        success: false,
        message: "Unable to send message right now. Please email me directly at paschalokafor450@gmail.com.",
        details
      },
      { status: 500 }
    );
  }
}

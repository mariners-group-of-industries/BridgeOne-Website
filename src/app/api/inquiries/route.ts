import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import fs from "fs/promises";
import path from "path";

const TARGET_EMAIL = process.env.NOTIFICATION_EMAIL || "bridgeone27@gmail.com";

interface InquiryData {
  id: string;
  name: string;
  phone: string;
  email?: string;
  company?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  source?: string;
  createdAt: string;
}

// Persist inquiries locally so no leads are ever lost
async function saveInquiryLocally(inquiry: InquiryData): Promise<boolean> {
  try {
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "inquiries.json");
    let existing: InquiryData[] = [];

    try {
      const content = await fs.readFile(filePath, "utf-8");
      existing = JSON.parse(content);
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }

    existing.unshift(inquiry);
    // Keep last 500 records
    if (existing.length > 500) existing = existing.slice(0, 500);

    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error("[INQUIRY_STORAGE_ERROR]: Failed to save inquiry to file:", err);
    return false;
  }
}

const escapeHtml = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// Send email to bridgeone27@gmail.com via Nodemailer (Gmail SMTP or custom SMTP)
async function sendNotificationEmail(raw: InquiryData) {
  // Escape all user-supplied values before they are interpolated into the HTML email.
  const inquiry = Object.fromEntries(
    Object.entries(raw).map(([k, v]) => [k, typeof v === "string" ? escapeHtml(v) : v])
  ) as InquiryData;
  const user = process.env.GMAIL_USER || process.env.SMTP_USER || "bridgeone27@gmail.com";
  const pass = process.env.GMAIL_APP_PASSWORD || process.env.SMTP_PASS || process.env.SMTP_PASSWORD;
  const host = process.env.SMTP_HOST || "smtp.gmail.com";
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = process.env.SMTP_SECURE === "false" ? false : port === 465;

  if (!pass) {
    console.warn(
      `[EMAIL_NOTICE]: GMAIL_APP_PASSWORD / SMTP_PASS is not set in environment or .env.local. ` +
      `The inquiry has been safely saved to data/inquiries.json. ` +
      `To receive emails directly in ${TARGET_EMAIL}, create a 16-character App Password at https://myaccount.google.com/apppasswords and set GMAIL_APP_PASSWORD in .env.local.`
    );
    return { sent: false, reason: "credentials_missing" };
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: {
      user,
      pass,
    },
  });

  const cleanedPhone = inquiry.phone.replace(/\D/g, "");
  const waLink = cleanedPhone ? `https://wa.me/${cleanedPhone}` : "";
  const telLink = `tel:${inquiry.phone}`;

  const subject = `🚨 [BridgeOne Lead] ${inquiry.name} - ${inquiry.service || "New Inquiry"}`;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>${subject}</title>
      </head>
      <body style="margin: 0; padding: 24px; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; color: #0f172a;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1); border: 1px solid #e2e8f0;">
          
          <!-- Header Banner -->
          <div style="background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%); padding: 28px 24px; text-align: left; color: #ffffff;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 2px; color: #93c5fd; margin-bottom: 6px;">
              BridgeOne Website Notification
            </div>
            <h1 style="margin: 0; font-size: 22px; font-weight: 800; line-height: 1.3;">
              ${inquiry.source || "New Website Submission"}
            </h1>
          </div>

          <!-- Content Body -->
          <div style="padding: 24px;">
            <div style="display: inline-block; background-color: #eff6ff; border: 1px solid #bfdbfe; color: #1d4ed8; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600; margin-bottom: 20px;">
              Service / Suite: ${inquiry.service || "General Inquiry"}
            </div>

            <table style="width: 100%; border-collapse: collapse; font-size: 14px; line-height: 1.6;">
              <tbody>
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 0; color: #64748b; font-weight: 600; width: 140px;">Client Name:</td>
                  <td style="padding: 10px 0; color: #0f172a; font-weight: 700; font-size: 15px;">${inquiry.name}</td>
                </tr>
                <tr style="border-bottom: 1px solid #f1f5f9;">
                  <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Phone / WhatsApp:</td>
                  <td style="padding: 10px 0;">
                    <a href="${telLink}" style="color: #2563eb; font-weight: 700; text-decoration: none; font-size: 15px;">${inquiry.phone}</a>
                    ${
                      waLink
                        ? `<span style="margin-left: 8px;">
                            <a href="${waLink}" target="_blank" style="display: inline-block; background-color: #22c55e; color: #ffffff; padding: 2px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; text-decoration: none;">Chat on WhatsApp &rarr;</a>
                          </span>`
                        : ""
                    }
                  </td>
                </tr>
                ${
                  inquiry.email && !inquiry.email.includes("@demo-inquiry.com")
                    ? `<tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Email Address:</td>
                        <td style="padding: 10px 0;"><a href="mailto:${inquiry.email}" style="color: #2563eb; text-decoration: none;">${inquiry.email}</a></td>
                      </tr>`
                    : ""
                }
                ${
                  inquiry.company && inquiry.company !== "Not provided"
                    ? `<tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Company:</td>
                        <td style="padding: 10px 0; color: #0f172a; font-weight: 600;">${inquiry.company}</td>
                      </tr>`
                    : ""
                }
                ${
                  inquiry.budget && inquiry.budget !== "Not Specified"
                    ? `<tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Estimated Budget:</td>
                        <td style="padding: 10px 0; color: #0f172a;">${inquiry.budget}</td>
                      </tr>`
                    : ""
                }
                ${
                  inquiry.timeline && inquiry.timeline !== "Not Specified"
                    ? `<tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 10px 0; color: #64748b; font-weight: 600;">Desired Timeline:</td>
                        <td style="padding: 10px 0; color: #0f172a;">${inquiry.timeline}</td>
                      </tr>`
                    : ""
                }
                ${
                  inquiry.message
                    ? `<tr>
                        <td style="padding: 10px 0; color: #64748b; font-weight: 600; vertical-align: top;">Notes / Message:</td>
                        <td style="padding: 10px 0; color: #334155; white-space: pre-line; background-color: #f8fafc; padding: 12px; border-radius: 8px; border: 1px solid #e2e8f0;">${inquiry.message}</td>
                      </tr>`
                    : ""
                }
              </tbody>
            </table>

            <!-- Quick Action Buttons -->
            <div style="margin-top: 24px; padding-top: 20px; border-top: 1px solid #e2e8f0; display: flex; gap: 12px;">
              <a href="${telLink}" style="display: inline-block; background-color: #2563eb; color: #ffffff; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 13px; text-decoration: none;">
                Call Customer
              </a>
              ${
                waLink
                  ? `<a href="${waLink}" target="_blank" style="display: inline-block; background-color: #15803d; color: #ffffff; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 13px; text-decoration: none; margin-left: 8px;">
                      Open WhatsApp
                    </a>`
                  : ""
              }
            </div>

            <!-- Footer Meta -->
            <div style="margin-top: 24px; font-size: 11px; color: #94a3b8; line-height: 1.5;">
              Received at: ${inquiry.createdAt} (BST)<br />
              Recipient: ${TARGET_EMAIL} &bull; BridgeOne Auto-Notification
            </div>
          </div>
        </div>
      </body>
    </html>
  `;

  const text = `
    [BridgeOne Website Lead Notification]
    Source: ${inquiry.source || "Website Form"}
    Service / Suite: ${inquiry.service || "General"}
    Client Name: ${inquiry.name}
    Phone: ${inquiry.phone}
    Email: ${inquiry.email || "Not provided"}
    Company: ${inquiry.company || "Not provided"}
    Budget: ${inquiry.budget || "Not specified"}
    Timeline: ${inquiry.timeline || "Not specified"}
    Message: ${inquiry.message || "None"}
    Date: ${inquiry.createdAt}
  `;

  const validReplyTo =
    inquiry.email && inquiry.email.includes("@") && !inquiry.email.includes("@demo-inquiry.com")
      ? inquiry.email
      : undefined;

  await transporter.sendMail({
    from: `"BridgeOne Website" <${user}>`,
    to: TARGET_EMAIL,
    replyTo: validReplyTo,
    subject,
    text,
    html,
  });

  return { sent: true };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Silent honeypot spam trap
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { success: true, message: "Your inquiry has been received." },
        { status: 200 }
      );
    }

    const name = String(body.name || body.fullName || "").trim().slice(0, 120);
    const phone = String(body.phone || body.phoneNumber || "").trim().slice(0, 40);
    const email = String(body.email || "").trim().slice(0, 160);
    const company = String(body.company || body.companyName || "").trim().slice(0, 160);
    const service = String(body.service || body.suite || body.selectedService || "General Inquiry").slice(0, 120);
    const message = String(body.message || "").trim().slice(0, 2500);
    const budget = String(body.budget || "Not Specified").slice(0, 80);
    const timeline = String(body.timeline || "Not Specified").slice(0, 80);
    const source = String(body.source || "Website Form").slice(0, 120);

    if (!name || !phone) {
      return NextResponse.json(
        { error: "Name and Phone / WhatsApp number are required." },
        { status: 400 }
      );
    }

    const inquiry: InquiryData = {
      id: `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name,
      phone,
      email: email || undefined,
      company: company || undefined,
      service,
      budget,
      timeline,
      message,
      source,
      createdAt: new Date().toLocaleString("en-US", { timeZone: "Asia/Dhaka" }),
    };

    // 1. Always save inquiry locally so no lead is ever lost
    const stored = await saveInquiryLocally(inquiry);

    // 2. Log inquiry to stdout
    console.log("[INQUIRY_RECEIVED]:", inquiry);

    // 3. Send email to bridgeone27@gmail.com
    let emailed = false;
    try {
      const emailResult = await sendNotificationEmail(inquiry);
      emailed = emailResult.sent;
      if (emailResult.sent) {
        console.log(`[EMAIL_SENT]: Notification successfully delivered to ${TARGET_EMAIL}`);
      }
    } catch (mailErr) {
      console.error("[EMAIL_SEND_ERROR]: Could not send email via Nodemailer:", mailErr);
      // We do not fail the request to the customer even if SMTP is misconfigured;
      // the inquiry is already safely saved in inquiries.json!
    }

    // Never report success if the inquiry was neither stored nor delivered.
    if (!stored && !emailed) {
      return NextResponse.json(
        { error: "We could not deliver your inquiry right now. Please call or WhatsApp us instead." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Your inquiry has been received. Our team will contact you shortly.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error processing inquiry:", error);
    return NextResponse.json(
      { error: "Failed to process inquiry" },
      { status: 500 }
    );
  }
}

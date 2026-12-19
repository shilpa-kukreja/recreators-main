import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

// Add this temporary test right here
// export async function GET() {
//   return NextResponse.json({ ok: true, route: "/api/inquiry" });
// }

export async function POST(req) {
  try {
    const body = await req.json();
    const {
      name = "",
      contact = "",
      timeline = "2–4 weeks",
      services = "Not specified",
      stage = "Not specified",
      message = "",
    } = body;

    if (!name.trim() || !contact.trim()) {
      return NextResponse.json(
        { error: "Name and contact are required." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Website Inquiry" <${process.env.SMTP_USER}>`,
      to: process.env.RECEIVER_EMAIL || process.env.SMTP_USER,
      subject: `Packaging Brief — ${name}`,
      text: [
        `Name: ${name}`,
        `Contact: ${contact}`,
        `Timeline: ${timeline}`,
        `Services: ${services}`,
        `Stage: ${stage}`,
        "",
        "Message:",
        message || "No additional notes",
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #0A0A0B;">
          <h2 style="margin-bottom: 12px; color: #F04423;">New Packaging Brief</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Contact:</strong> ${contact}</p>
          <p><strong>Timeline:</strong> ${timeline}</p>
          <p><strong>Services:</strong> ${services}</p>
          <p><strong>Stage:</strong> ${stage}</p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <p><strong>Message:</strong><br/>${String(message || "No additional notes").replace(/\n/g, "<br/>")}</p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Nodemailer error:", error);
    return NextResponse.json(
      { error: "Failed to send email." },
      { status: 500 }
    );
  }
}
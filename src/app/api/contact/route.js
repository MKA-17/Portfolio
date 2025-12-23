import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  service: "gmail",
  port: 465,
  secure: true,
  auth: {
    user: process.env.GMAIL_ACCOUNT, // generate appPassword from the gmail account
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function POST(req) {
  try {
    if (!process.env.GMAIL_ACCOUNT || !process.env.GMAIL_APP_PASSWORD) {
      return NextResponse.json(
        { message: "Email service is not configured.", success: false },
        { status: 500 },
      );
    }

    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { message: "Missing required fields.", success: false },
        { status: 400 },
      );
    }

    const info = await transporter.sendMail({
      from: `Portfolio Contact <${process.env.GMAIL_ACCOUNT}>`,
      replyTo: email,
      to: process.env.CONTACT_TO_EMAIL || "m.khizar.aslam17@gmail.com",
      subject: "Contacting Via Portfolio",
      html: ` <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; }
            h3 { color: #007bff; }
            p { margin-bottom: 10px; }
          </style>
        </head>
        <body>
          <h3>New Contact Form Submission</h3>
          <p><strong>Sender Name:</strong> ${name}</p>
          <p><strong>Sender Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        </body>
      </html>`,
    });

    return NextResponse.json(
      { message: "Sent the Mail!", success: true, info },
      { status: 200 },
    );
  } catch (e) {
    console.error("Contact API error:", e);
    return NextResponse.json(
      { message: "Server Error!", success: false },
      { status: 500 },
    );
  }
}
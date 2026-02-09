import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/db";
import { ContactModel } from "@/lib/models";
import { contactSchema } from "@/lib/validators";
import type { NextRequest } from "next/server";
import nodemailer from "nodemailer";

async function sendContactEmail(payload: {
  name: string;
  email: string;
  company?: string;
  message: string;
  budget?: string;
}) {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    CONTACT_EMAIL_TO,
    CONTACT_EMAIL_FROM
  } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !CONTACT_EMAIL_TO) {
    return;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });

  await transporter.sendMail({
    from: CONTACT_EMAIL_FROM || `Code Matrix <${SMTP_USER}>`,
    to: CONTACT_EMAIL_TO,
    subject: `New project inquiry from ${payload.name}`,
    text: `Name: ${payload.name}\nEmail: ${payload.email}\nCompany: ${payload.company || "-"}\nBudget: ${payload.budget || "-"}\n\n${payload.message}`
  });
}

export async function POST(request: NextRequest) {
  try {
    const payload = await request.json();
    const parsed = contactSchema.safeParse(payload);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    await dbConnect();
    await ContactModel.create(parsed.data);

    try {
      await sendContactEmail(parsed.data);
    } catch (error) {
      console.warn("Contact email failed", error);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error", error);
    return NextResponse.json(
      { error: "Failed to process contact form" },
      { status: 500 }
    );
  }
}

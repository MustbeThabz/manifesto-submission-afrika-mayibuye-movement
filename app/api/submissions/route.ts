import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { z } from "zod";

const submissionSchema = z.object({
  fullNames: z.string().min(2, "Full names are required"),
  idNumber: z.string().min(6, "ID number is required"),
  mobileNumber: z.string().optional().nullable(),
  email: z
    .string()
    .transform((value) => value.trim())
    .refine((value) => value === "" || z.email().safeParse(value).success, "Invalid email address")
    .optional()
    .nullable(),
  province: z.string().min(2, "Province is required"),
  municipality: z.string().min(2, "Municipality is required"),
  wardNumber: z.string().min(1, "Ward number is required"),
  communityArea: z.string().optional().nullable(),
  communityIssue: z.string().min(10, "Please describe the community issue clearly"),
  proposedSolution: z.string().min(10, "Please describe the proposed solution clearly"),
  consent: z.boolean().refine((value) => value === true, "Consent is required"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const submission = submissionSchema.parse(body);
    const submissionId = crypto.randomUUID();

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
      return NextResponse.json(
        {
          error: "Email delivery is not configured yet.",
        },
        { status: 500 }
      );
    }

    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.GMAIL_USER,
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      });

      await transporter.sendMail({
        from: `Afrika Mayibuye Form <${process.env.GMAIL_USER}>`,
        to: process.env.SUBMISSION_RECEIVER_EMAIL || "tebogodipalett@gmail.com",
        subject: "New Manifesto Submission - Afrika Mayibuye Movement",
        html: `
          <h2>New Manifesto Submission</h2>
          <p><strong>Reference ID:</strong> ${submissionId}</p>
          <p><strong>Full Names:</strong> ${submission.fullNames}</p>
          <p><strong>ID Number:</strong> ${submission.idNumber}</p>
          <p><strong>Mobile Number:</strong> ${submission.mobileNumber || "Not provided"}</p>
          <p><strong>Email:</strong> ${submission.email || "Not provided"}</p>
          <p><strong>Province:</strong> ${submission.province}</p>
          <p><strong>Municipality:</strong> ${submission.municipality}</p>
          <p><strong>Ward Number:</strong> ${submission.wardNumber}</p>
          <p><strong>Community / Area:</strong> ${submission.communityArea || "Not provided"}</p>
          <h3>Community Issue</h3>
          <p>${submission.communityIssue}</p>
          <h3>Proposed Solution</h3>
          <p>${submission.proposedSolution}</p>
        `,
      });
    } catch (error) {
      console.error("Failed to send submission email:", error);
      return NextResponse.json(
        {
          error: "Email delivery failed. Check the Gmail App Password and email settings.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: "Thank you. Your manifesto submission has been received successfully.",
      id: submissionId,
      emailConfigured: true,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: error.issues[0]?.message || "Invalid submission" },
        { status: 400 }
      );
    }

    console.error(error);
    return NextResponse.json(
      { error: "Something went wrong while submitting the form" },
      { status: 500 }
    );
  }
}


import { NextRequest, NextResponse } from "next/server";
import { randomBytes, createHash } from "crypto";
import { getCollection } from "@/lib/db";
import nodemailer from "nodemailer";

// export const runtime = "nodejs";

const RESET_TOKEN_EXPIRY_MINUTES = 30;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required." },
        { status: 400 }
      );
    }

    // Find account: admin first, then reader
    const admins = await getCollection("admins");
    const users = await getCollection("users");

    const admin = await admins.findOne({
      email,
      isActive: true,
      role: "admin",
    });

    const user = admin
      ? null
      : await users.findOne({
          email,
          isActive: true,
          role: "user",
        });

    const account = admin || user;

    // Don't reveal whether the account exists
    const genericResponse = NextResponse.json({
      success: true,
      message:
        "If an account exists for this email, a password reset link has been sent.",
    });

    if (!account) {
      return genericResponse;
    }

    // Generate a secure, one-time token
    const token = randomBytes(32).toString("hex");

    // Store only the hash of the token
    const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");

    const expiresAt = new Date(
      Date.now() + RESET_TOKEN_EXPIRY_MINUTES * 60 * 1000
    );

    const resetTokens = await getCollection("passwordResetTokens");

    // Remove any previous reset token for this account
    await resetTokens.deleteMany({
      accountId: account._id.toString(),
    });

    await resetTokens.insertOne({
      accountId: account._id.toString(),
      accountType: admin ? "admin" : "user",
      email,
      tokenHash,
      expiresAt,
      createdAt: new Date(),
    });

    const appUrl = process.env.APP_URL;

    if (!appUrl) {
      throw new Error("APP_URL is not configured.");
    }

    const resetUrl = new URL("/admin/reset-password", appUrl);
    resetUrl.searchParams.set("token", token);
    resetUrl.searchParams.set("email", email);

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Reset your BookNest password",
      text: `You requested a password reset for BookNest.

Open this link to reset your password:
${resetUrl.toString()}

This link expires in ${RESET_TOKEN_EXPIRY_MINUTES} minutes.

If you did not request this, you can ignore this email.`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:24px;">
          <h2>Reset your BookNest password</h2>
          <p>You requested to reset your password.</p>
          <p>
            <a href="${resetUrl.toString()}"
               style="display:inline-block;padding:12px 20px;background:#0e925d;color:#fff;text-decoration:none;border-radius:6px;">
              Reset Password
            </a>
          </p>
          <p>This link expires in ${RESET_TOKEN_EXPIRY_MINUTES} minutes.</p>
          <p>If you did not request this, you can ignore this email.</p>
        </div>
      `,
    });

    return genericResponse;
  } catch (error) {
    console.error("FORGOT PASSWORD ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process the request right now. Please try again.",
      },
      { status: 500 }
    );
  }
}

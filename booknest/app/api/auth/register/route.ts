
import { NextRequest, NextResponse } from "next/server";
import { getCollection } from "@/lib/db";
import { hashPassword } from "@/lib/auth/password";
import { createUserSession } from "@/lib/auth/user-session";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!name || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Name, email and password are required.",
        },
        { status: 400 }
      );
    }

    if (name.length > 100) {
      return NextResponse.json(
        { success: false, message: "Name is too long." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email) || email.length > 254) {
      return NextResponse.json(
        { success: false, message: "Enter a valid email address." },
        { status: 400 }
      );
    }

    if (password.length < 8 || password.length > 128) {
      return NextResponse.json(
        {
          success: false,
          message: "Password must be between 8 and 128 characters.",
        },
        { status: 400 }
      );
    }

    const users = await getCollection("users");

    const existingUser = await users.findOne({ email });

    if (existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "An account with this email already exists.",
        },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const now = new Date();

    const user = {
      name,
      email,
      passwordHash,
      role: "user",
      isActive: true,
      createdAt: now,
      updatedAt: now,
    };

    const result = await users.insertOne(user);

    await createUserSession(result.insertedId.toString());

    return NextResponse.json(
      {
        success: true,
        message: "Registration successful.",
        user: {
          id: result.insertedId.toString(),
          name,
          email,
          role: "user",
        },
      },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("READER REGISTER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to register. Please try again.",
      },
      { status: 500 }
    );
  }
}

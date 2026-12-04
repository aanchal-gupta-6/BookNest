
import { cookies } from "next/headers";
import {
  createHash,
  randomBytes,
} from "node:crypto";
import { ObjectId } from "mongodb";
import { getCollection } from "@/lib/db";

const COOKIE_NAME = "booknest_admin_session";
const SESSION_DURATION = 7 * 24 * 60 * 60; // 7 days

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function createAdminSession(adminId: string) {
  const token = randomBytes(32).toString("hex");
  const tokenHash = hashToken(token);

  const now = new Date();
  const expiresAt = new Date(
    now.getTime() + SESSION_DURATION * 1000
  );

  const sessions = await getCollection("sessions");

  await sessions.insertOne({
    adminId: new ObjectId(adminId),
    tokenHash,
    createdAt: now,
    expiresAt,
  });

  const cookieStore = await cookies();

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION,
  });

  return { expiresAt };
}

export async function getCurrentAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  const sessions = await getCollection("sessions");

  const session = await sessions.findOne({
    tokenHash: hashToken(token),
    expiresAt: { $gt: new Date() },
  });

  if (!session) return null;

  const admins = await getCollection("admins");

  const admin = await admins.findOne({
    _id: session.adminId,
    isActive: true,
  });

  if (!admin) return null;

  // return {
  //   id: admin._id.toString(),
  //   email: admin.email,
  //   role: admin.role,
  // };


  return {
  id: admin._id.toString(),
  name: admin.name || admin.email,
  email: admin.email,
  role: admin.role,
};
}

export async function destroyAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (token) {
    const sessions = await getCollection("sessions");

    await sessions.deleteOne({
      tokenHash: hashToken(token),
    });
  }

  cookieStore.delete(COOKIE_NAME);
}

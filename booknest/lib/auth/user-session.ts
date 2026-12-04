
import { cookies } from "next/headers";
import {
  createHash,
  randomBytes,
} from "node:crypto";
import { ObjectId } from "mongodb";
import { getCollection } from "@/lib/db";

const COOKIE_NAME = "booknest_user_session";
const SESSION_DURATION = 7 * 24 * 60 * 60; // 7 days

function hashToken(token: string) {
  return createHash("sha256")
    .update(token)
    .digest("hex");
}

// Create reader session
export async function createUserSession(userId: string) {
  if (!ObjectId.isValid(userId)) {
    throw new Error("Invalid user ID");
  }

  const token = randomBytes(32).toString("hex");
  const tokenHash = hashToken(token);

  const now = new Date();
  const expiresAt = new Date(
    now.getTime() + SESSION_DURATION * 1000
  );

  const sessions = await getCollection("userSessions");

  await sessions.insertOne({
    userId: new ObjectId(userId),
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

// Get currently logged-in reader
export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (!token) return null;

  const sessions = await getCollection("userSessions");

  const session = await sessions.findOne({
    tokenHash: hashToken(token),
    expiresAt: { $gt: new Date() },
  });

  if (!session) return null;

  const users = await getCollection("users");

  const user = await users.findOne({
    _id: session.userId,
    isActive: true,
  });

  if (!user) return null;

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role || "user",
     phone: user.phone || "",
  bio: user.bio || "",
  // avatar: user.avatar || "",
  avatar: user.avatarStorageKey
  ? `/api/profile/avatar`
  : user.avatar || user.profileImage || "",
  profileImage: user.profileImage || "",
  interests: Array.isArray(user.interests) ? user.interests : [],
  createdAt: user.createdAt || null,
  };
}

// return {
//   id: user._id.toString(),
//   name: user.name || "",
//   email: user.email || "",
//   phone: user.phone || "",
//   bio: user.bio || "",
//   avatar: user.avatar || "",
//   profileImage: user.profileImage || "",
//   interests: Array.isArray(user.interests) ? user.interests : [],
//   createdAt: user.createdAt || null,
//   role: user.role || "user",
// };



// export async function getCurrentUser() {
//   const cookieStore = await cookies();
//   const token = cookieStore.get(COOKIE_NAME)?.value;

//   console.log("[AUTH] Cookie exists:", !!token);

//   if (!token) return null;

//   const sessions = await getCollection("userSessions");

//   const session = await sessions.findOne({
//     tokenHash: hashToken(token),
//     expiresAt: { $gt: new Date() },
//   });

//   console.log("[AUTH] Session found:", !!session);

//   if (!session) return null;

//   const users = await getCollection("users");

//   const user = await users.findOne({
//     _id: session.userId,
//     isActive: true,
//   });

//   console.log("[AUTH] Active user found:", !!user);

//   if (!user) return null;

//   return {
//     id: user._id.toString(),
//     name: user.name,
//     email: user.email,
//     role: user.role || "user",
//   };
// }


// Destroy reader session
export async function destroyUserSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;

  if (token) {
    const sessions = await getCollection("userSessions");

    await sessions.deleteOne({
      tokenHash: hashToken(token),
    });
  }

  cookieStore.delete(COOKIE_NAME);
}

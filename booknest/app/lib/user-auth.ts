// import { cookies } from "next/headers";
// import jwt from "jsonwebtoken";
// import { ObjectId } from "mongodb";

// const COOKIE_NAME = "user_token";

// type UserToken = {
//   sub?: string;
//   userId?: string;
//   role?: string;
// };

// export async function getAuthenticatedUserId(): Promise<ObjectId | null> {
//   const secret = process.env.JWT_SECRET;

//   if (!secret) {
//     throw new Error("JWT_SECRET is not configured.");
//   }

//   const cookieStore = await cookies();
//   const token = cookieStore.get(COOKIE_NAME)?.value;

//   if (!token) return null;

//   try {
//     const payload = jwt.verify(token, secret) as UserToken;

//     if (payload.role && payload.role !== "user") {
//       return null;
//     }

//     const id = payload.sub || payload.userId;

//     if (!id || !ObjectId.isValid(id)) {
//       return null;
//     }

//     return new ObjectId(id);
//   } catch {
//     return null;
//   }
// }



import { ObjectId } from "mongodb";
import { getCurrentUser } from "@/lib/auth/user-session";

export async function getAuthenticatedUserId(): Promise<ObjectId | null> {
  try {
    const user = await getCurrentUser();
//     console.log("Library auth user:", user);
// console.log("User role:", user?.role);
// console.log("User ID:", user?.id);

    if (!user || user.role !== "user") {
      return null;
    }

    if (!ObjectId.isValid(user.id)) {
      return null;
    }

    return new ObjectId(user.id);
  } catch (error) {
    console.error("USER AUTH ERROR:", error);
    return null;
  }
}

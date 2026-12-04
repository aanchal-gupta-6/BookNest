
// import { NextRequest, NextResponse } from "next/server";
// import { getCollection } from "@/lib/db";
// import { verifyPassword } from "@/lib/auth/password";
// import { createAdminSession } from "@/lib/auth/session";

// // export const runtime = "nodejs";

// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json();

//     const email = String(body.email || "").trim().toLowerCase();
//     const password = String(body.password || "");

//     if (!email || !password) {
//       return NextResponse.json(
//         { success: false, message: "Email and password are required." },
//         { status: 400 }
//       );
//     }

//     const admins = await getCollection("admins");

//     const admin = await admins.findOne({
//       email,
//       isActive: true,
//       role: "admin",
//     });

//     if (!admin) {
//       return NextResponse.json(
//         { success: false, message: "Invalid email or password." },
//         { status: 401 }
//       );
//     }

//     const validPassword = await verifyPassword(
//       admin.passwordHash,
//       password
//     );

//     if (!validPassword) {
//       return NextResponse.json(
//         { success: false, message: "Invalid email or password." },
//         { status: 401 }
//       );
//     }

//     await createAdminSession(admin._id.toString());

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Login successful.",
//         admin: {
//           id: admin._id.toString(),
//           email: admin.email,
//           role: admin.role,
//         },
//       },
//       {
//         headers: {
//           "Cache-Control": "no-store",
//         },
//       }
//     );
//   } catch (error) {
//     console.error("ADMIN LOGIN ERROR:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to log in." },
//       { status: 500 }
//     );
//   }
// }








import { NextRequest, NextResponse } from "next/server";
import { getCollection } from "@/lib/db";
import { verifyPassword } from "@/lib/auth/password";
import { createAdminSession } from "@/lib/auth/session";
import { createUserSession } from "@/lib/auth/user-session";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Email and password are required." },
        { status: 400 }
      );
    }

    // 1. Check admin account first
    const admins = await getCollection("admins");

    const admin = await admins.findOne({
      email,
      isActive: true,
      role: "admin",
    });

    if (admin) {
      const validPassword = await verifyPassword(
        admin.passwordHash,
        password
      );

      if (!validPassword) {
        return NextResponse.json(
          { success: false, message: "Invalid email or password." },
          { status: 401 }
        );
      }

      await createAdminSession(admin._id.toString());

      return NextResponse.json(
        {
          success: true,
          message: "Admin login successful.",
          role: "admin",
          user: {
            id: admin._id.toString(),
            email: admin.email,
            role: "admin",
          },
        },
        {
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    // 2. Check reader account
    const users = await getCollection("users");

    const user = await users.findOne({
      email,
      isActive: true,
      role: "user",
    });

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 }
      );
    }

    const validPassword = await verifyPassword(
      user.passwordHash,
      password
    );

    if (!validPassword) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password." },
        { status: 401 }
      );
    }

    await createUserSession(user._id.toString());

    return NextResponse.json(
      {
        success: true,
        message: "Login successful.",
        role: "user",
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: "user",
        },
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Unable to log in." },
      { status: 500 }
    );
  }
}

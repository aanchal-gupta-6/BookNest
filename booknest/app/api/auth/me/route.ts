
// import { NextResponse } from "next/server";
// import { getCurrentAdmin } from "@/lib/auth/session";

// // export const runtime = "nodejs";

// export async function GET() {
//   try {
//     const admin = await getCurrentAdmin();

//     if (!admin) {
//       return NextResponse.json(
//         { success: false, admin: null },
//         {
//           status: 401,
//           headers: { "Cache-Control": "no-store" },
//         }
//       );
//     }

//     return NextResponse.json(
//       {
//         success: true,
//         admin,
//       },
//       {
//         headers: { "Cache-Control": "no-store" },
//       }
//     );
//   } catch (error) {
//     console.error("ADMIN SESSION CHECK ERROR:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to verify session." },
//       { status: 500 }
//     );
//   }
// }





import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user-session";

export async function GET() {
  try {
    // Check admin session
    const admin = await getCurrentAdmin();

    if (admin) {
      return NextResponse.json(
        {
          success: true,
          role: "admin",
          user: {
            id: admin.id,
            name: admin.name || admin.email,
            email: admin.email,
            role: "admin",
          },
          admin,
        },
        {
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    // Check reader session
    const user = await getCurrentUser();

    if (user) {
      return NextResponse.json(
        {
          success: true,
          role: "user",
          user,
        },
        {
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        role: null,
        user: null,
        admin: null,
        message: "Not authenticated",
      },
      {
        status: 401,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("SESSION CHECK ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to verify session.",
      },
      { status: 500 }
    );
  }
}


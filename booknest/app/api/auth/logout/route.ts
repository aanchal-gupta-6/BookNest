
// import { NextResponse } from "next/server";
// import { destroyAdminSession } from "@/lib/auth/session";

// // export const runtime = "nodejs";

// export async function POST() {
//   try {
//     await destroyAdminSession();

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Logged out successfully.",
//       },
//       {
//         headers: {
//           "Cache-Control": "no-store",
//         },
//       }
//     );
//   } catch (error) {
//     console.error("ADMIN LOGOUT ERROR:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to log out." },
//       { status: 500 }
//     );
//   }
// }






import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  destroyAdminSession,
} from "@/lib/auth/session";
import {
  destroyUserSession,
} from "@/lib/auth/user-session";

export async function POST() {
  try {
    const cookieStore = await cookies();

    const adminToken = cookieStore.get(
      "booknest_admin_session"
    )?.value;

    const userToken = cookieStore.get(
      "booknest_user_session"
    )?.value;

    // Clear only the active account's session
    if (adminToken) {
      await destroyAdminSession();
    } else if (userToken) {
      await destroyUserSession();
    }

    return NextResponse.json(
      {
        success: true,
        message: "Logout successful.",
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("LOGOUT ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to log out.",
      },
      { status: 500 }
    );
  }
}



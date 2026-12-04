
// import { NextResponse } from "next/server";
// import { ObjectId } from "mongodb";
// import { readFile } from "node:fs/promises";

// import { getCurrentUser } from "@/lib/auth/user-session";
// import { getCollection } from "@/lib/db";
// import { resolveStorageKey } from "@/lib/storage/filesystem";

// // export const dynamic = "force-dynamic";

// export async function GET() {
//   try {
//     const sessionUser = await getCurrentUser();

//     if (!sessionUser || sessionUser.role !== "user") {
//       return new NextResponse("Unauthorized", { status: 401 });
//     }

//     if (!ObjectId.isValid(sessionUser.id)) {
//       return new NextResponse("Invalid user", { status: 401 });
//     }

//     const users = await getCollection("users");

//     const user = await users.findOne({
//       _id: new ObjectId(sessionUser.id),
//       isActive: true,
//     });

//     if (!user?.avatarStorageKey || !user?.avatarMimeType) {
//       return new NextResponse("Avatar not found", { status: 404 });
//     }

//     const filePath = resolveStorageKey(user.avatarStorageKey);
//     const image = await readFile(filePath);

//     return new NextResponse(new Uint8Array(image), {
//       status: 200,
//       headers: {
//         "Content-Type": user.avatarMimeType,
//         "Content-Length": String(image.length),
//         "Cache-Control": "private, no-store, max-age=0",
//         "X-Content-Type-Options": "nosniff",
//       },
//     });
//   } catch (error) {
//     console.error("PROFILE AVATAR ERROR:", error);

//     return new NextResponse("Unable to load avatar", {
//       status: 500,
//     });
//   }
// }





// import { NextResponse } from "next/server";
// import { readFile } from "node:fs/promises";
// import { getCurrentUser } from "@/lib/auth/user-session";
// import { getCollection } from "@/lib/db";
// import { resolveStorageKey } from "@/lib/storage/filesystem";
// import { ObjectId } from "mongodb";

// // export const runtime = "nodejs";

// export async function GET() {
//   try {
//     const sessionUser = await getCurrentUser();

//     if (!sessionUser || !sessionUser.id) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     if (!ObjectId.isValid(sessionUser.id)) {
//       return NextResponse.json(
//         { error: "Invalid user" },
//         { status: 400 }
//       );
//     }

//     const users = await getCollection("users");

//     const user = await users.findOne({
//       _id: new ObjectId(sessionUser.id),
//       isActive: true,
//     });

//     if (!user?.avatarStorageKey) {
//       return NextResponse.json(
//         { error: "Profile image not found" },
//         { status: 404 }
//       );
//     }

//     const imagePath = resolveStorageKey(user.avatarStorageKey);
//     const image = await readFile(imagePath);

//     return new NextResponse(new Uint8Array(image), {
//       status: 200,
//       headers: {
//         "Content-Type": user.avatarMimeType || "image/jpeg",
//         "Cache-Control": "private, no-store",
//         "X-Content-Type-Options": "nosniff",
//       },
//     });
//   } catch (error) {
//     console.error("PROFILE AVATAR ERROR:", error);

//     return NextResponse.json(
//       { error: "Unable to load profile image" },
//       { status: 500 }
//     );
//   }
// }



import { NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import { ObjectId } from "mongodb";

import { getCurrentUser } from "@/lib/auth/user-session";
import { getCollection } from "@/lib/db";
import { resolveStorageKey } from "@/lib/storage/filesystem";

// export const runtime = "nodejs";
// export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const sessionUser = await getCurrentUser();

    if (!sessionUser?.id) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    if (!ObjectId.isValid(sessionUser.id)) {
      return NextResponse.json(
        { error: "Invalid user ID" },
        { status: 400 }
      );
    }

    const users = await getCollection("users");

    const user = await users.findOne({
        
      _id: new ObjectId(sessionUser.id),
      isActive: true,
    });
    console.log("AVATAR DEBUG:", {
  userId: sessionUser?.id,
  userFound: !!user,
  avatarStorageKey: user?.avatarStorageKey,
  avatarMimeType: user?.avatarMimeType,
});

    // if (!user?.avatarStorageKey) {
    //   return NextResponse.json(
    //     { error: "Avatar not found in database" },
    //     { status: 404 }
    //   );
    // }
    if (!user?.avatarStorageKey) {
  console.log("AVATAR MISSING: No avatarStorageKey in MongoDB");

  return NextResponse.json(
    { error: "Avatar storage key missing in database" },
    { status: 404 }
  );
}

    const filePath = resolveStorageKey(user.avatarStorageKey);
    const image = await readFile(filePath);

    return new NextResponse(new Uint8Array(image), {
      status: 200,
      headers: {
        "Content-Type": user.avatarMimeType || "image/jpeg",
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("AVATAR API ERROR:", error);

    return NextResponse.json(
      { error: "Unable to load avatar" },
      { status: 500 }
    );
  }
}




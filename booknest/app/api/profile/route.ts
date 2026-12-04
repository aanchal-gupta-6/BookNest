
// import { NextRequest, NextResponse } from "next/server";
// import { ObjectId } from "mongodb";

// import { getCurrentUser } from "@/lib/auth/user-session";
// import { getCollection } from "@/lib/db";

// // export const dynamic = "force-dynamic";

// const MAX_BIO_LENGTH = 500;
// const ALLOWED_INTERESTS = [
//   "Fiction",
//   "Business",
//   "Finance",
//   "Self Help",
//   "Technology",
//   "Non-Fiction",
//   "Biography",
//   "Psychology",
//   "Education",
//   "History",
//   "Science",
//   "Romance",
//   "Mystery",
//   "Spiritual",
// ];

// export async function PATCH(request: NextRequest) {
//   try {
//     // 1. Authenticate user
//     const sessionUser = await getCurrentUser();

//     if (!sessionUser || sessionUser.role !== "user") {
//       return NextResponse.json(
//         { success: false, message: "Unauthorized access." },
//         { status: 401 }
//       );
//     }

//     if (!ObjectId.isValid(sessionUser.id)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid user session." },
//         { status: 401 }
//       );
//     }

//     const userId = new ObjectId(sessionUser.id);

//     // 2. Read form data
//     const formData = await request.formData();

//     const name = String(formData.get("name") || "").trim();
//     const phone = String(formData.get("phone") || "").trim();
//     const bio = String(formData.get("bio") || "").trim();

//     let interests: string[] = [];

//     try {
//       const rawInterests = formData.get("interests");

//       if (rawInterests) {
//         const parsed = JSON.parse(String(rawInterests));

//         if (!Array.isArray(parsed)) {
//           throw new Error("Interests must be an array.");
//         }

//         interests = parsed
//           .filter((item): item is string => typeof item === "string")
//           .map((item) => item.trim())
//           .filter((item) => ALLOWED_INTERESTS.includes(item));

//         interests = [...new Set(interests)];
//       }
//     } catch {
//       return NextResponse.json(
//         { success: false, message: "Invalid reading interests." },
//         { status: 400 }
//       );
//     }

//     // 3. Validate fields
//     if (!name) {
//       return NextResponse.json(
//         { success: false, message: "Name is required." },
//         { status: 400 }
//       );
//     }

//     if (name.length > 100) {
//       return NextResponse.json(
//         { success: false, message: "Name cannot exceed 100 characters." },
//         { status: 400 }
//       );
//     }

//     if (phone.length > 20) {
//       return NextResponse.json(
//         { success: false, message: "Invalid phone number." },
//         { status: 400 }
//       );
//     }

//     if (bio.length > MAX_BIO_LENGTH) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: `Bio cannot exceed ${MAX_BIO_LENGTH} characters.`,
//         },
//         { status: 400 }
//       );
//     }

//     // 4. Build update
//     const updateData = {
//       name,
//       phone,
//       bio,
//       interests,
//       updatedAt: new Date(),
//     };

//     // 5. Update MongoDB
//     const usersCollection = await getCollection("users");

//     const result = await usersCollection.updateOne(
//       { _id: userId },
//       { $set: updateData }
//     );

//     if (result.matchedCount === 0) {
//       return NextResponse.json(
//         { success: false, message: "User account not found." },
//         { status: 404 }
//       );
//     }

//     // 6. Return updated profile
//     const updatedUser = await usersCollection.findOne(
//       { _id: userId },
//       {
//         projection: {
//           password: 0,
//           passwordHash: 0,
//           resetToken: 0,
//         },
//       }
//     );

//     return NextResponse.json({
//       success: true,
//       message: "Profile updated successfully.",
//       user: updatedUser
//         ? {
//             ...updatedUser,
//             id: updatedUser._id.toString(),
//             _id: undefined,
//           }
//         : null,
//     });
//   } catch (error) {
//     console.error("PROFILE UPDATE ERROR:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to update profile. Please try again.",
//       },
//       { status: 500 }
//     );
//   }
// }


// export async function PATCH(request: NextRequest) {
//   try {
//     const sessionUser = await getCurrentUser();

//     if (!sessionUser || sessionUser.role !== "user") {
//       return NextResponse.json(
//         { success: false, message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     if (!ObjectId.isValid(sessionUser.id)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid user ID" },
//         { status: 401 }
//       );
//     }

//     const formData = await request.formData();

//     const name = String(formData.get("name") || "").trim();
//     const phone = String(formData.get("phone") || "").trim();
//     const bio = String(formData.get("bio") || "").trim();

//     let interests: string[];

//     try {
//       const parsed = JSON.parse(
//         String(formData.get("interests") || "[]")
//       );

//       if (!Array.isArray(parsed) || !parsed.every(
//         (item) => typeof item === "string"
//       )) {
//         throw new Error("Invalid interests");
//       }

//       interests = [...new Set(parsed.map((item: string) => item.trim()).filter(Boolean))];
//     } catch {
//       return NextResponse.json(
//         { success: false, message: "Invalid interests data" },
//         { status: 400 }
//       );
//     }

//     if (!name || name.length > 100 || phone.length > 20 || bio.length > 300) {
//       return NextResponse.json(
//         { success: false, message: "Please check your profile details." },
//         { status: 400 }
//       );
//     }

//     const users = await getCollection("users");
//     const userId = new ObjectId(sessionUser.id);

//     const result = await users.updateOne(
//       { _id: userId },
//       {
//         $set: {
//           name,
//           phone,
//           bio,
//           interests,
//           updatedAt: new Date(),
//         },
//       }
//     );

//     if (!result.matchedCount) {
//       return NextResponse.json(
//         { success: false, message: "User not found in users collection." },
//         { status: 404 }
//       );
//     }

//     const updatedUser = await users.findOne(
//       { _id: userId },
//       {
//         projection: {
//           password: 0,
//           passwordHash: 0,
//           resetToken: 0,
//         },
//       }
//     );

//     return NextResponse.json({
//       success: true,
//       message: "Profile updated successfully",
//       user: {
//         id: updatedUser?._id.toString(),
//         name: updatedUser?.name,
//         email: updatedUser?.email,
//         phone: updatedUser?.phone,
//         bio: updatedUser?.bio,
//         interests: updatedUser?.interests || [],
//         createdAt: updatedUser?.createdAt,
//       },
//     });
//   } catch (error) {
//     console.error("PROFILE PATCH ERROR:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to update profile." },
//       { status: 500 }
//     );
//   }
// }



// import { NextRequest, NextResponse } from "next/server";
// import { ObjectId } from "mongodb";
// import { fileTypeFromBuffer } from "file-type";

// import { getCurrentUser } from "@/lib/auth/user-session";
// import { getCollection } from "@/lib/db";

// import {
//   ensureStorageDirectories,
//   saveProfileAvatar,
//   deleteStoredFileOnly,
// } from "@/lib/storage/filesystem";

// // export const dynamic = "force-dynamic";

// const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

// const IMAGE_EXTENSIONS: Record<string, string> = {
//   "image/jpeg": "jpg",
//   "image/png": "png",
//   "image/webp": "webp",
// };

// export async function PATCH(request: NextRequest) {
//   let newAvatarKey: string | null = null;

//   try {
//     const sessionUser = await getCurrentUser();

//     if (!sessionUser || sessionUser.role !== "user") {
//       return NextResponse.json(
//         { success: false, message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     if (!ObjectId.isValid(sessionUser.id)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid user ID" },
//         { status: 401 }
//       );
//     }

//     const formData = await request.formData();

//     const name = String(formData.get("name") || "").trim();
//     const phone = String(formData.get("phone") || "").trim();
//     const bio = String(formData.get("bio") || "").trim();

//     let interests: string[];

//     try {
//       const parsed = JSON.parse(
//         String(formData.get("interests") || "[]")
//       );

//       if (
//         !Array.isArray(parsed) ||
//         !parsed.every((item) => typeof item === "string")
//       ) {
//         throw new Error("Invalid interests");
//       }

//       interests = [...new Set(
//         parsed.map((item: string) => item.trim()).filter(Boolean)
//       )];
//     } catch {
//       return NextResponse.json(
//         { success: false, message: "Invalid interests data" },
//         { status: 400 }
//       );
//     }

//     if (
//       !name ||
//       name.length > 100 ||
//       phone.length > 20 ||
//       bio.length > 300
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Please check your profile details." },
//         { status: 400 }
//       );
//     }

//     const userId = new ObjectId(sessionUser.id);
//     const users = await getCollection("users");

//     const existingUser = await users.findOne(
//       { _id: userId, isActive: true }
//     );

//     if (!existingUser) {
//       return NextResponse.json(
//         { success: false, message: "User account not found." },
//         { status: 404 }
//       );
//     }

//     const updateData: Record<string, unknown> = {
//       name,
//       phone,
//       bio,
//       interests,
//       updatedAt: new Date(),
//     };


//     const updatedUser = await users.findOne({ _id: userId });

// console.log("SAVED USER AVATAR:", {
//   avatarStorageKey: updatedUser?.avatarStorageKey,
//   avatarMimeType: updatedUser?.avatarMimeType,
// });

//     // Handle optional avatar upload
// //     const avatar = formData.get("avatar");
// //     console.log("AVATAR FORM DATA:", {
// //   exists: !!avatar,
// //   isFile: avatar instanceof File,
// //   name: avatar instanceof File ? avatar.name : null,
// //   size: avatar instanceof File ? avatar.size : null,
// //   type: avatar instanceof File ? avatar.type : null,
// // });
// const avatar = formData.get("avatar");

// console.log("========== AVATAR UPLOAD CHECK ==========");
// console.log("Avatar exists:", !!avatar);
// console.log("Is File:", avatar instanceof File);

// if (avatar instanceof File) {
//   console.log("File name:", avatar.name);
//   console.log("File size:", avatar.size);
//   console.log("File type:", avatar.type);
// }

//     if (avatar && typeof avatar !== "string" && avatar.size > 0) {
//       if (avatar.size > MAX_IMAGE_SIZE) {
//         return NextResponse.json(
//           { success: false, message: "Image must be smaller than 5 MB." },
//           { status: 400 }
//         );
//       }

//       const buffer = Buffer.from(await avatar.arrayBuffer());
//       const detected = await fileTypeFromBuffer(buffer);
//       const extension = detected?.mime
//         ? IMAGE_EXTENSIONS[detected.mime]
//         : undefined;

//       if (!extension) {
//         return NextResponse.json(
//           { success: false, message: "Upload a valid JPG, PNG or WebP image." },
//           { status: 400 }
//         );
//       }

//       await ensureStorageDirectories();

//       const saved = await saveProfileAvatar(
//         buffer,
//         sessionUser.id,
//         extension
//       );
//       console.log("AVATAR STORAGE RESULT:", saved);
// console.log("UPDATE DATA:", updateData);

//       console.log("AVATAR SAVED:", {
//   storageKey: saved.storageKey,
//   fileSize: saved.fileSize,
// });

//       newAvatarKey = saved.storageKey;

//       updateData.avatarStorageKey = saved.storageKey;
//       updateData.avatarMimeType = detected!.mime;
//     }

//     const result = await users.updateOne(
//       { _id: userId, isActive: true },
//       { $set: updateData }
//     );
//     const checkUser = await users.findOne({ _id: userId });

// console.log("========== DATABASE CHECK ==========");
// console.log("Avatar key:", checkUser?.avatarStorageKey);
// console.log("Avatar MIME:", checkUser?.avatarMimeType);

//     if (!result.matchedCount) {
//       throw new Error("Profile update failed.");
//     }

//     // Delete the previous image only after the new key is saved.
//     const oldAvatarKey = existingUser.avatarStorageKey;

//     if (
//       newAvatarKey &&
//       oldAvatarKey &&
//       oldAvatarKey !== newAvatarKey
//     ) {
//       await deleteStoredFileOnly(oldAvatarKey).catch((error) => {
//         console.error("OLD AVATAR CLEANUP ERROR:", error);
//       });
//     }

//     newAvatarKey = null;

//     return NextResponse.json({
//       success: true,
//       message: "Profile updated successfully.",
//       user: {
//         id: sessionUser.id,
//         name,
//         email: existingUser.email,
//         phone,
//         bio,
//         interests,
//         avatar: existingUser.avatarStorageKey
//           ? `/api/profile/avatar?v=${Date.now()}`
//           : newAvatarKey
//             ? `/api/profile/avatar?v=${Date.now()}`
//             : updateData.avatarStorageKey
//               ? `/api/profile/avatar?v=${Date.now()}`
//               : null,
//       },
//     });
//   } catch (error) {
//     console.error("PROFILE UPDATE ERROR:", error);

//     if (newAvatarKey) {
//       await deleteStoredFileOnly(newAvatarKey).catch(console.error);
//     }

//     return NextResponse.json(
//       { success: false, message: "Unable to update profile." },
//       { status: 500 }
//     );
//   }
// }




import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { fileTypeFromBuffer } from "file-type";
import { Buffer } from "node:buffer";

import { getCurrentUser } from "@/lib/auth/user-session";
import { getCollection } from "@/lib/db";

import {
  ensureStorageDirectories,
  saveProfileAvatar,
  deleteStoredFileOnly,
} from "@/lib/storage/filesystem";

// export const runtime = "nodejs";
// export const dynamic = "force-dynamic";

const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

const IMAGE_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function PATCH(request: NextRequest) {
  let newAvatarKey: string | null = null;

  try {
    // 1. Authentication
    const sessionUser = await getCurrentUser();

    if (!sessionUser || sessionUser.role !== "user") {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    if (!ObjectId.isValid(sessionUser.id)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid user ID",
        },
        { status: 400 }
      );
    }

    // 2. Read form data
    const formData = await request.formData();

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const bio = String(formData.get("bio") || "").trim();

    // 3. Validate interests
    let interests: string[];

    try {
      const parsed = JSON.parse(
        String(formData.get("interests") || "[]")
      );

      if (
        !Array.isArray(parsed) ||
        !parsed.every((item) => typeof item === "string")
      ) {
        throw new Error("Invalid interests");
      }

      interests = [
        ...new Set(
          parsed.map((item: string) => item.trim()).filter(Boolean)
        ),
      ];
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid interests data",
        },
        { status: 400 }
      );
    }

    // 4. Validate profile fields
    if (
      !name ||
      name.length > 100 ||
      phone.length > 20 ||
      bio.length > 300
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please check your profile details.",
        },
        { status: 400 }
      );
    }

    const userId = new ObjectId(sessionUser.id);
    const users = await getCollection("users");

    // 5. Find existing user
    const existingUser = await users.findOne({
      _id: userId,
      isActive: true,
    });

    if (!existingUser) {
      return NextResponse.json(
        {
          success: false,
          message: "User account not found.",
        },
        { status: 404 }
      );
    }

    // 6. Prepare profile update
    const updateData: Record<string, unknown> = {
      name,
      phone,
      bio,
      interests,
      updatedAt: new Date(),
    };

    // 7. Handle avatar upload
    const avatar = formData.get("avatar");

    console.log("AVATAR UPLOAD CHECK:", {
      exists: !!avatar,
      isFile: avatar instanceof File,
      name: avatar instanceof File ? avatar.name : null,
      size: avatar instanceof File ? avatar.size : null,
      type: avatar instanceof File ? avatar.type : null,
    });

    if (avatar instanceof File && avatar.size > 0) {
      if (avatar.size > MAX_IMAGE_SIZE) {
        return NextResponse.json(
          {
            success: false,
            message: "Image must be smaller than 5 MB.",
          },
          { status: 400 }
        );
      }

      // Convert uploaded file to Buffer
      const buffer = Buffer.from(await avatar.arrayBuffer());

      // Detect actual image type
      const detected = await fileTypeFromBuffer(buffer);

      const extension = detected?.mime
        ? IMAGE_EXTENSIONS[detected.mime]
        : undefined;

      if (!extension || !detected?.mime) {
        return NextResponse.json(
          {
            success: false,
            message: "Upload a valid JPG, PNG or WebP image.",
          },
          { status: 400 }
        );
      }

      // Create storage directories
      await ensureStorageDirectories();

      // Save image in private storage
      const saved = await saveProfileAvatar(
        buffer,
        sessionUser.id,
        extension
      );

      newAvatarKey = saved.storageKey;

      // Add image details to MongoDB update
      updateData.avatarStorageKey = saved.storageKey;
      updateData.avatarMimeType = detected.mime;

      console.log("AVATAR STORAGE RESULT:", saved);
    }

    // 8. Update MongoDB
    const result = await users.updateOne(
      {
        _id: userId,
        isActive: true,
      },
      {
        $set: updateData,
      }
    );

    if (!result.matchedCount) {
      throw new Error("Profile update failed.");
    }

    // 9. Verify updated user
    const updatedUser = await users.findOne({
      _id: userId,
      isActive: true,
    });

    console.log("DATABASE AVATAR CHECK:", {
      avatarStorageKey: updatedUser?.avatarStorageKey,
      avatarMimeType: updatedUser?.avatarMimeType,
    });

    // 10. Delete previous avatar after successful update
    const oldAvatarKey = existingUser.avatarStorageKey;

    if (
      newAvatarKey &&
      oldAvatarKey &&
      oldAvatarKey !== newAvatarKey
    ) {
      await deleteStoredFileOnly(oldAvatarKey).catch((error) => {
        console.error("OLD AVATAR CLEANUP ERROR:", error);
      });
    }

    // 11. Prepare avatar URL
    const avatarUrl = updatedUser?.avatarStorageKey
      ? `/api/profile/avatar?v=${Date.now()}`
      : updatedUser?.avatar || updatedUser?.profileImage || null;

    // Clear cleanup marker after successful database update
    newAvatarKey = null;

    // 12. Return response
    return NextResponse.json({
      success: true,
      message: "Profile updated successfully.",
      user: {
        id: sessionUser.id,
        name: updatedUser?.name || name,
        email: updatedUser?.email || existingUser.email,
        phone: updatedUser?.phone || phone,
        bio: updatedUser?.bio || bio,
        interests: updatedUser?.interests || interests,
        avatar: avatarUrl,
      },
    });
  } catch (error) {
    console.error("PROFILE UPDATE ERROR:", error);

    // Clean up newly uploaded file if database update fails
    if (newAvatarKey) {
      await deleteStoredFileOnly(newAvatarKey).catch((cleanupError) => {
        console.error("AVATAR CLEANUP ERROR:", cleanupError);
      });
    }

    return NextResponse.json(
      {
        success: false,
        message: "Unable to update profile.",
      },
      { status: 500 }
    );
  }
}



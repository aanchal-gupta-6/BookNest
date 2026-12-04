// import { NextResponse } from "next/server";
// import { ObjectId } from "mongodb";

// import { getCollection } from "@/lib/db";
// import { requireAdmin } from "@/lib/auth/require-admin";

// export async function PATCH(request, { params }) {
//   try {
//     if (!requireAdmin(request)) {
//       return NextResponse.json(
//         { success: false, message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const { id } = await params;

    

//     if (!ObjectId.isValid(id)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid book ID" },
//         { status: 400 }
//       );
//     }

//     const body = await request.json();

//     console.log("PATCH BOOK ID:", id);
// console.log("PATCH REQUEST BODY:", body);
// console.log("isPublished type:", typeof body.isPublished);

//     if (typeof body.isPublished !== "boolean") {
//       return NextResponse.json(
//         { success: false, message: "isPublished must be true or false" },
//         { status: 400 }
//       );
//     }

//     const books = await getCollection("books");

//     const result = await books.updateOne(
//       { _id: new ObjectId(id) },
//       {
//         $set: {
//           isPublished: body.isPublished,
//           updatedAt: new Date(),
//         },
//       }
//     );

//     if (result.matchedCount === 0) {
//       return NextResponse.json(
//         { success: false, message: "Book not found" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       message: body.isPublished
//         ? "Book published successfully"
//         : "Book unpublished successfully",
//     });
//   } catch (error) {
//     console.error("Book update error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to update book" },
//       { status: 500 }
//     );
//   }
// }


// import { NextResponse } from "next/server";
// import { getCollection } from "@/lib/db";
// import { requireAdmin } from "@/lib/auth/require-admin";

// export async function PATCH(request, { params }) {
//   try {
//     if (!requireAdmin(request)) {
//       return NextResponse.json(
//         { success: false, error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const { id } = await params;

//     console.log("BOOK ID:", id);

//     const body = await request.json().catch(() => null);

//     console.log("REQUEST BODY:", body);

//     if (!body || typeof body.isPublished !== "boolean") {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Invalid request body",
//           received: body,
//           expected: { isPublished: true },
//         },
//         { status: 400 }
//       );
//     }

//     const books = await getCollection("books");

//     const result = await books.updateOne(
//       { bookId: id },
//       {
//         $set: {
//           isPublished: body.isPublished,
//           updatedAt: new Date(),
//         },
//       }
//     );

//     if (result.matchedCount === 0) {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Book not found",
//           receivedBookId: id,
//         },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       message: "Book updated successfully",
//       bookId: id,
//       isPublished: body.isPublished,
//     });
//   } catch (error) {
//     console.error("PATCH ERROR:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         error: error.message || "Internal server error",
//       },
//       { status: 500 }
//     );
//   }
// }





// import { NextResponse } from "next/server";
// import { getCollection } from "@/lib/db";
// import { getCurrentAdmin } from "@/lib/auth/session";

// export async function PATCH(request, { params }) {
//   try {
//     // Verify admin session
//     const admin = await getCurrentAdmin();

//     if (!admin || admin.role !== "admin") {
//       return NextResponse.json(
//         { success: false, error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const { id } = await params;
//     const body = await request.json().catch(() => null);

//     if (!body || typeof body.isPublished !== "boolean") {
//       return NextResponse.json(
//         {
//           success: false,
//           error: "Invalid request body",
//         },
//         { status: 400 }
//       );
//     }

//     const books = await getCollection("books");

//     const result = await books.updateOne(
//       { bookId: id },
//       {
//         $set: {
//           isPublished: body.isPublished,
//           updatedAt: new Date(),
//         },
//       }
//     );

//     if (result.matchedCount === 0) {
//       return NextResponse.json(
//         { success: false, error: "Book not found" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       message: "Book updated successfully",
//       bookId: id,
//       isPublished: body.isPublished,
//     });
//   } catch (error) {
//     console.error("PATCH ERROR:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         error: error.message || "Internal server error",
//       },
//       { status: 500 }
//     );
//   }
// }







// import { NextResponse } from "next/server";
// import { getCollection } from "@/lib/db";
// import { getCurrentAdmin } from "@/lib/auth/session";
// import { deleteStoredFile } from "@/lib/storage/filesystem";

// // Publish / Unpublish book
// export async function PATCH(request, { params }) {
//   try {
//     const admin = await getCurrentAdmin();

//     if (!admin || admin.role !== "admin") {
//       return NextResponse.json(
//         { success: false, error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const { id } = await params;
//     const body = await request.json().catch(() => null);

//     if (!body || typeof body.isPublished !== "boolean") {
//       return NextResponse.json(
//         { success: false, error: "Invalid request body" },
//         { status: 400 }
//       );
//     }
    

//     const books = await getCollection("books");

//     const result = await books.updateOne(
//       { bookId: id },
//       {
//         $set: {
//           isPublished: body.isPublished,
//           updatedAt: new Date(),
//         },
//       }
//     );

//     if (result.matchedCount === 0) {
//       return NextResponse.json(
//         { success: false, error: "Book not found" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       message: "Book updated successfully",
//       bookId: id,
//       isPublished: body.isPublished,
//     });
//   } catch (error) {
//     console.error("PATCH ERROR:", error);

//     return NextResponse.json(
//       { success: false, error: error.message || "Internal server error" },
//       { status: 500 }
//     );
//   }
// }

// // Permanently delete book
// export async function DELETE(request, { params }) {
//   try {
//     const admin = await getCurrentAdmin();

//     if (!admin || admin.role !== "admin") {
//       return NextResponse.json(
//         { success: false, error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const { id } = await params;
//     const books = await getCollection("books");

//     const book = await books.findOne({ bookId: id });

//     if (!book) {
//       return NextResponse.json(
//         { success: false, error: "Book not found" },
//         { status: 404 }
//       );
//     }

//     // Delete ebook file
//     if (book.storageKey) {
//       await deleteStoredFile(book.storageKey);
//     }

//     // Delete cover image
//     if (book.coverStorageKey) {
//       await deleteStoredFile(book.coverStorageKey);
//     }

//     // Delete database record
//     await books.deleteOne({ bookId: id });

//     return NextResponse.json({
//       success: true,
//       message: "Book deleted successfully",
//       bookId: id,
//     });
//   } catch (error) {
//     console.error("DELETE ERROR:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         error: error.message || "Unable to delete book",
//       },
//       { status: 500 }
//     );
//   }
// }








import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { fileTypeFromBuffer } from "file-type";

import { getCollection } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/auth/session";

import {
  ensureStorageDirectories,
  saveBookFile,
  saveBookCover,
  deleteStoredFile,
} from "@/lib/storage/filesystem";

const MAX_FILE_SIZE = 50 * 1024 * 1024;
const MAX_COVER_SIZE = 5 * 1024 * 1024;

const IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

async function verifyAdmin() {
  const admin = await getCurrentAdmin();
  return admin?.role === "admin" ? admin : null;
}

function errorResponse(message, status = 400) {
  return NextResponse.json(
    { success: false, message, error: message },
    { status }
  );
}

// PATCH: Edit book OR publish/unpublish book
export async function PATCH(request, { params }) {
  let newBookStorageKey = null;
  let newCoverStorageKey = null;

  try {
    const admin = await verifyAdmin();

    if (!admin) {
      return errorResponse("Unauthorized", 401);
    }

    const { id } = await params;

    if (!id) {
      return errorResponse("Book ID is required");
    }

    const books = await getCollection("books");
    const existingBook = await books.findOne({ bookId: id });

    if (!existingBook) {
      return errorResponse("Book not found", 404);
    }

    const contentType = request.headers.get("content-type") || "";

    // -----------------------------------------
    // CASE 1: JSON request - Publish/Unpublish
    // -----------------------------------------
    if (contentType.includes("application/json")) {
      const body = await request.json().catch(() => null);

      if (!body || typeof body.isPublished !== "boolean") {
        return errorResponse("Invalid request body");
      }

      await books.updateOne(
        { bookId: id },
        {
          $set: {
            isPublished: body.isPublished,
            updatedAt: new Date(),
          },
        }
      );

      return NextResponse.json({
        success: true,
        message: "Book status updated successfully",
        bookId: id,
        isPublished: body.isPublished,
      });
    }

    // -----------------------------------------
    // CASE 2: FormData request - Edit book
    // -----------------------------------------
    if (!contentType.includes("multipart/form-data")) {
      return errorResponse("Unsupported request format");
    }

    const formData = await request.formData();

    const title = String(formData.get("title") || "").trim();
    const author = String(formData.get("author") || "").trim();
    const description = String(
      formData.get("description") || ""
    ).trim();
    const category = String(
      formData.get("category") || ""
    ).trim();

    const requestedFormat = String(
      formData.get("format") || existingBook.format
    ).toUpperCase();

    const publishedValue = formData.get("isPublished");

    if (
      !title ||
      !author ||
      !category ||
      !["PDF", "EPUB"].includes(requestedFormat)
    ) {
      return errorResponse(
        "Title, author, category and a valid PDF/EPUB format are required"
      );
    }

    let isPublished = existingBook.isPublished;

    if (publishedValue !== null) {
      if (
        publishedValue !== "true" &&
        publishedValue !== "false"
      ) {
        return errorResponse("Invalid publish status");
      }

      isPublished = publishedValue === "true";
    }

    const uploadedFile = formData.get("file");
    const uploadedCover = formData.get("cover");

    const hasNewFile =
      uploadedFile &&
      typeof uploadedFile !== "string" &&
      uploadedFile.size > 0;

    const hasNewCover =
      uploadedCover &&
      typeof uploadedCover !== "string" &&
      uploadedCover.size > 0;

    // Do not allow changing PDF to EPUB without uploading a new ebook.
    if (!hasNewFile && requestedFormat !== existingBook.format) {
      return errorResponse(
        "Upload a new ebook file when changing its format"
      );
    }

    let newFileBuffer = null;
    let newFormat = existingBook.format;
    let newMimeType = existingBook.mimeType;
    let newFileSize = existingBook.fileSize;

    // Validate ebook before saving anything.
    if (hasNewFile) {
      if (uploadedFile.size > MAX_FILE_SIZE) {
        return errorResponse("Ebook must be smaller than 50 MB");
      }

      newFileBuffer = Buffer.from(
        await uploadedFile.arrayBuffer()
      );

      const detected = await fileTypeFromBuffer(newFileBuffer);

      if (detected?.mime === "application/pdf") {
        newFormat = "PDF";
        newMimeType = "application/pdf";
      } else if (
        detected?.mime === "application/zip" &&
        uploadedFile.name.toLowerCase().endsWith(".epub")
      ) {
        newFormat = "EPUB";
        newMimeType = "application/epub+zip";
      } else {
        return errorResponse(
          "Invalid ebook. Upload a valid PDF or EPUB."
        );
      }

      if (newFormat !== requestedFormat) {
        return errorResponse(
          "Selected format does not match the uploaded ebook"
        );
      }

      newFileSize = newFileBuffer.length;
    }

    // Validate cover before saving anything.
    let newCoverBuffer = null;
    let newCoverExtension = null;
    let newCoverMimeType = existingBook.coverMimeType;

    if (hasNewCover) {
      if (uploadedCover.size > MAX_COVER_SIZE) {
        return errorResponse(
          "Cover image must be smaller than 5 MB"
        );
      }

      newCoverBuffer = Buffer.from(
        await uploadedCover.arrayBuffer()
      );

      const coverDetected = await fileTypeFromBuffer(
        newCoverBuffer
      );

      newCoverExtension = IMAGE_TYPES[coverDetected?.mime];

      if (!newCoverExtension) {
        return errorResponse(
          "Cover must be a valid JPG, PNG, or WebP image"
        );
      }

      newCoverMimeType = coverDetected.mime;
    }

    await ensureStorageDirectories();

    // -----------------------------------------
    // Save replacement ebook in a NEW folder.
    // -----------------------------------------
    if (hasNewFile) {
      const savedFile = await saveBookFile(
        newFileBuffer,
        newFormat
      );

      newBookStorageKey = savedFile.storageKey;
    }

    // -----------------------------------------
    // Save replacement cover in a NEW folder.
    // -----------------------------------------
    if (hasNewCover) {
      const uniqueCoverFolder = `${id}-${randomUUID()}`;

      const savedCover = await saveBookCover(
        newCoverBuffer,
        uniqueCoverFolder,
        newCoverExtension
      );

      newCoverStorageKey = savedCover.storageKey;
    }

    const updateFields = {
      title,
      author,
      description,
      category,
      format: newFormat,
      mimeType: newMimeType,
      fileSize: newFileSize,
      isPublished,
      updatedAt: new Date(),
    };

    if (hasNewFile) {
      updateFields.storageKey = newBookStorageKey;
    }

    if (hasNewCover) {
      updateFields.coverStorageKey = newCoverStorageKey;
      updateFields.coverMimeType = newCoverMimeType;
    }

    const result = await books.updateOne(
      { bookId: id },
      { $set: updateFields }
    );

    if (result.matchedCount === 0) {
      throw new Error("Book not found during update");
    }

    // MongoDB update succeeded. New files now belong to the book.
    const oldStorageKey = hasNewFile
      ? existingBook.storageKey
      : null;

    const oldCoverStorageKey = hasNewCover
      ? existingBook.coverStorageKey
      : null;

    newBookStorageKey = null;
    newCoverStorageKey = null;

    // Remove old files only after successful database update.
    if (oldStorageKey) {
      await deleteStoredFile(oldStorageKey).catch((error) => {
        console.error("Old ebook cleanup error:", error);
      });
    }

    if (oldCoverStorageKey) {
      await deleteStoredFile(oldCoverStorageKey).catch((error) => {
        console.error("Old cover cleanup error:", error);
      });
    }

    return NextResponse.json({
      success: true,
      message: "Book updated successfully",
      bookId: id,
      book: {
        ...existingBook,
        ...updateFields,
        bookId: id,
      },
    });
  } catch (error) {
    console.error("PATCH ERROR:", error);

    // If MongoDB update failed, remove only the new files.
    if (newBookStorageKey) {
      await deleteStoredFile(newBookStorageKey).catch(
        (cleanupError) => {
          console.error("New ebook cleanup error:", cleanupError);
        }
      );
    }

    if (newCoverStorageKey) {
      await deleteStoredFile(newCoverStorageKey).catch(
        (cleanupError) => {
          console.error("New cover cleanup error:", cleanupError);
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Unable to update book",
      },
      { status: 500 }
    );
  }
}

// DELETE: Permanently delete book
export async function DELETE(request, { params }) {
  try {
    const admin = await verifyAdmin();

    if (!admin) {
      return errorResponse("Unauthorized", 401);
    }

    const { id } = await params;
    const books = await getCollection("books");

    const book = await books.findOne({ bookId: id });

    if (!book) {
      return errorResponse("Book not found", 404);
    }

    // Delete database record first, so a failed DB operation
    // never leaves a record pointing to deleted files.
    await books.deleteOne({ bookId: id });

    if (book.storageKey) {
      await deleteStoredFile(book.storageKey).catch((error) => {
        console.error("Ebook deletion error:", error);
      });
    }

    if (book.coverStorageKey) {
      await deleteStoredFile(book.coverStorageKey).catch((error) => {
        console.error("Cover deletion error:", error);
      });
    }

    return NextResponse.json({
      success: true,
      message: "Book deleted successfully",
      bookId: id,
    });
  } catch (error) {
    console.error("DELETE ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Unable to delete book",
      },
      { status: 500 }
    );
  }
}

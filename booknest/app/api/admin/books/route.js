// // import { NextResponse } from "next/server";
// // import { fileTypeFromBuffer } from "file-type";

// // import { db } from "@/lib/db";
// // import { requireAdmin } from "@/lib/auth/require-admin";
// // import {
// //   ensureStorageDirectories,
// //   saveBookFile,
// //   deleteStoredFile,
// // } from "@/lib/storage/filesystem";

// // export const runtime = "nodejs";

// // const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50 MB

// import { NextResponse } from "next/server";
// import { fileTypeFromBuffer } from "file-type";

// import { db } from "@/lib/db";
// import { requireAdmin } from "@/lib/auth/require-admin";
// import {
//   ensureStorageDirectories,
//   saveBookFile,
//   deleteStoredFile,
// } from "@/lib/storage/filesystem";

// const MAX_FILE_SIZE = 50 * 1024 * 1024;

// const ALLOWED_FORMATS = {
//   pdf: {
//     format: "PDF",
//     mimeType: "application/pdf",
//   },
//   epub: {
//     format: "EPUB",
//     mimeType: "application/epub+zip",
//   },
// };

// export async function POST(request) {
//   let savedFile = null;

//   try {
//     // 1. Authenticate admin
//     let isAdmin;

//     try {
//       isAdmin = requireAdmin(request);
//     } catch (error) {
//       console.error("Admin authentication configuration error:", error);
//       return NextResponse.json(
//         { error: "Admin authentication is not configured" },
//         { status: 503 }
//       );
//     }

//     if (!isAdmin) {
//       return NextResponse.json(
//         { error: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     // 2. Read form data
//     const formData = await request.formData();

//     const title = String(formData.get("title") || "").trim();
//     const author = String(formData.get("author") || "").trim();
//     const description = String(
//       formData.get("description") || ""
//     ).trim();

//     const file = formData.get("file");

//     if (!title) {
//       return NextResponse.json(
//         { error: "Book title is required" },
//         { status: 400 }
//       );
//     }

//     if (!file || typeof file.arrayBuffer !== "function") {
//       return NextResponse.json(
//         { error: "A PDF or EPUB file is required" },
//         { status: 400 }
//       );
//     }

//     if (file.size === 0 || file.size > MAX_FILE_SIZE) {
//       return NextResponse.json(
//         { error: "File must be between 1 byte and 50 MB" },
//         { status: 400 }
//       );
//     }

//     // 3. Determine format from extension
//     const extension = file.name
//       .split(".")
//       .pop()
//       ?.toLowerCase();

//     const formatConfig = ALLOWED_FORMATS[extension];

//     if (!formatConfig) {
//       return NextResponse.json(
//         { error: "Only PDF and EPUB files are supported" },
//         { status: 400 }
//       );
//     }

//     // 4. Inspect actual file signature
//     const buffer = Buffer.from(await file.arrayBuffer());
//     const detectedType = await fileTypeFromBuffer(buffer);

//     if (extension === "pdf") {
//       const hasPdfHeader = buffer
//         .subarray(0, 1024)
//         .includes(Buffer.from("%PDF-"));

//       if (!hasPdfHeader || detectedType?.mime !== "application/pdf") {
//         return NextResponse.json(
//           { error: "The uploaded file is not a valid PDF" },
//           { status: 400 }
//         );
//       }
//     }

//     if (extension === "epub") {
//       const isZipFile =
//         detectedType?.mime === "application/zip";

//       if (!isZipFile) {
//         return NextResponse.json(
//           { error: "The uploaded file is not a valid EPUB archive" },
//           { status: 400 }
//         );
//       }
//     }

//     // 5. Prepare private storage
//     await ensureStorageDirectories();

//     savedFile = await saveBookFile(buffer, extension);

//     // 6. Register metadata in PostgreSQL
//     const book = await db.book.create({
//       data: {
//         title,
//         author: author || null,
//         description: description || null,
//         format: formatConfig.format,
//         storageKey: savedFile.storageKey,
//         mimeType: formatConfig.mimeType,
//         fileSize: savedFile.fileSize,
//         isPublished: false,
//       },
//     });

//     // 7. Return safe book metadata
//     return NextResponse.json(
//       {
//         success: true,
//         message: "Book uploaded successfully",
//         book: {
//           id: book.id,
//           title: book.title,
//           author: book.author,
//           format: book.format,
//           fileSize: book.fileSize.toString(),
//           isPublished: book.isPublished,
//           createdAt: book.createdAt,
//         },
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("Book upload error:", error);

//     // Remove the stored file if database registration failed
//     if (savedFile?.storageKey) {
//       await deleteStoredFile(savedFile.storageKey).catch(
//         (cleanupError) => {
//           console.error("File cleanup failed:", cleanupError);
//         }
//       );
//     }

//     return NextResponse.json(
//       { error: "Unable to upload book" },
//       { status: 500 }
//     );
//   }
// }


// import { NextResponse } from "next/server";
// import { fileTypeFromBuffer } from "file-type";

// import { db } from "@/lib/db";
// import { requireAdmin } from "@/lib/auth/require-admin";

// import {
//   ensureStorageDirectories,
//   saveBookFile,
//   deleteStoredFile,
// } from "@/lib/storage/filesystem";

// const MAX_FILE_SIZE = 50 * 1024 * 1024;

// const ALLOWED_FORMATS = {
//   pdf: {
//     format: "PDF",
//     mimeType: "application/pdf",
//   },
//   epub: {
//     format: "EPUB",
//     mimeType: "application/epub+zip",
//   },
// };

// function authenticate(request) {
//   try {
//     return requireAdmin(request);
//   } catch (error) {
//     console.error("Authentication configuration error:", error);
//     return null;
//   }
// }

// // GET: List all books
// export async function GET(request) {
//   const isAdmin = authenticate(request);

//   if (isAdmin === null) {
//     return NextResponse.json(
//       { error: "Admin authentication is not configured" },
//       { status: 503 }
//     );
//   }

//   if (!isAdmin) {
//     return NextResponse.json(
//       { error: "Unauthorized" },
//       { status: 401 }
//     );
//   }

//   try {
//     const books = await db.book.findMany({
//       orderBy: {
//         createdAt: "desc",
//       },
//       select: {
//         id: true,
//         title: true,
//         author: true,
//         description: true,
//         format: true,
//         mimeType: true,
//         fileSize: true,
//         totalPages: true,
//         coverKey: true,
//         isPublished: true,
//         createdAt: true,
//         updatedAt: true,
//       },
//     });

//     return NextResponse.json({
//       success: true,
//       total: books.length,
//       books: books.map((book) => ({
//         ...book,
//         fileSize: book.fileSize.toString(),
//       })),
//     });
//   } catch (error) {
//     console.error("Fetch books error:", error);

//     return NextResponse.json(
//       { error: "Unable to fetch books" },
//       { status: 500 }
//     );
//   }
// }

// // POST: Upload and register a book
// export async function POST(request) {
//   const isAdmin = authenticate(request);

//   if (isAdmin === null) {
//     return NextResponse.json(
//       { error: "Admin authentication is not configured" },
//       { status: 503 }
//     );
//   }

//   if (!isAdmin) {
//     return NextResponse.json(
//       { error: "Unauthorized" },
//       { status: 401 }
//     );
//   }

//   let savedFile = null;

//   try {
//     const formData = await request.formData();

//     const title = String(formData.get("title") || "").trim();
//     const author = String(formData.get("author") || "").trim();
//     const description = String(
//       formData.get("description") || ""
//     ).trim();

//     const file = formData.get("file");

//     if (!title) {
//       return NextResponse.json(
//         { error: "Book title is required" },
//         { status: 400 }
//       );
//     }

//     if (!file || typeof file.arrayBuffer !== "function") {
//       return NextResponse.json(
//         { error: "PDF or EPUB file is required" },
//         { status: 400 }
//       );
//     }

//     if (file.size === 0 || file.size > MAX_FILE_SIZE) {
//       return NextResponse.json(
//         { error: "File must be between 1 byte and 50 MB" },
//         { status: 400 }
//       );
//     }

//     const extension = file.name
//       .split(".")
//       .pop()
//       ?.toLowerCase();

//     const config = ALLOWED_FORMATS[extension];

//     if (!config) {
//       return NextResponse.json(
//         { error: "Only PDF and EPUB files are supported" },
//         { status: 400 }
//       );
//     }

//     const buffer = Buffer.from(await file.arrayBuffer());

//     // Validate PDF signature
//     if (extension === "pdf") {
//       const detected = await fileTypeFromBuffer(buffer);

//       if (
//         detected?.mime !== "application/pdf" ||
//         !buffer.subarray(0, 1024).includes(Buffer.from("%PDF-"))
//       ) {
//         return NextResponse.json(
//           { error: "Invalid PDF file" },
//           { status: 400 }
//         );
//       }
//     }

//     // Basic EPUB ZIP signature validation.
//     // Full EPUB structure validation will be added separately.
//     if (extension === "epub") {
//       const isZip =
//         buffer.length >= 4 &&
//         buffer[0] === 0x50 &&
//         buffer[1] === 0x4b &&
//         [0x03, 0x05, 0x07].includes(buffer[2]) &&
//         [0x04, 0x06, 0x08].includes(buffer[3]);

//       if (!isZip) {
//         return NextResponse.json(
//           { error: "Invalid EPUB archive" },
//           { status: 400 }
//         );
//       }
//     }

//     await ensureStorageDirectories();

//     // Save original file to private filesystem
//     savedFile = await saveBookFile(buffer, extension);

//     // Register book in PostgreSQL
//     const book = await db.book.create({
//       data: {
//         title,
//         author: author || null,
//         description: description || null,
//         format: config.format,
//         storageKey: savedFile.storageKey,
//         mimeType: config.mimeType,
//         fileSize: savedFile.fileSize,
//         isPublished: false,
//       },
//     });

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Book uploaded successfully",
//         book: {
//           id: book.id,
//           title: book.title,
//           author: book.author,
//           format: book.format,
//           fileSize: book.fileSize.toString(),
//           isPublished: book.isPublished,
//           createdAt: book.createdAt,
//         },
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("Book upload error:", error);

//     if (savedFile?.storageKey) {
//       await deleteStoredFile(savedFile.storageKey).catch(
//         (cleanupError) => {
//           console.error("File cleanup error:", cleanupError);
//         }
//       );
//     }

//     return NextResponse.json(
//       { error: "Unable to upload book" },
//       { status: 500 }
//     );
//   }
// }




 
// import { NextResponse } from "next/server";
// import { fileTypeFromBuffer } from "file-type";

// import { getCollection } from "@/lib/db";
// import { requireAdmin } from "@/lib/auth/require-admin";

// import {
//   ensureStorageDirectories,
//   saveBookFile,
//   deleteStoredFile,
// } from "@/lib/storage/filesystem";

// const MAX_FILE_SIZE = 50 * 1024 * 1024;

// export async function POST(request) {
//   let savedStorageKey = null;

//   try {
//     // Admin authentication
//     if (!requireAdmin(request)) {
//       return NextResponse.json(
//         { success: false, message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     // Read form data
//     const formData = await request.formData();

//     console.log("CONTENT TYPE:", request.headers.get("content-type"));

// console.log(
//   "FORM DATA:",
//   [...formData.entries()].map(([key, value]) => ({
//     key,
//     value:
//       typeof value === "string"
//         ? value
//         : {
//             name: value.name,
//             size: value.size,
//             type: value.type,
//           },
//   }))
// );

//     const title = String(formData.get("title") || "").trim();
//     const author = String(formData.get("author") || "").trim();
//     const description = String(
//       formData.get("description") || ""
//     ).trim();

//     const file = formData.get("file");

//     if (!title || !file || typeof file === "string") {
//       return NextResponse.json(
//         { success: false, message: "Title and file are required" },
//         { status: 400 }
//       );
//     }

//     if (file.size === 0 || file.size > MAX_FILE_SIZE) {
//       return NextResponse.json(
//         { success: false, message: "File must be between 1 byte and 50 MB" },
//         { status: 400 }
//       );
//     }

//     // Validate file
//     const buffer = Buffer.from(await file.arrayBuffer());
//     const detected = await fileTypeFromBuffer(buffer);

//     let format;

//     if (detected?.mime === "application/pdf") {
//       format = "PDF";
//     } else if (
//       detected?.mime === "application/zip" &&
//       file.name.toLowerCase().endsWith(".epub")
//     ) {
//       format = "EPUB";
//     } else {
//       return NextResponse.json(
//         { success: false, message: "Invalid PDF or EPUB file" },
//         { status: 400 }
//       );
//     }

//     // Save file privately
//     await ensureStorageDirectories();

//     const saved = await saveBookFile(buffer, format);
//     savedStorageKey = saved.storageKey;

//     // Prepare MongoDB document
//     const book = {
//       bookId: saved.bookId,
//       title,
//       author,
//       description,
//       format,
//       storageKey: saved.storageKey,
//       mimeType:
//         format === "PDF"
//           ? "application/pdf"
//           : "application/epub+zip",
//       fileSize: saved.fileSize,
//       isPublished: false,
//       createdAt: new Date(),
//       updatedAt: new Date(),
//     };

//     // Insert into MongoDB
//     const books = await getCollection("books");
//     const result = await books.insertOne(book);

//     savedStorageKey = null;

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Book uploaded successfully",
//         book: {
//           ...book,
//           _id: result.insertedId.toString(),
//         },
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("Admin book upload error:", error);

//     // Clean up file if database insertion fails
//     if (savedStorageKey) {
//       await deleteStoredFile(savedStorageKey).catch((cleanupError) => {
//         console.error("File cleanup error:", cleanupError);
//       });
//     }

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Book upload failed",
//         error:
//           process.env.NODE_ENV === "development"
//             ? error.message
//             : undefined,
//       },
//       { status: 500 }
//     );
//   }
// }

// export async function GET(request) {
//   try {
//     if (!requireAdmin(request)) {
//       return NextResponse.json(
//         { success: false, message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const books = await getCollection("books");

//     const result = await books
//       .find({})
//       .sort({ createdAt: -1 })
//       .toArray();

//     const formattedBooks = result.map((book) => ({
//       ...book,
//       _id: book._id.toString(),
//     }));

//     return NextResponse.json({
//       success: true,
//       count: formattedBooks.length,
//       books: formattedBooks,
//     });
//   } catch (error) {
//     console.error("Admin books GET error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to fetch admin books" },
//       { status: 500 }
//     );
//   }
// }




// import { NextResponse } from "next/server";
// import { fileTypeFromBuffer } from "file-type";

// import { getCollection } from "@/lib/db";
// import { getCurrentAdmin } from "@/lib/auth/session";

// // import {
// //   ensureStorageDirectories,
// //   saveBookFile,
// //   deleteStoredFile,
// // } from "@/lib/storage/filesystem";


// import {
//   ensureStorageDirectories,
//   saveBookFile,
//   saveBookCover,
//   deleteStoredFile,
// } from "@/lib/storage/filesystem";


// const MAX_FILE_SIZE = 50 * 1024 * 1024;

// export async function POST(request) {
//   // let savedStorageKey = null;

//   let savedStorageKey = null;
// let savedCoverStorageKey = null;

//   try {
//     // Verify admin session
//     const admin = await getCurrentAdmin();

//     if (!admin || admin.role !== "admin") {
//       return NextResponse.json(
//         { success: false, message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const formData = await request.formData();

//     const title = String(formData.get("title") || "").trim();
//     const author = String(formData.get("author") || "").trim();
//     const description = String(
//       formData.get("description") || ""
//     ).trim();

//     const file = formData.get("file");

//     if (!title || !file || typeof file === "string") {
//       return NextResponse.json(
//         { success: false, message: "Title and file are required" },
//         { status: 400 }
//       );
//     }

//     if (file.size === 0 || file.size > MAX_FILE_SIZE) {
//       return NextResponse.json(
//         { success: false, message: "File must be between 1 byte and 50 MB" },
//         { status: 400 }
//       );
//     }

//     const buffer = Buffer.from(await file.arrayBuffer());
//     const detected = await fileTypeFromBuffer(buffer);

//     let format;

//     if (detected?.mime === "application/pdf") {
//       format = "PDF";
//     } else if (
//       detected?.mime === "application/zip" &&
//       file.name.toLowerCase().endsWith(".epub")
//     ) {
//       format = "EPUB";
//     } else {
//       return NextResponse.json(
//         { success: false, message: "Invalid PDF or EPUB file" },
//         { status: 400 }
//       );
//     }

//     await ensureStorageDirectories();

//     const saved = await saveBookFile(buffer, format);


    
//     // Save optional cover image
//     let coverStorageKey = null;
//     let coverMimeType = null;

//     const cover = formData.get("cover");

//     if (cover && typeof cover !== "string" && cover.size > 0) {
//       const MAX_COVER_SIZE = 5 * 1024 * 1024;

//       if (cover.size > MAX_COVER_SIZE) {
//         throw new Error("Cover image must be smaller than 5 MB");
//       }

//       const coverBuffer = Buffer.from(await cover.arrayBuffer());
//       const coverDetected = await fileTypeFromBuffer(coverBuffer);

//       const imageTypes = {
//         "image/jpeg": "jpg",
//         "image/png": "png",
//         "image/webp": "webp",
//       };

//       const extension = imageTypes[coverDetected?.mime];

//       if (!extension) {
//         throw new Error("Invalid cover image. Use JPG, PNG, or WebP.");
//       }

//       const savedCover = await saveBookCover(
//         coverBuffer,
//         saved.bookId,
//         extension
//       );

//       savedCoverStorageKey = savedCover.storageKey;
//       coverStorageKey = savedCover.storageKey;
//       coverMimeType = coverDetected.mime;
//     }




//     savedStorageKey = saved.storageKey;

//     const book = {
//       bookId: saved.bookId,
//       title,
//       author,
//       description,
//       format,
//       storageKey: saved.storageKey,
//       mimeType:
//         format === "PDF"
//           ? "application/pdf"
//           : "application/epub+zip",
//       fileSize: saved.fileSize,
//       // const isPublished = formData.get("isPublished") === "true",
//       isPublished: false,
//       createdAt: new Date(),
//       updatedAt: new Date(),
//       coverStorageKey,
// coverMimeType,
//     };

//     const books = await getCollection("books");
//     const result = await books.insertOne(book);

//     savedStorageKey = null;

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Book uploaded successfully",
//         book: {
//           ...book,
//           _id: result.insertedId.toString(),
//         },
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("Admin book upload error:", error);

//     if (savedStorageKey) {
//       await deleteStoredFile(savedStorageKey).catch((cleanupError) => {
//         console.error("File cleanup error:", cleanupError);
//       });
//     }

//     if (savedCoverStorageKey) {
//   await deleteStoredFile(savedCoverStorageKey).catch((cleanupError) => {
//     console.error("Cover cleanup error:", cleanupError);
//   });
// }

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Book upload failed",
//         error:
//           process.env.NODE_ENV === "development"
//             ? error.message
//             : undefined,
//       },
//       { status: 500 }
//     );
//   }
// }

// export async function GET() {
//   try {
//     // Verify admin session
//     const admin = await getCurrentAdmin();

//     if (!admin || admin.role !== "admin") {
//       return NextResponse.json(
//         { success: false, message: "Unauthorized" },
//         { status: 401 }
//       );
//     }

//     const books = await getCollection("books");

//     const result = await books
//       .find({})
//       .sort({ createdAt: -1 })
//       .toArray();

//     const formattedBooks = result.map((book) => ({
//       ...book,
//       _id: book._id.toString(),
//     }));

//     return NextResponse.json({
//       success: true,
//       count: formattedBooks.length,
//       books: formattedBooks,
//     });
//   } catch (error) {
//     console.error("Admin books GET error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to fetch admin books" },
//       { status: 500 }
//     );
//   }
// }













import { NextResponse } from "next/server";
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

export async function POST(request) {
  let savedStorageKey = null;
  let savedCoverStorageKey = null;

  try {
    // 1. Verify admin session
    const admin = await verifyAdmin();

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Read form data
    const formData = await request.formData();

    const title = String(formData.get("title") || "").trim();
    const author = String(formData.get("author") || "").trim();
    const description = String(
      formData.get("description") || ""
    ).trim();

    const category = String(
      formData.get("category") || "Other"
    ).trim();

    const isPublished =
      formData.get("isPublished") === "true";

    const file = formData.get("file");

    if (!title || !file || typeof file === "string") {
      return NextResponse.json(
        {
          success: false,
          message: "Title and ebook file are required",
        },
        { status: 400 }
      );
    }

    // 3. Validate ebook size
    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          message: "Ebook must be between 1 byte and 50 MB",
        },
        { status: 400 }
      );
    }

    // 4. Validate PDF / EPUB
    const buffer = Buffer.from(await file.arrayBuffer());
    const detected = await fileTypeFromBuffer(buffer);

    let format;

    if (detected?.mime === "application/pdf") {
      format = "PDF";
    } else if (
      detected?.mime === "application/zip" &&
      file.name.toLowerCase().endsWith(".epub")
    ) {
      format = "EPUB";
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid ebook. Upload a valid PDF or EPUB.",
        },
        { status: 400 }
      );
    }

    await ensureStorageDirectories();

    // 5. Save ebook privately
    const saved = await saveBookFile(buffer, format);

    savedStorageKey = saved.storageKey;

    // 6. Save optional cover image
    let coverStorageKey = null;
    let coverMimeType = null;

    const cover = formData.get("cover");

    if (cover && typeof cover !== "string" && cover.size > 0) {
      if (cover.size > MAX_COVER_SIZE) {
        return NextResponse.json(
          {
            success: false,
            message: "Cover image must be smaller than 5 MB",
          },
          { status: 400 }
        );
      }

      const coverBuffer = Buffer.from(
        await cover.arrayBuffer()
      );

      const coverDetected = await fileTypeFromBuffer(
        coverBuffer
      );

      const extension = IMAGE_TYPES[coverDetected?.mime];

      if (!extension) {
        return NextResponse.json(
          {
            success: false,
            message: "Cover must be a valid JPG, PNG, or WebP image",
          },
          { status: 400 }
        );
      }

      const savedCover = await saveBookCover(
        coverBuffer,
        saved.bookId,
        extension
      );

      savedCoverStorageKey = savedCover.storageKey;
      coverStorageKey = savedCover.storageKey;
      coverMimeType = coverDetected.mime;
    }

    // 7. Prepare MongoDB document
    const book = {
      bookId: saved.bookId,
      title,
      author,
      category,
      description,

      format,

      storageKey: saved.storageKey,
      mimeType:
        format === "PDF"
          ? "application/pdf"
          : "application/epub+zip",

      fileSize: saved.fileSize,

      coverStorageKey,
      coverMimeType,

      isPublished,

      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // 8. Save metadata in MongoDB
//     const books = await getCollection("books");

//     // const result = await books.insertOne(book);

//     const result = await books.insertOne(book);

//     const notifications = await getCollection("notifications");

// const notificationResult = await notifications.insertOne({
//   type: "NEW_BOOK",
//   title: "New Book Available!",
//   message: `${title} is now available on BookNest.`,
//   bookId: saved.bookId,
//   createdAt: new Date(),
//   readBy: [],
// });

// console.log("Notification inserted:", notificationResult.insertedId);

// // Create notification when book is uploaded as published
// if (isPublished) {
//   const notifications = await getCollection("notifications");

//   const notificationResult = await notifications.insertOne({
//     type: "NEW_BOOK",
//     title: "New Book Available!",
//     message: `${title} is now available on BookNest.`,
//     bookId: saved.bookId,
//     createdAt: new Date(),
//     readBy: [],
//   });

//   console.log("Notification created:", notificationResult.insertedId);
// }


// 8. Save metadata in MongoDB
// const books = await getCollection("books");

// const result = await books.insertOne(book);

// // 9. Create notification only if book is published
// if (isPublished) {
//   const notifications = await getCollection("notifications");

//   const notificationResult = await notifications.insertOne({
//     type: "NEW_BOOK",
//     title: "New Book Available!",
//     message: `${title} is now available on BookNest.`,
//     bookId: saved.bookId,
//     createdAt: new Date(),
//     readBy: [],
//   });

//   console.log(
//     "Notification inserted:",
//     notificationResult.insertedId.toString()
//   );
// }

// // 10. Mark storage files as committed
// savedStorageKey = null;
// savedCoverStorageKey = null;



//     // 9. Mark storage files as committed
//     // savedStorageKey = null;
//     // savedCoverStorageKey = null;

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Book uploaded successfully",
//         book: {
//           ...book,
//           _id: result.insertedId.toString(),
//         },
//       },
//       { status: 201 }
//     );


// 8. Save metadata in MongoDB
const books = await getCollection("books");
const result = await books.insertOne(book);

// 9. Create notification only if book is published
if (isPublished) {
  const notifications = await getCollection("notifications");

  const notificationResult = await notifications.insertOne({
    type: "NEW_BOOK",
    title: "New Book Available!",
    message: `${title} is now available on BookNest.`,
    bookId: saved.bookId,
    createdAt: new Date(),
    readBy: [],
  });

  console.log(
    "Notification inserted:",
    notificationResult.insertedId.toString()
  );
}

// 10. Mark storage files as committed
savedStorageKey = null;
savedCoverStorageKey = null;

return NextResponse.json(
  {
    success: true,
    message: "Book uploaded successfully",
    book: {
      ...book,
      _id: result.insertedId.toString(),
    },
  },
  { status: 201 }
);

  } catch (error) {
    console.error("Admin book upload error:", error);

    // Cleanup ebook if upload/database operation fails
    if (savedStorageKey) {
      await deleteStoredFile(savedStorageKey).catch(
        (cleanupError) => {
          console.error("Ebook cleanup error:", cleanupError);
        }
      );
    }

    // Cleanup cover if upload/database operation fails
    if (savedCoverStorageKey) {
      await deleteStoredFile(savedCoverStorageKey).catch(
        (cleanupError) => {
          console.error("Cover cleanup error:", cleanupError);
        }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Book upload failed",
        error:
          process.env.NODE_ENV === "development"
            ? error.message
            : undefined,
      },
      { status: 500 }
    );
  }
}

// GET: Fetch all books for admin dashboard
export async function GET() {
  try {
    const admin = await verifyAdmin();

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const books = await getCollection("books");

    const result = await books
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    const formattedBooks = result.map((book) => ({
      ...book,
      _id: book._id.toString(),
    }));

    return NextResponse.json({
      success: true,
      count: formattedBooks.length,
      books: formattedBooks,
    });
  } catch (error) {
    console.error("Admin books GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch admin books",
      },
      { status: 500 }
    );
  }
}

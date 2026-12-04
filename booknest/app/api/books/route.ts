
// import { NextResponse } from "next/server";

// const books = [
//   {
//     id: 1,
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     category: "Romance",
//     cover: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
//     description: "A timeless classic about love and society.",
//   },
//   {
//     id: 2,
//     title: "Alice in Wonderland",
//     author: "Lewis Carroll",
//     category: "Fantasy",
//     cover: "https://covers.openlibrary.org/b/isbn/9780141321073-L.jpg",
//     description: "A magical journey into a curious world.",
//   },
//   {
//     id: 3,
//     title: "Frankenstein",
//     author: "Mary Shelley",
//     category: "Fiction",
//     // cover: "https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg",
//     cover: "https://covers.openlibrary.org/b/isbn/9780141321073-L.jpg",
//     description: "A classic tale of ambition and consequence.",
//   },
//   {
//     id: 4,
//     title: "The Adventures of Sherlock Holmes",
//     author: "Arthur Conan Doyle",
//     category: "Mystery",
//     cover: "https://covers.openlibrary.org/b/isbn/9780140439083-L.jpg",
//     description: "Solve mysteries with the legendary detective.",
//   },
// ];

// export async function GET() {
//   return NextResponse.json({ books });
// }



// import { NextResponse } from "next/server";
// // import { books } from "./app/lib/books";
// import { books } from "../../../lib/books";

// export async function GET(request: Request) {
//   const { searchParams } = new URL(request.url);
//   const id = searchParams.get("id");

//   if (id !== null) {
//     const book = books.find(
//       (item) => String(item.id) === id
//     );

//     if (!book) {
//       return NextResponse.json(
//         { error: "Book not found" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({ book });
//   }

//   return NextResponse.json({ books });
// }


// import { NextResponse } from "next/server";
// import { getCollection } from "../../../lib/db";

// export async function GET() {
//   try {
//     const books = await getCollection("books");

//     const result = await books
//       .find(
//         { isPublished: true },
//         {
//           projection: {
//             storageKey: 0,
//           },
//         }
//       )
//       .sort({ createdAt: -1 })
//       .toArray();

//     return NextResponse.json({
//       success: true,
//       count: result.length,
//       books: result,
//     });
//   } catch (error) {
//     console.error("Books API error:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to fetch books",
//       },
//       { status: 500 }
//     );
//   }
// }

import { NextRequest, NextResponse } from "next/server";
import { fileTypeFromBuffer } from "file-type";
// import { getCollection } from "@/lib/db";
import { getCollection } from "@/lib/db";
import {
  saveBookFile,
  deleteStoredFile,
} from "@/lib/storage/filesystem";

// import {
//   ensureStorageDirectories,
//   saveBookFile,
//   deleteStoredFile,
// } from "@/lib/storage/filesystem";
import { requireAdmin } from "@/lib/auth/require-admin";

const MAX_FILE_SIZE = 50 * 1024 * 1024;

export async function POST(request: NextRequest) {
  let storageKey: string | null = null;

  try {
    if (!requireAdmin(request)) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const formData = await request.formData();

    const title = String(formData.get("title") || "").trim();
    const author = String(formData.get("author") || "").trim();
    const description = String(
      formData.get("description") || ""
    ).trim();

    const file = formData.get("file");

    if (!title || !file || typeof file === "string") {
      return NextResponse.json(
        { success: false, message: "Title and file are required" },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { success: false, message: "Invalid file size (maximum 50 MB)" },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const detected = await fileTypeFromBuffer(buffer);

    let format: "PDF" | "EPUB";

    if (detected?.mime === "application/pdf") {
      format = "PDF";
    } else if (
      detected?.mime === "application/zip" &&
      file.name.toLowerCase().endsWith(".epub")
    ) {
      format = "EPUB";
    } else {
      return NextResponse.json(
        { success: false, message: "Only valid PDF and EPUB files are supported" },
        { status: 400 }
      );
    }

    // await ensureStorageDirectories();

// const saved = await saveBookFile(buffer, format);

    const saved = await saveBookFile(buffer, format);
    storageKey = saved.storageKey;

    const book = {
      bookId: saved.bookId,
      title,
      author,
      description,
      format,
      storageKey: saved.storageKey,
      mimeType:
        format === "PDF"
          ? "application/pdf"
          : "application/epub+zip",
      fileSize: saved.fileSize,
      isPublished: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const books = await getCollection("books");
    const result = await books.insertOne(book);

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
    console.error("Book upload error:", error);

    if (storageKey) {
      await deleteStoredFile(storageKey).catch(console.error);
    }

    return NextResponse.json(
      { success: false, message: "Book upload failed" },
      { status: 500 }
    );
  }
  
}


// export async function GET() {
//   try {
//     const books = await getCollection("books");

//     const result = await books
//       .find(
//         { isPublished: true },
//         {
//           projection: {
//             storageKey: 0,
//           },
//         }
//       )
//       .sort({ createdAt: -1 })
//       .toArray();

//     const formattedBooks = result.map((book) => ({
//       ...book,
//       _id: book._id.toString(),
//       bookId: book.bookId,
//      createdAt: book.createdAt
//   ? new Date(book.createdAt).toISOString()
//   : null,
//     }));

//     return NextResponse.json({
//       success: true,
//       count: formattedBooks.length,
//       books: formattedBooks,
//     });
//   } catch (error) {
//     console.error("GET BOOKS ERROR:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to fetch books",
//       },
//       { status: 500 }
//     );
//   }
// }



export async function GET() {
  try {
    console.log("GET /api/books: Starting database query");

    const books = await getCollection("books");

    console.log("GET /api/books: Collection connected");

    const result = await books
      .find(
        { isPublished: true },
        {
          projection: {
            storageKey: 0,
          },
        }
      )
      .sort({ createdAt: -1 })
      .toArray();

    console.log("GET /api/books: Books found:", result.length);

    const formattedBooks = result.map((book) => ({
      ...book,
      _id: book._id.toString(),
      bookId: book.bookId,
      createdAt: book.createdAt
        ? new Date(book.createdAt).toISOString()
        : null,
      updatedAt: book.updatedAt
        ? new Date(book.updatedAt).toISOString()
        : null,
    }));

    return NextResponse.json({
      success: true,
      count: formattedBooks.length,
      books: formattedBooks,
    });
  } catch (error) {
    console.error("GET BOOKS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to fetch books",
        error:
          error instanceof Error
            ? error.message
            : String(error),
      },
      { status: 500 }
    );
  }
}


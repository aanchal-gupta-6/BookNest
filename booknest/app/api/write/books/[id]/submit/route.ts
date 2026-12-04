
// import { NextResponse } from "next/server";
// import { ObjectId } from "mongodb";
// import { getCollection } from "@/lib/db";
// import { getCurrentAdmin } from "@/lib/auth/session";
// import { getCurrentUser } from "@/lib/auth/user-session";

// // export const runtime = "nodejs";

// export async function POST(
//   _request: Request,
//   { params }: { params: Promise<{ id: string }> }
// ) {
//   try {
//     const { id } = await params;

//     if (!ObjectId.isValid(id)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid book ID." },
//         { status: 400 }
//       );
//     }

//     const admin = await getCurrentAdmin();
//     const user = admin ? null : await getCurrentUser();

//     const account = admin || user;

//     if (!account) {
//       return NextResponse.json(
//         { success: false, message: "Please login first." },
//         { status: 401 }
//       );
//     }

//     const books = await getCollection("books");

//     const book = await books.findOne({
//       _id: new ObjectId(id),
//     });

//     if (!book) {
//       return NextResponse.json(
//         { success: false, message: "Book not found." },
//         { status: 404 }
//       );
//     }

//     const isAdmin = Boolean(admin);
//     const isOwner = book.authorId?.toString() === account.id;

//     if (!isAdmin && !isOwner) {
//       return NextResponse.json(
//         { success: false, message: "You cannot submit this book." },
//         { status: 403 }
//       );
//     }

//     if (!book.title?.trim()) {
//       return NextResponse.json(
//         { success: false, message: "Book title is required." },
//         { status: 400 }
//       );
//     }

//     if (!Array.isArray(book.chapters) || book.chapters.length === 0) {
//       return NextResponse.json(
//         { success: false, message: "Add at least one chapter." },
//         { status: 400 }
//       );
//     }

//     const hasEmptyChapter = book.chapters.some(
//       (chapter: { title?: string; content?: string }) =>
//         !chapter.title?.trim() || !chapter.content?.trim()
//     );

//     if (hasEmptyChapter) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Every chapter must have a title and content.",
//         },
//         { status: 400 }
//       );
//     }

//     await books.updateOne(
//       { _id: new ObjectId(id) },
//       {
//         $set: {
//           status: "pending_review",
//           submittedAt: new Date(),
//           updatedAt: new Date(),
//         },
//       }
//     );

//     return NextResponse.json({
//       success: true,
//       message: "Book submitted for review.",
//     });
//   } catch (error) {
//     console.error("Submit book error:", error);

//     return NextResponse.json(
//       { success: false, message: "Failed to submit book." },
//       { status: 500 }
//     );
//   }
// }









import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";

import { getCollection } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/user-session";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // GET BOOK ID
    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid book ID." },
        { status: 400 }
      );
    }

    // CHECK WRITER LOGIN
    const user = await getCurrentUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    // GET COLLECTION
    const books = await getCollection("books");
    const bookId = new ObjectId(id);

    // FIND BOOK
    const book = await books.findOne({
      _id: bookId,
    });

    if (!book) {
      return NextResponse.json(
        { success: false, message: "Book not found." },
        { status: 404 }
      );
    }

    // CHECK OWNERSHIP
    if (book.authorId?.toString() !== user.id) {
      return NextResponse.json(
        { success: false, message: "You cannot submit this book." },
        { status: 403 }
      );
    }

    // CHECK STATUS
    const allowedStatuses = [
      "draft",
      "writing",
      "rejected",
    ];

    if (!allowedStatuses.includes(book.status)) {
      return NextResponse.json(
        {
          success: false,
          message: "This book has already been submitted or cannot be submitted.",
        },
        { status: 400 }
      );
    }

    // CHECK TITLE
    if (!book.title?.trim()) {
      return NextResponse.json(
        { success: false, message: "Book title is required." },
        { status: 400 }
      );
    }

    // CHECK CHAPTERS
    if (
      !Array.isArray(book.chapters) ||
      book.chapters.length === 0
    ) {
      return NextResponse.json(
        { success: false, message: "Add at least one chapter." },
        { status: 400 }
      );
    }

    // VALIDATE CHAPTERS
    const hasEmptyChapter = book.chapters.some(
      (chapter: { title?: string; content?: string }) =>
        !chapter.title?.trim() ||
        !chapter.content?.trim()
    );

    if (hasEmptyChapter) {
      return NextResponse.json(
        {
          success: false,
          message: "Every chapter must have a title and content.",
        },
        { status: 400 }
      );
    }

    // UPDATE BOOK STATUS
    const result = await books.updateOne(
      {
        _id: bookId,
        authorId: user.id,
        status: { $in: allowedStatuses },
      },
      {
        $set: {
          status: "pending_review",
          submittedAt: new Date(),
          updatedAt: new Date(),
        },
      }
    );

    if (result.modifiedCount !== 1) {
      return NextResponse.json(
        {
          success: false,
          message: "Unable to submit. Please refresh and try again.",
        },
        { status: 409 }
      );
    }

    // SUCCESS
    return NextResponse.json({
      success: true,
      message: "Book submitted successfully for admin approval.",
      status: "pending_review",
    });

  } catch (error) {
    console.error("Submit book error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to submit book.",
      },
      { status: 500 }
    );
  }
}




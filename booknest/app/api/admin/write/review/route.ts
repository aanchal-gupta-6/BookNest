
// import { NextRequest, NextResponse } from "next/server";
// import { ObjectId } from "mongodb";
// import { getCollection } from "@/lib/db";
// import { getCurrentAdmin } from "@/lib/auth/session";

// // export const runtime = "nodejs";

// export async function GET() {
//   try {
//     const admin = await getCurrentAdmin();

//     if (!admin) {
//       return NextResponse.json(
//         { success: false, message: "Admin access required." },
//         { status: 403 }
//       );
//     }

//     const books = await getCollection("books");

//     const pendingBooks = await books
//       .find({ status: "pending_review" })
//       .sort({ submittedAt: -1 })
//       .toArray();

//     return NextResponse.json(
//       {
//         success: true,
//         books: pendingBooks.map((book) => ({
//           id: book._id.toString(),
//           title: book.title || "",
//           description: book.description || "",
//           category: book.category || "",
//           coverUrl: book.coverUrl || "",
//           language: book.language || "English",
//           authorName: book.authorName || "Unknown author",
//           authorEmail: book.authorEmail || "",
//           chaptersCount: book.chaptersCount || book.chapters?.length || 0,
//           submittedAt: book.submittedAt || null,
//         })),
//       },
//       {
//         headers: { "Cache-Control": "no-store" },
//       }
//     );
//   } catch (error) {
//     console.error("Admin review GET error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to load review books." },
//       { status: 500 }
//     );
//   }
// }

// export async function PATCH(request: NextRequest) {
//   try {
//     const admin = await getCurrentAdmin();

//     if (!admin) {
//       return NextResponse.json(
//         { success: false, message: "Admin access required." },
//         { status: 403 }
//       );
//     }

//     const body = await request.json();
//     const bookId = String(body.bookId || "");
//     const action = String(body.action || "");
//     const rejectionReason = String(body.rejectionReason || "").trim();

//     if (!ObjectId.isValid(bookId)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid book ID." },
//         { status: 400 }
//       );
//     }

//     if (!["approve", "reject"].includes(action)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid review action." },
//         { status: 400 }
//       );
//     }

//     if (action === "reject" && !rejectionReason) {
//       return NextResponse.json(
//         { success: false, message: "Please provide a rejection reason." },
//         { status: 400 }
//       );
//     }

//     const books = await getCollection("books");

//     const update =
//       action === "approve"
//         ? {
//             $set: {
//               status: "published",
//               reviewedAt: new Date(),
//               reviewedBy: new ObjectId(admin.id),
//               updatedAt: new Date(),
//             },
//             $unset: {
//               rejectionReason: "",
//             },
//           }
//         : {
//             $set: {
//               status: "rejected",
//               rejectionReason,
//               reviewedAt: new Date(),
//               reviewedBy: new ObjectId(admin.id),
//               updatedAt: new Date(),
//             },
//           };

//     const result = await books.updateOne(
//       {
//         _id: new ObjectId(bookId),
//         status: "pending_review",
//       },
//       update
//     );

//     if (result.matchedCount === 0) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Book not found or already reviewed.",
//         },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       message:
//         action === "approve"
//           ? "Book approved and published."
//           : "Book rejected.",
//     });
//   } catch (error) {
//     console.error("Admin review PATCH error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to update book review." },
//       { status: 500 }
//     );
//   }
// }





import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";

import { getCollection } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/auth/session";

// export const dynamic = "force-dynamic";

type ReviewAction = "approve" | "reject";

type ReviewRequest = {
  bookId?: string;
  action?: ReviewAction;
  rejectionReason?: string;
};

function getAdminId(admin: any) {
  const id = admin?._id ?? admin?.id ?? admin?.userId;

  if (!id) return null;

  return String(id);
}

/**
 * GET
 * Returns books waiting for admin review.
 */
export async function GET() {
  try {
    const admin = await getCurrentAdmin();

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Admin access required.",
        },
        { status: 401 }
      );
    }

    const booksCollection = await getCollection("books");

    const books = await booksCollection
      .find({
        status: {
          $in: ["submitted", "pending_review"],
        },
      })
      .sort({
        submittedAt: -1,
        updatedAt: -1,
      })
      .toArray();

    const formattedBooks = books.map((book: any) => ({
      id: String(book._id),

      title: book.title || "Untitled Book",
      description: book.description || "",

      category: book.category || "",
      coverUrl: book.coverUrl || "",

      language: book.language || "English",

      authorName:
        book.authorName ||
        book.author ||
        "Unknown Author",

      authorEmail: book.authorEmail || "",

      chaptersCount:
        typeof book.chaptersCount === "number"
          ? book.chaptersCount
          : Array.isArray(book.chapters)
            ? book.chapters.length
            : 0,

      submittedAt: book.submittedAt || book.updatedAt || null,
    }));

    return NextResponse.json({
      success: true,
      books: formattedBooks,
    });
  } catch (error) {
    console.error("Admin review GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load submitted books.",
      },
      { status: 500 }
    );
  }
}

/**
 * PATCH
 * Approves/publishes or rejects a submitted book.
 */
export async function PATCH(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin();

    if (!admin) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized. Admin access required.",
        },
        { status: 401 }
      );
    }

    const body = (await request.json()) as ReviewRequest;

    const bookId = body.bookId?.trim();
    const action = body.action;
    const rejectionReason = body.rejectionReason?.trim() || "";

    if (!bookId || !ObjectId.isValid(bookId)) {
      return NextResponse.json(
        {
          success: false,
          message: "A valid book ID is required.",
        },
        { status: 400 }
      );
    }

    if (action !== "approve" && action !== "reject") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid review action.",
        },
        { status: 400 }
      );
    }

    if (action === "reject" && !rejectionReason) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide a rejection reason.",
        },
        { status: 400 }
      );
    }

    const booksCollection = await getCollection("books");

    const objectId = new ObjectId(bookId);

    // Only books currently awaiting review can be reviewed.
    const existingBook = await booksCollection.findOne({
      _id: objectId,
      status: {
        $in: ["submitted", "pending_review"],
      },
    });

    if (!existingBook) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Book not found or it has already been reviewed.",
        },
        { status: 404 }
      );
    }

    const now = new Date();
    const adminId = getAdminId(admin);

    if (action === "approve") {
      const updateResult = await booksCollection.updateOne(
        {
          _id: objectId,
          status: {
            $in: ["submitted", "pending_review"],
          },
        },
        {
          $set: {
            status: "published",
            isPublished: true,

            publishedAt: now,
            reviewedAt: now,

            reviewedBy: adminId,

            updatedAt: now,
          },

          $unset: {
            rejectionReason: "",
          },
        }
      );

      if (updateResult.modifiedCount !== 1) {
        return NextResponse.json(
          {
            success: false,
            message:
              "This book has already been reviewed or changed.",
          },
          { status: 409 }
        );
      }

      return NextResponse.json({
        success: true,
        message: "Book approved and published successfully.",
        bookId,
        status: "published",
      });
    }

    // Reject book
    const updateResult = await booksCollection.updateOne(
      {
        _id: objectId,
        status: {
          $in: ["submitted", "pending_review"],
        },
      },
      {
        $set: {
          status: "rejected",
          isPublished: false,

          rejectionReason,

          reviewedAt: now,
          reviewedBy: adminId,

          updatedAt: now,
        },

        $unset: {
          publishedAt: "",
        },
      }
    );

    if (updateResult.modifiedCount !== 1) {
      return NextResponse.json(
        {
          success: false,
          message:
            "This book has already been reviewed or changed.",
        },
        { status: 409 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Book rejected successfully.",
      bookId,
      status: "rejected",
    });
  } catch (error) {
    console.error("Admin review PATCH error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process book review.",
      },
      { status: 500 }
    );
  }
}

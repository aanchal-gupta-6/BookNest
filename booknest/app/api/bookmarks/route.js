
// import { NextResponse } from "next/server";
// import { getCollection } from "@/lib/db";

// // GET: Fetch bookmarks for a user and book
// export async function GET(request) {
//   try {
//     const { searchParams } = new URL(request.url);

//     const userId = searchParams.get("userId");
//     const bookId = searchParams.get("bookId");

//     if (!userId || !bookId) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "userId and bookId are required",
//         },
//         { status: 400 }
//       );
//     }

//     const bookmarks = await getCollection("bookmarks");

//     const result = await bookmarks
//       .find({ userId, bookId })
//       .sort({ createdAt: -1 })
//       .toArray();

//     return NextResponse.json({
//       success: true,
//       bookmarks: result.map((item) => ({
//         ...item,
//         _id: item._id.toString(),
//       })),
//     });
//   } catch (error) {
//     console.error("Bookmarks GET error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to fetch bookmarks" },
//       { status: 500 }
//     );
//   }
// }

// // POST: Create bookmark
// export async function POST(request) {
//   try {
//     const body = await request.json();

//     const {
//       userId,
//       bookId,
//       format,
//       currentPage,
//       cfi,
//       label,
//     } = body;

//     if (!userId || !bookId || !["PDF", "EPUB"].includes(format)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid bookmark data" },
//         { status: 400 }
//       );
//     }

//     if (
//       format === "PDF" &&
//       (!Number.isInteger(currentPage) || currentPage < 1)
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Invalid PDF page" },
//         { status: 400 }
//       );
//     }

//     if (
//       format === "EPUB" &&
//       (typeof cfi !== "string" || !cfi.startsWith("epubcfi("))
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Invalid EPUB location" },
//         { status: 400 }
//       );
//     }

//     const bookmarks = await getCollection("bookmarks");

//     const bookmark = {
//       userId,
//       bookId,
//       format,
//       ...(format === "PDF" ? { currentPage } : { cfi }),
//       label:
//         typeof label === "string" && label.trim()
//           ? label.trim().slice(0, 120)
//           : format === "PDF"
//             ? `Page ${currentPage}`
//             : "EPUB Bookmark",
//       createdAt: new Date(),
//     };

//     const result = await bookmarks.insertOne(bookmark);

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Bookmark created",
//         bookmark: {
//           ...bookmark,
//           _id: result.insertedId.toString(),
//         },
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("Bookmarks POST error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to create bookmark" },
//       { status: 500 }
//     );
//   }
// }

// // DELETE: Remove bookmark
// export async function DELETE(request) {
//   try {
//     const { searchParams } = new URL(request.url);

//     const userId = searchParams.get("userId");
//     const bookmarkId = searchParams.get("bookmarkId");

//     if (!userId || !bookmarkId) {
//       return NextResponse.json(
//         { success: false, message: "userId and bookmarkId are required" },
//         { status: 400 }
//       );
//     }

//     const { ObjectId } = await import("mongodb");

//     if (!ObjectId.isValid(bookmarkId)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid bookmark ID" },
//         { status: 400 }
//       );
//     }

//     const bookmarks = await getCollection("bookmarks");

//     const result = await bookmarks.deleteOne({
//       _id: new ObjectId(bookmarkId),
//       userId,
//     });

//     if (result.deletedCount === 0) {
//       return NextResponse.json(
//         { success: false, message: "Bookmark not found" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       message: "Bookmark deleted",
//     });
//   } catch (error) {
//     console.error("Bookmarks DELETE error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to delete bookmark" },
//       { status: 500 }
//     );
//   }
// }






import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollection } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/user-session";
import { requireAdmin } from "@/lib/auth/require-admin";

async function getSessionUser() {
  const user = await getCurrentUser();

  if (!user || user.role !== "user" || !ObjectId.isValid(user.id)) {
    return null;
  }

  return user;
}

async function canAccessBook(request, bookId) {
  const books = await getCollection("books");
  const book = await books.findOne({ bookId });

  if (!book) return { allowed: false, status: 404 };

  if (!book.isPublished && !requireAdmin(request)) {
    return { allowed: false, status: 403 };
  }

  return { allowed: true };
}

// GET: Fetch the current user's bookmarks for a book
export async function GET(request) {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please log in" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const bookId = searchParams.get("bookId");

    if (!bookId) {
      return NextResponse.json(
        { success: false, message: "bookId is required" },
        { status: 400 }
      );
    }

    const access = await canAccessBook(request, bookId);

    if (!access.allowed) {
      return NextResponse.json(
        { success: false, message: "Book is not available" },
        { status: access.status }
      );
    }

    const bookmarks = await getCollection("bookmarks");

    const result = await bookmarks
      .find({ userId: user.id, bookId })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({
      success: true,
      bookmarks: result.map((item) => ({
        ...item,
        _id: item._id.toString(),
      })),
    });
  } catch (error) {
    console.error("Bookmarks GET error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch bookmarks" },
      { status: 500 }
    );
  }
}

// POST: Create bookmark
export async function POST(request) {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please log in" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { bookId, format, currentPage, cfi, label } = body;

    if (
      typeof bookId !== "string" ||
      !bookId.trim() ||
      !["PDF", "EPUB"].includes(format)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid bookmark data" },
        { status: 400 }
      );
    }

    if (
      format === "PDF" &&
      (!Number.isSafeInteger(currentPage) || currentPage < 1)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid PDF page" },
        { status: 400 }
      );
    }

    if (
      format === "EPUB" &&
      (typeof cfi !== "string" ||
        !cfi.startsWith("epubcfi(") ||
        cfi.length > 2000)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid EPUB location" },
        { status: 400 }
      );
    }

    const access = await canAccessBook(request, bookId);

    if (!access.allowed) {
      return NextResponse.json(
        { success: false, message: "Book is not available" },
        { status: access.status }
      );
    }

    const bookmark = {
      userId: user.id,
      bookId,
      format,
      ...(format === "PDF" ? { currentPage } : { cfi }),
      label:
        typeof label === "string" && label.trim()
          ? label.trim().slice(0, 120)
          : format === "PDF"
            ? `Page ${currentPage}`
            : "EPUB Bookmark",
      createdAt: new Date(),
    };

    const bookmarks = await getCollection("bookmarks");
    const result = await bookmarks.insertOne(bookmark);

    return NextResponse.json(
      {
        success: true,
        message: "Bookmark created",
        bookmark: {
          ...bookmark,
          _id: result.insertedId.toString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Bookmarks POST error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to create bookmark" },
      { status: 500 }
    );
  }
}

// DELETE: Delete only the current user's bookmark
export async function DELETE(request) {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please log in" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const bookmarkId = searchParams.get("bookmarkId");

    if (!bookmarkId || !ObjectId.isValid(bookmarkId)) {
      return NextResponse.json(
        { success: false, message: "Invalid bookmark ID" },
        { status: 400 }
      );
    }

    const bookmarks = await getCollection("bookmarks");

    const result = await bookmarks.deleteOne({
      _id: new ObjectId(bookmarkId),
      userId: user.id,
    });

    if (!result.deletedCount) {
      return NextResponse.json(
        { success: false, message: "Bookmark not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Bookmark deleted",
    });
  } catch (error) {
    console.error("Bookmarks DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to delete bookmark" },
      { status: 500 }
    );
  }
}

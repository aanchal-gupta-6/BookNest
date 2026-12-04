
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/app/lib/mongodb";
import { getAuthenticatedUserId } from "@/app/lib/user-auth";

// export const dynamic = "force-dynamic";
// export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const userId = await getAuthenticatedUserId();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    const db = await getDb();

    const savedItems = await db
      .collection("userLibraries")
      .find({ userId })
      .sort({ savedAt: -1 })
      .toArray();

    const bookIds = savedItems.map((item) => item.bookId);

    const books = await db
      .collection("books")
      .find({
        bookId: { $in: bookIds },
        isPublished: true,
      })
      .project({
        _id: 0,
        bookId: 1,
        title: 1,
        author: 1,
        category: 1,
        description: 1,
        format: 1,
        coverStorageKey: 1,
        coverMimeType: 1,
      })
      .toArray();

    const bookMap = new Map(
      books.map((book) => [book.bookId, book])
    );

    const orderedBooks = bookIds
      .map((id) => bookMap.get(id))
      .filter(Boolean);

    return NextResponse.json({
      success: true,
      count: orderedBooks.length,
      books: orderedBooks,
    });
  } catch (error) {
    console.error("GET Library Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load library." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const bookId = body.bookId;

    if (!bookId || typeof bookId !== "string") {
      return NextResponse.json(
        { success: false, message: "Invalid book ID." },
        { status: 400 }
      );
    }

    const db = await getDb();

    const book = await db.collection("books").findOne({
      bookId,
      isPublished: true,
    });

    if (!book) {
      return NextResponse.json(
        { success: false, message: "Book not found." },
        { status: 404 }
      );
    }

    await db.collection("userLibraries").updateOne(
      { userId, bookId },
      {
        $setOnInsert: {
          userId,
          bookId,
          savedAt: new Date(),
        },
      },
      { upsert: true }
    );

    return NextResponse.json({
      success: true,
      message: "Book added to your library.",
    });
  } catch (error) {
    console.error("POST Library Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to save book." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUserId();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const bookId = body.bookId;

    if (!bookId || typeof bookId !== "string") {
      return NextResponse.json(
        { success: false, message: "Invalid book ID." },
        { status: 400 }
      );
    }

    const db = await getDb();

    await db.collection("userLibraries").deleteOne({
      userId,
      bookId,
    });

    return NextResponse.json({
      success: true,
      message: "Book removed from your library.",
    });
  } catch (error) {
    console.error("DELETE Library Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to remove book." },
      { status: 500 }
    );
  }
}

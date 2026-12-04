
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollection } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user-session";

// export const runtime = "nodejs";

export async function GET() {
  try {
    const admin = await getCurrentAdmin();
    const user = admin ? null : await getCurrentUser();
    const account = admin || user;

    if (!account) {
      return NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      );
    }

    if (!ObjectId.isValid(account.id)) {
      return NextResponse.json(
        { success: false, message: "Invalid account ID." },
        { status: 400 }
      );
    }

    const books = await getCollection("books");

    const myBooks = await books
      .find({ authorId: new ObjectId(account.id) })
      .sort({ updatedAt: -1 })
      .toArray();

    return NextResponse.json(
      {
        success: true,
        books: myBooks.map((book) => ({
          id: book._id.toString(),
          title: book.title || "Untitled Book",
          description: book.description || "",
          category: book.category || "",
          coverUrl: book.coverUrl || "",
          status: book.status || "draft",
          chaptersCount:
            book.chaptersCount || book.chapters?.length || 0,
          updatedAt: book.updatedAt || book.createdAt || null,
          rejectionReason: book.rejectionReason || "",
        })),
      },
      {
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("My books API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load your books." },
      { status: 500 }
    );
  }
}

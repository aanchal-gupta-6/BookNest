
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollection } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/auth/session";

// export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await getCurrentAdmin();

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Admin access required." },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid book ID." },
        { status: 400 }
      );
    }

    const books = await getCollection("books");

    const book = await books.findOne({
      _id: new ObjectId(id),
      status: "pending_review",
    });

    if (!book) {
      return NextResponse.json(
        { success: false, message: "Pending review book not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        book: {
          id: book._id.toString(),
          title: book.title || "",
          description: book.description || "",
          category: book.category || "",
          coverUrl: book.coverUrl || "",
          language: book.language || "English",
          authorName: book.authorName || "Unknown author",
          authorEmail: book.authorEmail || "",
          chapters: (book.chapters || []).map(
            (chapter: {
              id?: string;
              title?: string;
              content?: string;
              order?: number;
            }) => ({
              id: chapter.id || "",
              title: chapter.title || "Untitled Chapter",
              content: chapter.content || "",
              order: chapter.order || 0,
            })
          ),
        },
      },
      {
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    console.error("Review book detail error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load book preview." },
      { status: 500 }
    );
  }
}

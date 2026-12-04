
import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollection } from "@/lib/db";

// export const runtime = "nodejs";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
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
      status: "published",
    });

    if (!book) {
      return NextResponse.json(
        { success: false, message: "Book not found." },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        book: {
          id: book._id.toString(),
          title: book.title || "Untitled Book",
          description: book.description || "",
          category: book.category || "",
          coverUrl: book.coverUrl || "",
          language: book.language || "English",
          authorName: book.authorName || "BookNest Author",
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
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Public book API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load book." },
      { status: 500 }
    );
  }
}

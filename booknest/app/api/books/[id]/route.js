import { NextResponse } from "next/server";
import { getCollection } from "@/lib/db";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "Book ID is required" },
        { status: 400 }
      );
    }

    const books = await getCollection("books");

    const book = await books.findOne(
      {
        bookId: id,
        isPublished: true,
      },
      {
        projection: {
          storageKey: 0,
        },
      }
    );

    if (!book) {
      return NextResponse.json(
        { success: false, message: "Book not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      book: {
        ...book,
        _id: book._id.toString(),
      },
    });
  } catch (error) {
    console.error("Book details API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch book details" },
      { status: 500 }
    );
  }
}
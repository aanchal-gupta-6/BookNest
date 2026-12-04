import { NextResponse } from "next/server";
import { getCollection } from "@/lib/db";
import { randomUUID } from "node:crypto";

export async function POST() {
  try {
    const books = await getCollection("books");

    const testBook = {
      bookId: randomUUID(),
      title: "BookNest Test Book",
      author: "Test Author",
      description: "Testing direct MongoDB insertion",
      format: "PDF",
    //   storageKey: "test/test-book.pdf",
    storageKey: `test/${randomUUID()}.pdf`,
      mimeType: "application/pdf",
      fileSize: 1024,
      isPublished: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await books.insertOne(testBook);

    return NextResponse.json({
      success: true,
      message: "Test book inserted successfully",
      insertedId: result.insertedId.toString(),
      book: testBook,
    });
  } catch (error) {
    console.error("Test book insertion error:", error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
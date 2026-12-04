
import { NextResponse } from "next/server";
import fs from "node:fs/promises";

import { getCollection } from "@/lib/db";
import { resolveStorageKey } from "@/lib/storage/filesystem";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const books = await getCollection("books");

    const book = await books.findOne({
      bookId: id,
      isPublished: true,
    });

    if (!book || !book.coverStorageKey || !book.coverMimeType) {
      return NextResponse.json(
        { success: false, message: "Cover image not found" },
        { status: 404 }
      );
    }

    const filePath = resolveStorageKey(book.coverStorageKey);
    const imageBuffer = await fs.readFile(filePath);

    return new NextResponse(new Uint8Array(imageBuffer), {
      status: 200,
      headers: {
        "Content-Type": book.coverMimeType,
        "Content-Length": String(imageBuffer.length),
        "Cache-Control": "public, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Cover image error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to load cover image" },
      { status: 500 }
    );
  }
}

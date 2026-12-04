
import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";

import { getCollection } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/require-admin";
import { resolveStorageKey } from "@/lib/storage/filesystem";

// export const dynamic = "force-dynamic";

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

    const book = await books.findOne({ bookId: id });

    if (!book) {
      return NextResponse.json(
        { success: false, message: "Book not found" },
        { status: 404 }
      );
    }

    // Published books are publicly readable.
    // Unpublished books require admin authorization.
    if (!book.isPublished && !requireAdmin(request)) {
      return NextResponse.json(
        { success: false, message: "Book is not available" },
        { status: 403 }
      );
    }

    if (!["PDF", "EPUB"].includes(book.format)) {
      return NextResponse.json(
        { success: false, message: "Unsupported book format" },
        { status: 415 }
      );
    }

    const filePath = resolveStorageKey(book.storageKey);
    const stat = await fs.promises.stat(filePath);

    if (!stat.isFile()) {
      return NextResponse.json(
        { success: false, message: "Book file not found" },
        { status: 404 }
      );
    }

    const fileSize = stat.size;

    const contentType =
      book.format === "PDF"
        ? "application/pdf"
        : "application/epub+zip";

    const headers = {
      "Content-Type": contentType,
      "Accept-Ranges": "bytes",
      "Content-Disposition": "inline",
      "Cache-Control": book.isPublished
        ? "public, max-age=3600"
        : "private, no-store",
      "X-Content-Type-Options": "nosniff",
    };

    // Handle HTTP Range requests.
    const range = request.headers.get("range");

    let start = 0;
    let end = fileSize - 1;
    let status = 200;

    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(range);

      if (!match || (!match[1] && !match[2])) {
        return new Response(null, {
          status: 416,
          headers: {
            "Content-Range": `bytes */${fileSize}`,
          },
        });
      }

      if (match[1]) {
        start = Number(match[1]);
        end = match[2] ? Number(match[2]) : fileSize - 1;
      } else {
        const suffixLength = Number(match[2]);

        if (suffixLength <= 0) {
          return new Response(null, {
            status: 416,
            headers: {
              "Content-Range": `bytes */${fileSize}`,
            },
          });
        }

        start = Math.max(0, fileSize - suffixLength);
        end = fileSize - 1;
      }

      if (
        !Number.isSafeInteger(start) ||
        !Number.isSafeInteger(end) ||
        start < 0 ||
        start >= fileSize ||
        end < start
      ) {
        return new Response(null, {
          status: 416,
          headers: {
            "Content-Range": `bytes */${fileSize}`,
          },
        });
      }

      end = Math.min(end, fileSize - 1);
      status = 206;

      headers["Content-Range"] =
        `bytes ${start}-${end}/${fileSize}`;
    }

    const contentLength = end - start + 1;

    headers["Content-Length"] = String(contentLength);

    const stream = fs.createReadStream(filePath, {
      start,
      end,
    });

    stream.on("error", (error) => {
      console.error("Book file stream error:", error);
    });

    return new Response(Readable.toWeb(stream), {
      status,
      headers,
    });
  } catch (error) {
    console.error("Book file API error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to serve book file",
      },
      { status: 500 }
    );
  }
}

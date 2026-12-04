
import { NextRequest, NextResponse } from "next/server";
import { getCollection } from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    const q = (searchParams.get("q") || "").trim();
    const category = searchParams.get("category") || "";
    const sort = searchParams.get("sort") || "newest";
    const page = Math.max(1, Number(searchParams.get("page")) || 1);
    const limit = 12;

    const filter: Record<string, any> = {
      isPublished: true,
    };

    if (q) {
      const safeQuery = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { title: { $regex: safeQuery, $options: "i" } },
        { author: { $regex: safeQuery, $options: "i" } },
        { description: { $regex: safeQuery, $options: "i" } },
        { category: { $regex: safeQuery, $options: "i" } },
      ];
    }

    if (category) {
      filter.category = category;
    }

    const sortOptions: Record<string, any> = {
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
      az: { title: 1 },
      za: { title: -1 },
    };

    const books = await getCollection("books");

    const total = await books.countDocuments(filter);

    const results = await books
      .find(filter, {
        projection: {
          storageKey: 0,
        },
      })
      .sort(sortOptions[sort] || sortOptions.newest)
      .skip((page - 1) * limit)
      .limit(limit)
      .toArray();

    return NextResponse.json(
      {
        success: true,
        books: results.map((book) => ({
          ...book,
          _id: book._id.toString(),
          coverStorageKey: book.coverStorageKey || null,
          createdAt: book.createdAt
            ? new Date(book.createdAt).toISOString()
            : null,
        })),
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Book search error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to search books",
      },
      { status: 500 }
    );
  }
}

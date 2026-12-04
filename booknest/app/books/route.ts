
// import { NextResponse } from "next/server";
// import { getCollection } from "@/lib/db";

// export const runtime = "nodejs";
// export const dynamic = "force-dynamic";

// export async function GET() {
//   try {
//     const booksCollection = await getCollection("books");

//     const books = await booksCollection
//       .find(
//         { isPublished: true },
//         { projection: { storageKey: 0 } }
//       )
//       .sort({ createdAt: -1 })
//       .toArray();

//     const formattedBooks = books.map((book) => ({
//       ...book,
//       _id: book._id.toString(),
//       bookId: book.bookId,
//       createdAt: book.createdAt
//         ? new Date(book.createdAt).toISOString()
//         : null,
//     }));

//     return NextResponse.json({
//       success: true,
//       count: formattedBooks.length,
//       books: formattedBooks,
//     });
//   } catch (error) {
//     console.error("GET BOOKS ERROR:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Failed to fetch books",
//       },
//       { status: 500 }
//     );
//   }
// }



import { NextResponse } from "next/server";
import { getCollection } from "@/lib/db";

// export const runtime = "nodejs";
// export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const collection = await getCollection("books");

    const books = await collection
      .find(
        { isPublished: true },
        { projection: { storageKey: 0 } }
      )
      .sort({ createdAt: -1 })
      .toArray();

    const formattedBooks = books.map((book) => ({
      ...book,
      _id: book._id.toString(),
      bookId: book.bookId,
      createdAt: book.createdAt
        ? new Date(book.createdAt).toISOString()
        : null,
    }));

    return NextResponse.json({
      success: true,
      count: formattedBooks.length,
      books: formattedBooks,
    });
  } catch (error) {
    console.error("GET BOOKS ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Failed to fetch books" },
      { status: 500 }
    );
  }
}


import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollection } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user-session";

// export const runtime = "nodejs";

async function getAccount() {
  const admin = await getCurrentAdmin();

  if (admin) {
    return {
      id: admin.id,
      name: admin.name,
      role: "admin",
    };
  }

  const user = await getCurrentUser();

  if (user) {
    return {
      id: user.id,
      name: user.name,
      role: "user",
    };
  }

  return null;
}

async function getAuthorizedBook(id: string) {
  if (!ObjectId.isValid(id)) {
    return {
      error: NextResponse.json(
        { success: false, message: "Invalid book ID." },
        { status: 400 }
      ),
    };
  }

  const account = await getAccount();

  if (!account) {
    return {
      error: NextResponse.json(
        { success: false, message: "Please login first." },
        { status: 401 }
      ),
    };
  }

  const books = await getCollection("books");

  const book = await books.findOne({
    _id: new ObjectId(id),
  });

  if (!book) {
    return {
      error: NextResponse.json(
        { success: false, message: "Book not found." },
        { status: 404 }
      ),
    };
  }

  const isAdmin = account.role === "admin";
  const isOwner =
    book.authorId?.toString() === account.id;

  if (!isAdmin && !isOwner) {
    return {
      error: NextResponse.json(
        { success: false, message: "You cannot edit this book." },
        { status: 403 }
      ),
    };
  }

  return { account, book, books };
}

// export async function GET(
//   _request: NextRequest,
//   { params }: { params: Promise<{ id: string }> }
// ) {
//   try {
//     const { id } = await params;
//     const result = await getAuthorizedBook(id);

//     if (result.error) return result.error;

//     const { book } = result;

//     return NextResponse.json(
//       {
//         success: true,
//         book: {
//           id: book._id.toString(),
//           title: book.title,
//           description: book.description || "",
//           category: book.category || "",
//           coverUrl: book.coverUrl || "",
//           language: book.language || "English",
//           status: book.status || "draft",
//           chapters: book.chapters || [],
//         },
//       },
//       {
//         headers: {
//           "Cache-Control": "no-store",
//         },
//       }
//     );
//   } catch (error) {
//     console.error("Get book error:", error);

//     return NextResponse.json(
//       { success: false, message: "Failed to load book." },
//       { status: 500 }
//     );
//   }
// }


export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const result = await getAuthorizedBook(id);

    if (result.error) return result.error;

    const { book } = result;
    const { _id, ...bookData } = book;

    return NextResponse.json(
      {
        success: true,
        book: {
          ...bookData,
          id: _id.toString(),
          title: book.title ?? "",
          description: book.description ?? "",
          chapters: book.chapters ?? [],
        },
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Get book error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to load book." },
      { status: 500 }
    );
  }
}

// export async function PATCH(
//   request: NextRequest,
//   { params }: { params: Promise<{ id: string }> }
// ) {
//   try {
//     const { id } = await params;
//     const result = await getAuthorizedBook(id);

//     if (result.error) return result.error;

//     const body = await request.json();

//     const title = String(body.title || "").trim();
//     const description = String(body.description || "").trim();
//     const chapters = body.chapters;

//     if (!title) {
//       return NextResponse.json(
//         { success: false, message: "Book title is required." },
//         { status: 400 }
//       );
//     }

//     if (title.length > 120) {
//       return NextResponse.json(
//         { success: false, message: "Title is too long." },
//         { status: 400 }
//       );
//     }

//     if (!Array.isArray(chapters)) {
//       return NextResponse.json(
//         { success: false, message: "Chapters must be an array." },
//         { status: 400 }
//       );
//     }

//     if (chapters.length > 500) {
//       return NextResponse.json(
//         { success: false, message: "Maximum 500 chapters allowed." },
//         { status: 400 }
//       );
//     }

//     const cleanChapters = chapters.map((chapter, index) => ({
//       id: String(chapter.id || new ObjectId().toString()),
//       title: String(chapter.title || `Chapter ${index + 1}`).trim(),
//       content: String(chapter.content || ""),
//       order: index + 1,
//       updatedAt: new Date(),
//     }));

//     await result.books.updateOne(
//       { _id: new ObjectId(id) },
//       {
//         $set: {
//           title,
//           description,
//           chapters: cleanChapters,
//           chaptersCount: cleanChapters.length,
//           updatedAt: new Date(),
//         },
//       }
//     );

//     return NextResponse.json({
//       success: true,
//       message: "Book saved successfully.",
//     });
//   } catch (error) {
//     console.error("Update book error:", error);

//     return NextResponse.json(
//       { success: false, message: "Failed to save book." },
//       { status: 500 }
//     );
//   }
// }


//this is the correct code

// export async function PATCH(
//   request: NextRequest,
//   { params }: { params: Promise<{ id: string }> }
// ) {
//   try {
//     const { id } = await params;
//     const result = await getAuthorizedBook(id);

//     if (result.error) return result.error;

//     const body = await request.json();

//     const title = String(body.title ?? "").trim();

//     if (!title) {
//       return NextResponse.json(
//         { success: false, message: "Book title is required." },
//         { status: 400 }
//       );
//     }


//     if (title.length > 120) {
//       return NextResponse.json(
//         { success: false, message: "Title is too long." },
//         { status: 400 }
//       );
//     }

//     const updateData: Record<string, unknown> = {
//       title,
//       updatedAt: new Date(),
//     };

//     // Allowed book metadata fields
//     const metadataFields = [
//       "subtitle",
//       "description",
//       "synopsis",
//       "category",
//       "subcategory",
//       "genre",
//       "tags",
//       "language",
//       "coverUrl",
//       "authorName",
//       "coAuthor",
//       "targetAudience",
//       "ageGroup",
//       "writingStyle",
//       "pointOfView",
//       "estimatedWordCount",
//       "mainCharacters",
//       "bookOutline",
//       "seriesName",
//       "seriesNumber",
//       "isbn",
//       "publisher",
//       "publicationDate",
//       "copyright",
//       "visibility",
//     ];

//     for (const field of metadataFields) {
//       if (Object.prototype.hasOwnProperty.call(body, field)) {
//         updateData[field] = body[field];
//       }
//     }

//     // Only update chapters when the request includes them.
//     if (Object.prototype.hasOwnProperty.call(body, "chapters")) {
//       if (!Array.isArray(body.chapters)) {

//         if (result.book.status === "draft") {
//   updateData.status = "writing";
// }

//         return NextResponse.json(
//           { success: false, message: "Chapters must be an array." },
//           { status: 400 }
//         );
//       }

//       if (body.chapters.length > 500) {
//         return NextResponse.json(
//           { success: false, message: "Maximum 500 chapters allowed." },
//           { status: 400 }
//         );
//       }

//       const cleanChapters = body.chapters.map(
//         (chapter: any, index: number) => ({
//           id: String(chapter.id || new ObjectId().toString()),
//           title: String(chapter.title || `Chapter ${index + 1}`).trim(),
//           content: String(chapter.content || ""),
//           order: index + 1,
//           updatedAt: new Date(),
//         })
//       );

//       updateData.chapters = cleanChapters;
//       updateData.chaptersCount = cleanChapters.length;
//     }

//     await result.books.updateOne(
//       { _id: new ObjectId(id) },
//       { $set: updateData }
//     );

//     return NextResponse.json({
//       success: true,
//       message: "Book saved successfully.",
//       book: {
//         id,
//       },
//     });
//   } catch (error) {
//     console.error("Update book error:", error);

//     return NextResponse.json(
//       { success: false, message: "Failed to save book." },
//       { status: 500 }
//     );
//   }
// }


export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const result = await getAuthorizedBook(id);

    if (result.error) return result.error;

    const { account, book, books } = result;

    const body = await request.json();

    const isAdmin = account.role === "admin";

    // Non-admin writers cannot edit books after submission.
    if (
      !isAdmin &&
      ["submitted", "approved", "published"].includes(
        String(book.status || "")
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "This book is locked while it is under review.",
        },
        { status: 403 }
      );
    }

    // Build a partial update.
    const updateData: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    // -----------------------------------------
    // TITLE
    // -----------------------------------------
    if (body.title !== undefined) {
      const title = String(body.title ?? "").trim();

      if (!title) {
        return NextResponse.json(
          {
            success: false,
            message: "Book title is required.",
          },
          { status: 400 }
        );
      }

      if (title.length > 120) {
        return NextResponse.json(
          {
            success: false,
            message: "Title is too long.",
          },
          { status: 400 }
        );
      }

      updateData.title = title;
    }

    // -----------------------------------------
    // METADATA
    // -----------------------------------------
    const metadataFields = [
      "subtitle",
      "description",
      "synopsis",
      "category",
      "subcategory",
      "genre",
      "tags",
      "language",
      "coverUrl",
      "authorName",
      "coAuthor",
      "targetAudience",
      "ageGroup",
      "writingStyle",
      "pointOfView",
      "estimatedWordCount",
      "mainCharacters",
      "bookOutline",
      "seriesName",
      "seriesNumber",
      "isbn",
      "publisher",
      "publicationDate",
      "copyright",
      "visibility",
    ];

    for (const field of metadataFields) {
      if (Object.prototype.hasOwnProperty.call(body, field)) {
        updateData[field] = body[field];
      }
    }

    // -----------------------------------------
    // CHAPTERS
    // -----------------------------------------
    if (
      Object.prototype.hasOwnProperty.call(body, "chapters")
    ) {
      if (!Array.isArray(body.chapters)) {
        return NextResponse.json(
          {
            success: false,
            message: "Chapters must be an array.",
          },
          { status: 400 }
        );
      }

      if (body.chapters.length > 500) {
        return NextResponse.json(
          {
            success: false,
            message: "Maximum 500 chapters allowed.",
          },
          { status: 400 }
        );
      }

      const cleanChapters = body.chapters.map(
        (chapter: any, index: number) => ({
          id: String(
            chapter.id || new ObjectId().toString()
          ),
          title: String(
            chapter.title || `Chapter ${index + 1}`
          ).trim(),
          content: String(chapter.content || ""),
          order: index + 1,
          updatedAt: new Date(),
        })
      );

      updateData.chapters = cleanChapters;
      updateData.chaptersCount = cleanChapters.length;

      // First chapter save changes draft to writing.
      if (!isAdmin && book.status === "draft") {
        updateData.status = "writing";
      }
    }

    // -----------------------------------------
    // STATUS
    // -----------------------------------------
    if (body.status !== undefined) {
      const requestedStatus = String(body.status);

      // Normal writer can only submit for review.
      if (!isAdmin && requestedStatus !== "submitted") {
        return NextResponse.json(
          {
            success: false,
            message: "You are not allowed to change this status.",
          },
          { status: 403 }
        );
      }

      const allowedStatuses = [
        "draft",
        "writing",
        "submitted",
        "approved",
        "rejected",
        "published",
      ];

      if (!allowedStatuses.includes(requestedStatus)) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid book status.",
          },
          { status: 400 }
        );
      }

      if (requestedStatus === "submitted") {
        const finalTitle = String(
          body.title ?? book.title ?? ""
        ).trim();

        if (!finalTitle || finalTitle === "Untitled Book") {
          return NextResponse.json(
            {
              success: false,
              message: "Please add a book title before submitting.",
            },
            { status: 400 }
          );
        }

        const finalChapters = Array.isArray(body.chapters)
          ? body.chapters
          : book.chapters || [];

        if (finalChapters.length === 0) {
          return NextResponse.json(
            {
              success: false,
              message: "Add at least one chapter before submitting.",
            },
            { status: 400 }
          );
        }

        updateData.status = "submitted";
        updateData.submittedAt = new Date();
        updateData.rejectionReason = "";
      }

      if (isAdmin) {
        updateData.status = requestedStatus;

        if (requestedStatus === "approved") {
          updateData.approvedAt = new Date();
        }

        if (requestedStatus === "published") {
          updateData.publishedAt = new Date();
        }

        if (requestedStatus === "rejected") {
          updateData.rejectionReason = String(
            body.rejectionReason || ""
          );
        }
      }
    }

    // -----------------------------------------
    // UPDATE MONGODB
    // -----------------------------------------
    const updateResult = await books.updateOne(
      { _id: new ObjectId(id) },
      { $set: updateData as any }
    );

    if (updateResult.matchedCount === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "Book not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        updateData.status === "submitted"
          ? "Book submitted for review successfully."
          : "Book saved successfully.",
      book: {
        id,
        ...updateData,
      },
    });
  } catch (error) {
    console.error("Update book error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to save book.",
      },
      { status: 500 }
    );
  }
}
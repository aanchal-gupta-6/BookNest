
// import { NextResponse } from "next/server";
// import { ObjectId } from "mongodb";
// import { getCollection } from "@/lib/db";

// // GET: Fetch notes and highlights
// export async function GET(request) {
//   try {
//     const { searchParams } = new URL(request.url);

//     const userId = searchParams.get("userId");
//     const bookId = searchParams.get("bookId");

//     if (!userId || !bookId) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "userId and bookId are required",
//         },
//         { status: 400 }
//       );
//     }

//     const notesCollection = await getCollection("notes");

//     const notes = await notesCollection
//       .find({ userId, bookId })
//       .sort({ createdAt: -1 })
//       .toArray();

//     return NextResponse.json({
//       success: true,
//       count: notes.length,
//       notes: notes.map((item) => ({
//         ...item,
//         _id: item._id.toString(),
//       })),
//     });
//   } catch (error) {
//     console.error("Notes GET error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to fetch notes" },
//       { status: 500 }
//     );
//   }
// }

// // POST: Create a note or highlight
// export async function POST(request) {
//   try {
//     const body = await request.json();

//     const {
//       userId,
//       bookId,
//       format,
//       currentPage,
//       cfi,
//       selectedText,
//       note,
//       color,
//     } = body;

//     if (
//       !userId ||
//       !bookId ||
//       !["PDF", "EPUB"].includes(format)
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Invalid note data" },
//         { status: 400 }
//       );
//     }

//     if (
//       format === "PDF" &&
//       (!Number.isInteger(currentPage) || currentPage < 1)
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Invalid PDF page" },
//         { status: 400 }
//       );
//     }

//     if (
//       format === "EPUB" &&
//       (typeof cfi !== "string" || !cfi.startsWith("epubcfi("))
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Invalid EPUB location" },
//         { status: 400 }
//       );
//     }

//     if (
//       typeof selectedText !== "string" ||
//       !selectedText.trim() ||
//       selectedText.length > 10000
//     ) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Selected text is required (maximum 10,000 characters)",
//         },
//         { status: 400 }
//       );
//     }

//     if (
//       note !== undefined &&
//       (typeof note !== "string" || note.length > 5000)
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Note must be under 5,000 characters" },
//         { status: 400 }
//       );
//     }

//     const allowedColors = ["yellow", "green", "blue", "pink"];

//     const newNote = {
//       userId,
//       bookId,
//       format,
//       ...(format === "PDF" ? { currentPage } : { cfi }),
//       selectedText: selectedText.trim(),
//       note: typeof note === "string" ? note.trim() : "",
//       color: allowedColors.includes(color) ? color : "yellow",
//       createdAt: new Date(),
//       updatedAt: new Date(),
//     };

//     const notesCollection = await getCollection("notes");
//     const result = await notesCollection.insertOne(newNote);

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Note saved successfully",
//         note: {
//           ...newNote,
//           _id: result.insertedId.toString(),
//         },
//       },
//       { status: 201 }
//     );
//   } catch (error) {
//     console.error("Notes POST error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to save note" },
//       { status: 500 }
//     );
//   }
// }

// // PATCH: Update personal note or highlight color
// export async function PATCH(request) {
//   try {
//     const body = await request.json();

//     const { userId, noteId, note, color } = body;

//     if (!userId || !noteId || !ObjectId.isValid(noteId)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid user ID or note ID" },
//         { status: 400 }
//       );
//     }

//     const update = {
//       updatedAt: new Date(),
//     };

//     if (typeof note === "string") {
//       if (note.length > 5000) {
//         return NextResponse.json(
//           { success: false, message: "Note is too long" },
//           { status: 400 }
//         );
//       }

//       update.note = note.trim();
//     }

//     if (color !== undefined) {
//       if (!["yellow", "green", "blue", "pink"].includes(color)) {
//         return NextResponse.json(
//           { success: false, message: "Invalid highlight color" },
//           { status: 400 }
//         );
//       }

//       update.color = color;
//     }

//     if (Object.keys(update).length === 1) {
//       return NextResponse.json(
//         { success: false, message: "Nothing to update" },
//         { status: 400 }
//       );
//     }

//     const notesCollection = await getCollection("notes");

//     const result = await notesCollection.updateOne(
//       {
//         _id: new ObjectId(noteId),
//         userId,
//       },
//       { $set: update }
//     );

//     if (result.matchedCount === 0) {
//       return NextResponse.json(
//         { success: false, message: "Note not found" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       message: "Note updated successfully",
//     });
//   } catch (error) {
//     console.error("Notes PATCH error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to update note" },
//       { status: 500 }
//     );
//   }
// }

// // DELETE: Remove note
// export async function DELETE(request) {
//   try {
//     const { searchParams } = new URL(request.url);

//     const userId = searchParams.get("userId");
//     const noteId = searchParams.get("noteId");

//     if (!userId || !noteId || !ObjectId.isValid(noteId)) {
//       return NextResponse.json(
//         { success: false, message: "Invalid user ID or note ID" },
//         { status: 400 }
//       );
//     }

//     const notesCollection = await getCollection("notes");

//     const result = await notesCollection.deleteOne({
//       _id: new ObjectId(noteId),
//       userId,
//     });

//     if (result.deletedCount === 0) {
//       return NextResponse.json(
//         { success: false, message: "Note not found" },
//         { status: 404 }
//       );
//     }

//     return NextResponse.json({
//       success: true,
//       message: "Note deleted successfully",
//     });
//   } catch (error) {
//     console.error("Notes DELETE error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to delete note" },
//       { status: 500 }
//     );
//   }
// }







import { NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollection } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/user-session";
import { requireAdmin } from "@/lib/auth/require-admin";

const ALLOWED_COLORS = ["yellow", "green", "blue", "pink"];

async function getSessionUser() {
  const user = await getCurrentUser();

  if (!user || user.role !== "user" || !ObjectId.isValid(user.id)) {
    return null;
  }

  return user;
}

async function canAccessBook(request, bookId) {
  const books = await getCollection("books");
  const book = await books.findOne({ bookId });

  if (!book) return { allowed: false, status: 404 };

  if (!book.isPublished && !requireAdmin(request)) {
    return { allowed: false, status: 403 };
  }

  return { allowed: true };
}

// GET: Fetch current user's notes and highlights
export async function GET(request) {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please log in" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const bookId = searchParams.get("bookId");

    if (!bookId) {
      return NextResponse.json(
        { success: false, message: "bookId is required" },
        { status: 400 }
      );
    }

    const access = await canAccessBook(request, bookId);

    if (!access.allowed) {
      return NextResponse.json(
        { success: false, message: "Book is not available" },
        { status: access.status }
      );
    }

    const notesCollection = await getCollection("notes");

    const notes = await notesCollection
      .find({ userId: user.id, bookId })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({
      success: true,
      count: notes.length,
      notes: notes.map((item) => ({
        ...item,
        _id: item._id.toString(),
      })),
    });
  } catch (error) {
    console.error("Notes GET error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch notes" },
      { status: 500 }
    );
  }
}

// POST: Create a note or highlight
export async function POST(request) {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please log in" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const {
      bookId,
      format,
      currentPage,
      cfi,
      selectedText,
      note,
      color,
    } = body;

    if (
      typeof bookId !== "string" ||
      !bookId.trim() ||
      !["PDF", "EPUB"].includes(format)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid note data" },
        { status: 400 }
      );
    }

    if (
      format === "PDF" &&
      (!Number.isSafeInteger(currentPage) || currentPage < 1)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid PDF page" },
        { status: 400 }
      );
    }

    if (
      format === "EPUB" &&
      (typeof cfi !== "string" ||
        !cfi.startsWith("epubcfi(") ||
        cfi.length > 2000)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid EPUB location" },
        { status: 400 }
      );
    }

    if (
      typeof selectedText !== "string" ||
      !selectedText.trim() ||
      selectedText.length > 10000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Selected text is required (maximum 10,000 characters)",
        },
        { status: 400 }
      );
    }

    if (
      note !== undefined &&
      (typeof note !== "string" || note.length > 5000)
    ) {
      return NextResponse.json(
        { success: false, message: "Note must be under 5,000 characters" },
        { status: 400 }
      );
    }

    if (color !== undefined && !ALLOWED_COLORS.includes(color)) {
      return NextResponse.json(
        { success: false, message: "Invalid highlight color" },
        { status: 400 }
      );
    }

    const access = await canAccessBook(request, bookId);

    if (!access.allowed) {
      return NextResponse.json(
        { success: false, message: "Book is not available" },
        { status: access.status }
      );
    }

    const newNote = {
      userId: user.id,
      bookId,
      format,
      ...(format === "PDF" ? { currentPage } : { cfi }),
      selectedText: selectedText.trim(),
      note: typeof note === "string" ? note.trim() : "",
      color: color || "yellow",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const notesCollection = await getCollection("notes");
    const result = await notesCollection.insertOne(newNote);

    return NextResponse.json(
      {
        success: true,
        message: "Note saved successfully",
        note: {
          ...newNote,
          _id: result.insertedId.toString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Notes POST error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to save note" },
      { status: 500 }
    );
  }
}

// PATCH: Update the current user's note
export async function PATCH(request) {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please log in" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { noteId, note, color } = body;

    if (!noteId || !ObjectId.isValid(noteId)) {
      return NextResponse.json(
        { success: false, message: "Invalid note ID" },
        { status: 400 }
      );
    }

    const update = {
      updatedAt: new Date(),
    };

    if (typeof note === "string") {
      if (note.length > 5000) {
        return NextResponse.json(
          { success: false, message: "Note is too long" },
          { status: 400 }
        );
      }

      update.note = note.trim();
    }

    if (color !== undefined) {
      if (!ALLOWED_COLORS.includes(color)) {
        return NextResponse.json(
          { success: false, message: "Invalid highlight color" },
          { status: 400 }
        );
      }

      update.color = color;
    }

    if (Object.keys(update).length === 1) {
      return NextResponse.json(
        { success: false, message: "Nothing to update" },
        { status: 400 }
      );
    }

    const notesCollection = await getCollection("notes");

    const result = await notesCollection.updateOne(
      {
        _id: new ObjectId(noteId),
        userId: user.id,
      },
      { $set: update }
    );

    if (!result.matchedCount) {
      return NextResponse.json(
        { success: false, message: "Note not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Note updated successfully",
    });
  } catch (error) {
    console.error("Notes PATCH error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to update note" },
      { status: 500 }
    );
  }
}

// DELETE: Delete only the current user's note
export async function DELETE(request) {
  try {
    const user = await getSessionUser();

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Please log in" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const noteId = searchParams.get("noteId");

    if (!noteId || !ObjectId.isValid(noteId)) {
      return NextResponse.json(
        { success: false, message: "Invalid note ID" },
        { status: 400 }
      );
    }

    const notesCollection = await getCollection("notes");

    const result = await notesCollection.deleteOne({
      _id: new ObjectId(noteId),
      userId: user.id,
    });

    if (!result.deletedCount) {
      return NextResponse.json(
        { success: false, message: "Note not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Note deleted successfully",
    });
  } catch (error) {
    console.error("Notes DELETE error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to delete note" },
      { status: 500 }
    );
  }
}

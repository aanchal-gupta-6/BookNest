// import { NextResponse } from "next/server";
// import { getCollection } from "@/lib/db";

// export async function GET(request) {
//   try {
//     const { searchParams } = new URL(request.url);

//     const userId = searchParams.get("userId");
//     const bookId = searchParams.get("bookId");

//     if (!userId || !bookId) {
//       return NextResponse.json(
//         { success: false, message: "userId and bookId are required" },
//         { status: 400 }
//       );
//     }

//     const collection = await getCollection("readingProgress");

//     const progress = await collection.findOne({ userId, bookId });

//     return NextResponse.json({
//       success: true,
//       progress,
//     });
//   } catch (error) {
//     console.error("Reading progress GET error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to fetch reading progress" },
//       { status: 500 }
//     );
//   }
// }

// export async function POST(request) {
//   try {
//     const body = await request.json();

//     const {
//       userId,
//       bookId,
//       currentPage,
//       totalPages,
//     } = body;

//     if (
//       !userId ||
//       !bookId ||
//       !Number.isInteger(currentPage) ||
//       !Number.isInteger(totalPages) ||
//       currentPage < 1 ||
//       totalPages < 1 ||
//       currentPage > totalPages
//     ) {
//       return NextResponse.json(
//         { success: false, message: "Invalid reading progress data" },
//         { status: 400 }
//       );
//     }

//     const progress = Math.round((currentPage / totalPages) * 100);

//     const collection = await getCollection("readingProgress");

//     await collection.updateOne(
//       { userId, bookId },
//       {
//         $set: {
//           currentPage,
//           totalPages,
//           progress,
//           updatedAt: new Date(),
//         },
//         $setOnInsert: {
//           userId,
//           bookId,
//           createdAt: new Date(),
//         },
//       },
//       { upsert: true }
//     );

//     return NextResponse.json({
//       success: true,
//       message: "Reading progress saved",
//       progress: {
//         userId,
//         bookId,
//         currentPage,
//         totalPages,
//         progress,
//       },
//     });
//   } catch (error) {
//     console.error("Reading progress POST error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to save reading progress" },
//       { status: 500 }
//     );
//   }
// }



// import { NextResponse } from "next/server";
// import { getCollection } from "@/lib/db";

// export async function GET(request) {
//   try {
//     const { searchParams } = new URL(request.url);

//     const userId = searchParams.get("userId");
//     const bookId = searchParams.get("bookId");

//     if (!userId || !bookId) {
//       return NextResponse.json(
//         { success: false, message: "userId and bookId are required" },
//         { status: 400 }
//       );
//     }

//     const collection = await getCollection("readingProgress");

//     const progress = await collection.findOne({ userId, bookId });

//     return NextResponse.json({
//       success: true,
//       progress,
//     });
//   } catch (error) {
//     console.error("Progress GET error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to fetch progress" },
//       { status: 500 }
//     );
//   }
// }

// export async function POST(request) {
//   try {
//     const body = await request.json();

//     const { userId, bookId, format } = body;

//     if (!userId || !bookId) {
//       return NextResponse.json(
//         { success: false, message: "userId and bookId are required" },
//         { status: 400 }
//       );
//     }

//     const collection = await getCollection("readingProgress");

//     let updateData = {
//       format,
//       updatedAt: new Date(),
//     };

//     if (format === "PDF") {
//       const { currentPage, totalPages } = body;

//       if (
//         !Number.isInteger(currentPage) ||
//         !Number.isInteger(totalPages) ||
//         currentPage < 1 ||
//         totalPages < 1 ||
//         currentPage > totalPages
//       ) {
//         return NextResponse.json(
//           { success: false, message: "Invalid PDF progress" },
//           { status: 400 }
//         );
//       }

//       updateData.currentPage = currentPage;
//       updateData.totalPages = totalPages;
//       updateData.progress = Math.round(
//         (currentPage / totalPages) * 100
//       );
//     } else if (format === "EPUB") {
//       const { cfi, percentage } = body;

//       if (
//         typeof cfi !== "string" ||
//         !cfi.startsWith("epubcfi(") ||
//         typeof percentage !== "number" ||
//         !Number.isFinite(percentage) ||
//         percentage < 0 ||
//         percentage > 100
//       ) {
//         return NextResponse.json(
//           { success: false, message: "Invalid EPUB progress" },
//           { status: 400 }
//         );
//       }

//       updateData.cfi = cfi;
//       updateData.progress = Math.round(percentage);
//     } else {
//       return NextResponse.json(
//         { success: false, message: "Unsupported book format" },
//         { status: 400 }
//       );
//     }

//     await collection.updateOne(
//       { userId, bookId },
//       {
//         $set: updateData,
//         $setOnInsert: {
//           userId,
//           bookId,
//           createdAt: new Date(),
//         },
//       },
//       { upsert: true }
//     );

//     return NextResponse.json({
//       success: true,
//       message: "Reading progress saved",
//     });
//   } catch (error) {
//     console.error("Progress POST error:", error);

//     return NextResponse.json(
//       { success: false, message: "Unable to save progress" },
//       { status: 500 }
//     );
//   }
// }





import { NextResponse } from "next/server";
import { getCollection } from "@/lib/db";
import { getAuthenticatedUserId } from "@/app/lib/user-auth";

// export const runtime = "nodejs";

// GET: Fetch all progress or progress for one book
export async function GET(request) {
  try {
    const userId = await getAuthenticatedUserId();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const bookId = searchParams.get("bookId");

    const collection = await getCollection("readingProgress");

    const query = { userId: userId.toString() };

    if (bookId) {
      query.bookId = bookId;

      const progress = await collection.findOne(query);

      return NextResponse.json({
        success: true,
        progress,
      });
    }

    // Library page: return all progress for logged-in user
    const progress = await collection
      .find(query)
      .sort({ updatedAt: -1 })
      .toArray();

    return NextResponse.json({
      success: true,
      count: progress.length,
      progress,
    });
  } catch (error) {
    console.error("Progress GET error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to fetch progress" },
      { status: 500 }
    );
  }
}

// POST: Save reading progress
export async function POST(request) {
  try {
    const userId = await getAuthenticatedUserId();

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { bookId, format } = body;

    if (!bookId || typeof bookId !== "string") {
      return NextResponse.json(
        { success: false, message: "bookId is required" },
        { status: 400 }
      );
    }

    const collection = await getCollection("readingProgress");

    const updateData = {
      format,
      updatedAt: new Date(),
    };

    if (format === "PDF") {
      const { currentPage, totalPages } = body;

      if (
        !Number.isInteger(currentPage) ||
        !Number.isInteger(totalPages) ||
        currentPage < 1 ||
        totalPages < 1 ||
        currentPage > totalPages
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid PDF progress" },
          { status: 400 }
        );
      }

      updateData.currentPage = currentPage;
      updateData.totalPages = totalPages;
      updateData.progress = Math.round(
        (currentPage / totalPages) * 100
      );
    } else if (format === "EPUB") {
      const { cfi, percentage } = body;

      if (
        typeof cfi !== "string" ||
        !cfi.startsWith("epubcfi(") ||
        typeof percentage !== "number" ||
        !Number.isFinite(percentage) ||
        percentage < 0 ||
        percentage > 100
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid EPUB progress" },
          { status: 400 }
        );
      }

      updateData.cfi = cfi;
      updateData.progress = Math.round(percentage);
    } else {
      return NextResponse.json(
        { success: false, message: "Unsupported book format" },
        { status: 400 }
      );
    }

    updateData.status =
      updateData.progress >= 100 ? "completed" : "reading";

    await collection.updateOne(
      {
        userId: userId.toString(),
        bookId,
      },
      {
        $set: updateData,
        $setOnInsert: {
          userId: userId.toString(),
          bookId,
          createdAt: new Date(),
        },
      },
      { upsert: true }
    );

    return NextResponse.json({
      success: true,
      message: "Reading progress saved",
      progress: updateData,
    });
  } catch (error) {
    console.error("Progress POST error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to save progress" },
      { status: 500 }
    );
  }
}

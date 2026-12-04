
// import { NextRequest, NextResponse } from "next/server";
// import { ObjectId } from "mongodb";
// import { getCollection } from "@/lib/db";
// import { getCurrentAdmin } from "@/lib/auth/session";
// import { getCurrentUser } from "@/lib/auth/user-session";

// // export const runtime = "nodejs";

// const ALLOWED_CATEGORIES = [
//   "Fiction",
//   "Non-Fiction",
//   "Technology",
//   "Business",
//   "Finance",
//   "Education",
//   "Self-Help",
//   "Biography",
//   "Poetry",
//   "Other",
// ];

// export async function POST(request: NextRequest) {
//   try {
//     // Check admin or reader session
//     const admin = await getCurrentAdmin();

//     const user = admin ? null : await getCurrentUser();

//     const account = admin || user;

//     if (!account) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Please log in to create a book.",
//         },
//         { status: 401 }
//       );
//     }

//     const body = await request.json();

//     const title = String(body.title || "").trim();
//     const description = String(body.description || "").trim();
//     const category = String(body.category || "").trim();
//     const coverUrl = String(body.coverUrl || "").trim();
//     const language = String(body.language || "English").trim();

//     // Validate title
//     if (!title) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Book title is required.",
//         },
//         { status: 400 }
//       );
//     }

//     if (title.length > 120) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Book title cannot exceed 120 characters.",
//         },
//         { status: 400 }
//       );
//     }

//     // Validate description
//     if (description.length > 2000) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Description cannot exceed 2000 characters.",
//         },
//         { status: 400 }
//       );
//     }

//     // Validate category
//     if (!ALLOWED_CATEGORIES.includes(category)) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Please select a valid category.",
//         },
//         { status: 400 }
//       );
//     }

//     // Validate cover URL if provided
//     if (coverUrl) {
//       try {
//         const parsedUrl = new URL(coverUrl);

//         if (!["http:", "https:"].includes(parsedUrl.protocol)) {
//           throw new Error("Invalid URL protocol");
//         }
//       } catch {
//         return NextResponse.json(
//           {
//             success: false,
//             message: "Please provide a valid cover image URL.",
//           },
//           { status: 400 }
//         );
//       }
//     }

//     const books = await getCollection("books");

//     const now = new Date();

//     const bookDocument = {
//       title,
//       description,
//       category,
//       coverUrl,
//       language,

//       // Book ownership
//       authorId: new ObjectId(account.id),
//       authorRole: account.role,
//       authorName: account.name,
//       authorEmail: account.email,

//       // Initial book state
//       status: "draft",
//       chapters: [],
//       chaptersCount: 0,

//       createdAt: now,
//       updatedAt: now,
//     };

//     const result = await books.insertOne(bookDocument);

//     return NextResponse.json(
//   {
//     success: true,
//     book: {
//       id: result.insertedId.toString(),
//       title: bookDocument.title,
//       status: "draft",
//     },
//   },
//   { status: 201 }
// );

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Book created successfully.",
//         book: {
//           id: result.insertedId.toString(),
//           title,
//           status: "draft",
//         },
//       },
//       {
//         status: 201,
//         headers: {
//           "Cache-Control": "no-store",
//         },
//       }
//     );
//   } catch (error) {
//     console.error("CREATE BOOK ERROR:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to create book. Please try again.",
//       },
//       { status: 500 }
//     );
//   }
// }




import { NextRequest, NextResponse } from "next/server";
import { ObjectId } from "mongodb";
import { getCollection } from "@/lib/db";
import { getCurrentAdmin } from "@/lib/auth/session";
import { getCurrentUser } from "@/lib/auth/user-session";

const ALLOWED_CATEGORIES = [
  "Fiction",
  "Non-Fiction",
  "Self-Help",
  "Business",
  "Finance",
  "Technology",
  "Education",
  "Biography",
  "Romance",
  "Mystery",
  "Fantasy",
  "Science Fiction",
  "Poetry",
  "History",
  "Other",
];

export async function POST(request: NextRequest) {
  try {
    const admin = await getCurrentAdmin();
    const user = admin ? null : await getCurrentUser();
    const account = admin || user;

    if (!account) {
      return NextResponse.json(
        {
          success: false,
          message: "Please log in to create a book.",
        },
        { status: 401 }
      );
    }

    const body = await request.json();

    const title = String(body.title || "").trim();
    const category = String(body.category || "").trim();

    if (!title) {
      return NextResponse.json(
        { success: false, message: "Book title is required." },
        { status: 400 }
      );
    }

    if (title.length > 120) {
      return NextResponse.json(
        { success: false, message: "Title cannot exceed 120 characters." },
        { status: 400 }
      );
    }

    if (!ALLOWED_CATEGORIES.includes(category)) {
      return NextResponse.json(
        { success: false, message: "Invalid book category." },
        { status: 400 }
      );
    }

    const coverUrl = String(body.coverUrl || "").trim();

    if (coverUrl) {
      try {
        const url = new URL(coverUrl);

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid URL");
        }
      } catch {
        return NextResponse.json(
          { success: false, message: "Invalid cover image URL." },
          { status: 400 }
        );
      }
    }

    const visibility =
      body.visibility === "public" ? "public" : "private";

    // const now = new Date();

    // const bookDocument = {
    //   // Basic details
    //   title,
    //   subtitle: String(body.subtitle || ""),
    //   description: String(body.description || ""),
    //   synopsis: String(body.synopsis || ""),
    //   category,
    //   subcategory: String(body.subcategory || ""),
    //   genre: Array.isArray(body.genre) ? body.genre : [],
    //   tags: Array.isArray(body.tags) ? body.tags : [],
    //   language: String(body.language || "English"),
    //   coverUrl,

    //   // Author details
    //   authorId: new ObjectId(account.id),
    //   authorRole: account.role,
    //   authorName: String(body.authorName || account.name || ""),
    //   authorEmail: account.email,
    //   coAuthor: String(body.coAuthor || ""),
    //   targetAudience: String(body.targetAudience || "General Audience"),
    //   ageGroup: String(body.ageGroup || ""),

    //   // Writing details
    //   writingStyle: String(body.writingStyle || "Simple"),
    //   pointOfView: String(body.pointOfView || "Third Person"),
    //   estimatedWordCount: Math.max(
    //     0,
    //     Number(body.estimatedWordCount) || 0
    //   ),
    //   mainCharacters: String(body.mainCharacters || ""),
    //   bookOutline: String(body.bookOutline || ""),

    //   // Series details
    //   seriesName: String(body.seriesName || ""),
    //   seriesNumber: Math.max(
    //     1,
    //     Number(body.seriesNumber) || 1
    //   ),

    //   // Publishing details
    //   isbn: String(body.isbn || ""),
    //   publisher: String(body.publisher || ""),
    //   publicationDate: String(body.publicationDate || ""),
    //   copyright: String(body.copyright || ""),
    //   visibility,

    //   // Book status
    //   status: "draft",
    //   chapters: [],
    //   chaptersCount: 0,

    //   createdAt: now,
    //   updatedAt: now,
    // };

    const now = new Date();

const bookDocument = {
  // Form data
  // ...formData,

  // Basic details
  title,
  subtitle: String(body.subtitle || ""),
  description: String(body.description || ""),
  synopsis: String(body.synopsis || ""),
  category,
  subcategory: String(body.subcategory || ""),
  genre: Array.isArray(body.genre) ? body.genre : [],
  tags: Array.isArray(body.tags) ? body.tags : [],
  language: String(body.language || "English"),
  coverUrl,

  // Author details
  authorId: new ObjectId(account.id),
  authorRole: account.role,
  authorName: String(body.authorName || account.name || ""),
  authorEmail: account.email,
  coAuthor: String(body.coAuthor || ""),
  targetAudience: String(body.targetAudience || "General Audience"),
  ageGroup: String(body.ageGroup || ""),

  // Writing details
  writingStyle: String(body.writingStyle || "Simple"),
  pointOfView: String(body.pointOfView || "Third Person"),
  estimatedWordCount: Math.max(
    0,
    Number(body.estimatedWordCount) || 0
  ),
  mainCharacters: String(body.mainCharacters || ""),
  bookOutline: String(body.bookOutline || ""),

  // Series details
  seriesName: String(body.seriesName || ""),
  seriesNumber: Math.max(
    1,
    Number(body.seriesNumber) || 1
  ),

  // Publishing details
  isbn: String(body.isbn || ""),
  publisher: String(body.publisher || ""),
  publicationDate: String(body.publicationDate || ""),
  copyright: String(body.copyright || ""),
  visibility,

  // Book status
  status: "draft",
  chapters: [],
  chaptersCount: 0,

  submittedAt: null,
  approvedAt: null,
  publishedAt: null,
  rejectionReason: "",

  createdAt: now,
  updatedAt: now,
};

    const books = await getCollection("books");

    const result = await books.insertOne(bookDocument);

    return NextResponse.json(
      {
        success: true,
        message: "Book created successfully.",
        book: {
          id: result.insertedId.toString(),
          title: bookDocument.title,
          status: bookDocument.status,
        },
      },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("CREATE BOOK ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to create book. Please try again.",
      },
      { status: 500 }
    );
  }
}






// import { NextRequest, NextResponse } from "next/server";
// import { ObjectId } from "mongodb";
// import { getCollection } from "@/lib/db";
// import { getCurrentAdmin } from "@/lib/auth/session";
// import { getCurrentUser } from "@/lib/auth/user-session";

// const ALLOWED_CATEGORIES = [
//   "Fiction",
//   "Non-Fiction",
//   "Technology",
//   "Business",
//   "Finance",
//   "Education",
//   "Self-Help",
//   "Biography",
//   "Poetry",
//   "Other",
// ];

// export async function POST(request: NextRequest) {
//   try {
//     // Check admin or reader session
//     const admin = await getCurrentAdmin();
//     const user = admin ? null : await getCurrentUser();
//     const account = admin || user;

//     if (!account) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Please log in to create a book.",
//         },
//         { status: 401 }
//       );
//     }

//     const body = await request.json();

//     const title = String(body.title || "").trim();
//     const description = String(body.description || "").trim();
//     const category = String(body.category || "").trim();
//     const coverUrl = String(body.coverUrl || "").trim();
//     const language = String(body.language || "English").trim();

//     if (!title) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Book title is required.",
//         },
//         { status: 400 }
//       );
//     }

//     if (title.length > 120) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Book title cannot exceed 120 characters.",
//         },
//         { status: 400 }
//       );
//     }

//     if (description.length > 2000) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Description cannot exceed 2000 characters.",
//         },
//         { status: 400 }
//       );
//     }

//     if (!ALLOWED_CATEGORIES.includes(category)) {
//       return NextResponse.json(
//         {
//           success: false,
//           message: "Please select a valid category.",
//         },
//         { status: 400 }
//       );
//     }

//     if (coverUrl) {
//       try {
//         const parsedUrl = new URL(coverUrl);

//         if (!["http:", "https:"].includes(parsedUrl.protocol)) {
//           throw new Error("Invalid URL protocol");
//         }
//       } catch {
//         return NextResponse.json(
//           {
//             success: false,
//             message: "Please provide a valid cover image URL.",
//           },
//           { status: 400 }
//         );
//       }
//     }

//     const books = await getCollection("books");
//     const now = new Date();

//     const bookDocument = {
//       title,
//       description,
//       category,
//       coverUrl,
//       language,

//       // Book ownership
//       authorId: new ObjectId(account.id),
//       authorRole: account.role,
//       authorName: account.name,
//       authorEmail: account.email,

//       // Initial book state
//       status: "draft",
//       chapters: [],
//       chaptersCount: 0,

//       createdAt: now,
//       updatedAt: now,
//     };

//     const result = await books.insertOne(bookDocument);

//     const bookId = result.insertedId.toString();

//     return NextResponse.json(
//       {
//         success: true,
//         message: "Book created successfully.",
//         book: {
//           id: bookId,
//           _id: bookId,
//           title: bookDocument.title,
//           status: bookDocument.status,
//         },
//       },
//       {
//         status: 201,
//         headers: {
//           "Cache-Control": "no-store",
//         },
//       }
//     );
//   } catch (error) {
//     console.error("CREATE BOOK ERROR:", error);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Unable to create book. Please try again.",
//       },
//       { status: 500 }
//     );
//   }
// }

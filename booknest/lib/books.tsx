// // // export type Chapter = {
// // //   title: string;
// // //   paragraphs: string[];
// // // };

// // // export type Book = {
// // //   id: number;
// // //   title: string;
// // //   author: string;
// // //   category: string;
// // //   cover: string;
// // //   description: string;
// // //   chapters: Chapter[];
// // // };

// // // export const books: Book[] = [
// // //   {
// // //     id: 1,
// // //     title: "Pride and Prejudice",
// // //     author: "Jane Austen",
// // //     category: "Romance",
// // //     cover:
// // //       "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
// // //     description: "A timeless classic about love and society.",
// // //     chapters: [
// // //       {
// // //         title: "Chapter 1",
// // //         paragraphs: [
// // //           "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
// // //           "However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.",
// // //           "The arrival of a wealthy gentleman in the neighbourhood soon becomes a subject of lively conversation. Families wonder about his character, his intentions, and the possibility of a suitable marriage.",
// // //           "In the Bennet household, news of a new neighbour brings excitement and a discussion that will shape the events to come.",
// // //         ],
// // //       },
// // //       {
// // //         title: "Chapter 2",
// // //         paragraphs: [
// // //           "Mr. Bennet had already formed his own opinion of the new neighbour, but his family was eager to hear more.",
// // //           "Mrs. Bennet hoped that an introduction would soon be arranged. Her daughters, meanwhile, had their own thoughts about the prospects that lay before them.",
// // //           "As conversations continued, the family began to consider the possibilities that a new arrival might bring to their quiet neighbourhood.",
// // //         ],
// // //       },
// // //     ],
// // //   },
// // //   {
// // //     id: 2,
// // //     title: "Alice in Wonderland",
// // //     author: "Lewis Carroll",
// // //     category: "Fantasy",
// // //     cover:
// // //       "https://covers.openlibrary.org/b/isbn/9780141321073-L.jpg",
// // //     description: "A magical journey into a curious world.",
// // //     chapters: [
// // //       {
// // //         title: "Chapter 1 — Down the Rabbit-Hole",
// // //         paragraphs: [
// // //           "Alice was beginning to feel rather tired of sitting by her sister on the bank, and of having nothing to do.",
// // //           "She wondered what the world would be like if something unexpected happened. The afternoon seemed quiet, yet curiosity was already carrying her thoughts far beyond the riverbank.",
// // //           "Then she noticed a White Rabbit hurrying past. There was something unusual about its appearance and its hurried manner, and Alice felt compelled to follow it.",
// // //           "Before long, curiosity led her toward a strange adventure unlike anything she had ever imagined.",
// // //         ],
// // //       },
// // //       {
// // //         title: "Chapter 2 — The Pool of Tears",
// // //         paragraphs: [
// // //           "Alice found herself in a world where ordinary rules no longer seemed dependable.",
// // //           "As she tried to understand the strange changes around her, she began to wonder how she would ever find her way home.",
// // //         ],
// // //       },
// // //     ],
// // //   },
// // //   {
// // //     id: 3,
// // //     title: "Frankenstein",
// // //     author: "Mary Shelley",
// // //     category: "Fiction",
// // //     cover:
// // //       "https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg",
// // //     description: "A classic tale of ambition and consequence.",
// // //     chapters: [
// // //       {
// // //         title: "Chapter 1",
// // //         paragraphs: [
// // //           "Victor Frankenstein begins by describing his family and the circumstances of his early life.",
// // //           "His childhood is shaped by family affection, learning, and a growing fascination with the mysteries of the natural world.",
// // //           "As his interests deepen, he becomes increasingly determined to understand the forces that govern life and existence.",
// // //         ],
// // //       },
// // //       {
// // //         title: "Chapter 2",
// // //         paragraphs: [
// // //           "Victor's curiosity continues to grow as he studies the natural sciences.",
// // //           "His search for knowledge gradually becomes a powerful ambition, setting him on a path with consequences he cannot yet foresee.",
// // //         ],
// // //       },
// // //     ],
// // //   },
// // //   {
// // //     id: 4,
// // //     title: "The Adventures of Sherlock Holmes",
// // //     author: "Arthur Conan Doyle",
// // //     category: "Mystery",
// // //     cover:
// // //       "https://covers.openlibrary.org/b/isbn/9780140439083-L.jpg",
// // //     description: "Solve mysteries with the legendary detective.",
// // //     chapters: [
// // //       {
// // //         title: "A Scandal in Bohemia",
// // //         paragraphs: [
// // //           "To Sherlock Holmes she is always the woman. I have seldom heard him mention her under any other name.",
// // //           "In his eyes she eclipses and predominates the whole of her sex. It was not that he felt any emotion akin to love for Irene Adler.",
// // //           "Holmes valued a keen mind, careful observation, and the ability to draw conclusions from details others might overlook.",
// // //           "An unexpected visitor would soon bring a new problem to his attention, one that called for more than ordinary deduction.",
// // //         ],
// // //       },
// // //       {
// // //         title: "The Red-Headed League",
// // //         paragraphs: [
// // //           "A curious case arrives with a story that seems almost too strange to be true.",
// // //           "Holmes listens carefully, paying attention to details that initially appear unimportant. Each observation helps him build a clearer picture of the mystery.",
// // //         ],
// // //       },
// // //     ],
// // //   },
// // // ];

// // // export const categories = [
// // //   "All Books",
// // //   "Fiction",
// // //   "Fantasy",
// // //   "Mystery",
// // //   "Romance",
// // // ];



// // // import { NextResponse } from "next/server";
// // // import { prisma } from "@/lib/books";

// // // export async function GET(request: Request) {
// // //   try {
// // //     const { searchParams } = new URL(request.url);

// // //     const q = searchParams.get("q")?.trim() ?? "";
// // //     const category = searchParams.get("category")?.trim() ?? "";
// // //     const limit = Math.min(
// // //       Math.max(Number(searchParams.get("limit")) || 24, 1),
// // //       50
// // //     );

// // //     const books = await prisma.book.findMany({
// // //       where: {
// // //         AND: [
// // //           q
// // //             ? {
// // //                 OR: [
// // //                   { title: { contains: q, mode: "insensitive" } },
// // //                   {
// // //                     authors: {
// // //                       some: {
// // //                         author: {
// // //                           name: { contains: q, mode: "insensitive" },
// // //                         },
// // //                       },
// // //                     },
// // //                   },
// // //                 ],
// // //               }
// // //             : {},
// // //           category && category !== "All Books"
// // //             ? {
// // //                 categories: {
// // //                   some: {
// // //                     category: {
// // //                       name: { equals: category, mode: "insensitive" },
// // //                     },
// // //                   },
// // //                 },
// // //               }
// // //             : {},
// // //         ],
// // //       },
// // //       include: {
// // //         authors: { include: { author: true } },
// // //         categories: { include: { category: true } },
// // //       },
// // //       orderBy: { title: "asc" },
// // //       take: limit,
// // //     });

// // //     return NextResponse.json({ books });
// // //   } catch (error) {
// // //     console.error("Book query failed:", error);

// // //     return NextResponse.json(
// // //       { error: "Books load nahi ho paayin." },
// // //       { status: 500 }
// // //     );
// // //   }
// // // }



// // export type Book = {
// //   id: number;
// //   title: string;
// //   author: string;
// //   category: string;
// //   cover: string;
// //   description: string;
// // };

// // export const books: Book[] = [
// //   {
// //     id: 1,
// //     title: "Pride and Prejudice",
// //     author: "Jane Austen",
// //     category: "Romance",
// //     cover:
// //       "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
// //     description: "A timeless classic about love and society.",
// //   },
// //   {
// //     id: 2,
// //     title: "Alice in Wonderland",
// //     author: "Lewis Carroll",
// //     category: "Fantasy",
// //     cover:
// //       "https://covers.openlibrary.org/b/isbn/9780141321073-L.jpg",
// //     description: "A magical journey into a curious world.",
// //   },
// //   {
// //     id: 3,
// //     title: "Frankenstein",
// //     author: "Mary Shelley",
// //     category: "Fiction",
// //     cover:
// //       // "https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg",
// //       "https://covers.openlibrary.org/b/isbn/9780141321073-L.jpg",
// //     description: "A classic tale of ambition and consequence.",
// //   },
// //   {
// //     id: 4,
// //     title: "The Adventures of Sherlock Holmes",
// //     author: "Arthur Conan Doyle",
// //     category: "Mystery",
// //     cover:
// //       "https://covers.openlibrary.org/b/isbn/9780140439083-L.jpg",
// //     description: "Solve mysteries with the legendary detective.",
// //   },
// // ];



// export type Book = {
//   id: number;
//   title: string;
//   author: string;
//   category: string;
//   cover: string;
//   description: string;
//   format: "text" | "pdf" | "epub";
//   content?: string;
//   fileUrl?: string;
// };

// export const books: Book[] = [
//   {
//     id: 1,
//     title: "The Secret Garden",
//     author: "Frances Hodgson Burnett",
//     category: "Fiction",
//     cover: "/books/secret-garden.jpg",
//     description: "A classic story of discovery and friendship.",
//     format: "text",
//     content: `Mary Lennox discovers a hidden garden.

// Chapter 1: There Is No One Left

// Mary discovers a new world filled with mystery, nature, and friendship.`,
//   },
//   {
//     id: 2,
//     title: "Sample PDF Book",
//     author: "BookNest Library",
//     category: "Fiction",
//     cover: "/book-placeholder.png",
//     description: "Read this book in PDF format.",
//     format: "pdf",
//     fileUrl: "/books/sample.pdf",
//   },
//   {
//     id: 3,
//     title: "Sample EPUB Book",
//     author: "BookNest Library",
//     category: "Fantasy",
//     cover: "/book-placeholder.png",
//     description: "Read this book in EPUB format.",
//     format: "epub",
//     fileUrl: "/books/sample.epub",
//   },
// ];



export const books = [
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Improvement",
    cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    description:
      "An easy and proven way to build good habits and break bad ones.",
    pages: 320,
    rating: 4.8,
    format: "Ebook",
    featured: true,
    popular: true,
    audioUrl: "",
    videoUrl: "",
    downloadUrl: "",
  },
  {
    id: "the-alchemist",
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    cover: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg",
    description:
      "A philosophical story about following your dreams and discovering your destiny.",
    pages: 208,
    rating: 4.7,
    format: "Ebook",
    featured: true,
    popular: true,
    audioUrl: "",
    videoUrl: "",
    downloadUrl: "",
  },
  {
    id: "deep-work",
    title: "Deep Work",
    author: "Cal Newport",
    category: "Productivity",
    cover: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
    description:
      "Learn to focus without distraction on cognitively demanding tasks.",
    pages: 304,
    rating: 4.6,
    format: "Ebook",
    featured: false,
    popular: true,
    audioUrl: "",
    videoUrl: "",
    downloadUrl: "",
  },
  {
    id: "psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
    description:
      "Timeless lessons on wealth, greed, happiness and human behaviour.",
    pages: 256,
    rating: 4.8,
    format: "Ebook",
    featured: true,
    popular: true,
    audioUrl: "",
    videoUrl: "",
    downloadUrl: "",
  },
  {
    id: "think-and-grow-rich",
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    category: "Personal Growth",
    cover: "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
    description:
      "A classic guide to personal achievement and financial success.",
    pages: 320,
    rating: 4.5,
    format: "Ebook",
    featured: false,
    popular: true,
    audioUrl: "",
    videoUrl: "",
    downloadUrl: "",
  },
  {
    id: "sherlock-holmes",
    title: "Sherlock Holmes",
    author: "Arthur Conan Doyle",
    category: "Mystery",
    cover: "https://covers.openlibrary.org/b/isbn/9780553212419-L.jpg",
    description:
      "Discover the adventures of the legendary detective Sherlock Holmes.",
    pages: 307,
    rating: 4.7,
    format: "Ebook",
    featured: false,
    popular: true,
    audioUrl: "",
    videoUrl: "",
    downloadUrl: "",
  },
  {
    id: "rich-dad-poor-dad",
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    category: "Finance",
    cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
    description:
      "Learn the difference between working for money and making money work for you.",
    pages: 336,
    rating: 4.6,
    format: "Ebook",
    featured: true,
    popular: true,
    audioUrl: "",
    videoUrl: "",
    downloadUrl: "",
  },
  {
    id: "pride-and-prejudice",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Classic",
    cover: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
    description:
      "A timeless novel about love, society, family and relationships.",
    pages: 432,
    rating: 4.6,
    format: "Ebook",
    featured: false,
    popular: false,
    audioUrl: "",
    videoUrl: "",
    downloadUrl: "",
  },
];

export const categories = [
  // "All Books",
  // "Fiction",
  // "Finance",
  // "Self Improvement",
  // "Productivity",
  // "Personal Growth",
  // "Mystery",
  // "Classic",

  //  "All",
  // "Fiction",
  // "Business",
  // "Finance",
  // "Self-Help",
  // "Technology",
  // "Non-Fiction",
  // "Biography",
  // "Psychology",
  // "Education",
  // "Classic",
  // "History",
  // "Science",
  // "Store",
  // "Science",
  // "Science",
  "All",
  "Fiction",
  "Business",
  "Finance",
  "Self Help",
  "Technology",
  "Non-Fiction",
  "Biography",
  "Psychology",
  "Education",
  "Classic",
  "History",
  "Science",
  "Story",
  "Novel",
  "Romance",
  "Spiritual",
  "Health",
  "Cooking",
  "Poetry",
  "Mystery",
];

export const getBookById = (id: string) =>
  books.find((book) => book.id === id);

export const getFeaturedBooks = () =>
  books.filter((book) => book.featured);

export const getPopularBooks = () =>
  books.filter((book) => book.popular);


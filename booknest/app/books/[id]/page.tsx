// "use client";

// import Link from "next/link";
// import { useParams } from "next/navigation";
// import { useState } from "react";
// // import {
// //   ArrowLeft,
// //   ArrowDownToLine,
// //   BookOpen,
// //   Check,
// //   ChevronRight,
// //   Copy,
// //   FileText,
// //   LibraryBig,
// //   Share2,
// //   BookMarked,
// // } from "lucide-react";

// import {
//   ArrowLeft,
//   ArrowRight,
//   ArrowDownToLine,
//   BookOpen,
//   Check,
//   ChevronRight,
//   FileText,
//   LibraryBig,
//   Share2,
//   BookMarked,
// } from "lucide-react";


// const books = [
//   {
//     id: "atomic-habits",
//     title: "Atomic Habits",
//     author: "James Clear",
//     category: "Self-Help",
//     cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
//     description:
//       "A practical guide to building better habits, breaking bad ones, and making small improvements that compound over time. Atomic Habits explores how tiny changes to your daily routines can lead to remarkable results.",
//     format: "PDF",
//     pages: 320,
//     downloadable: false,
//     downloadUrl: "",
//     featured: true,
//   },
//   {
//     id: "the-alchemist",
//     title: "The Alchemist",
//     author: "Paulo Coelho",
//     category: "Fiction",
//     cover: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
//     description:
//       "A young shepherd travels in search of treasure and discovers lessons about purpose, courage, and following his dreams. A timeless story about listening to your heart and finding meaning in the journey.",
//     format: "EPUB",
//     pages: 208,
//     downloadable: false,
//     downloadUrl: "",
//     featured: true,
//   },
//   {
//     id: "deep-work",
//     title: "Deep Work",
//     author: "Cal Newport",
//     category: "Productivity",
//     cover: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
//     description:
//       "Learn how focused, distraction-free work can help you produce better results, develop valuable skills, and do meaningful work in a world full of distractions.",
//     format: "PDF",
//     pages: 304,
//     downloadable: false,
//     downloadUrl: "",
//     featured: true,
//   },
//   {
//     id: "psychology-of-money",
//     title: "The Psychology of Money",
//     author: "Morgan Housel",
//     category: "Finance",
//     cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
//     description:
//       "Timeless lessons about wealth, greed, happiness, and the role that human behavior plays in financial decisions. Explore how people think about money and make choices that shape their financial lives.",
//     format: "PDF",
//     pages: 256,
//     downloadable: false,
//     downloadUrl: "",
//     featured: false,
//   },
//   {
//     id: "think-and-grow-rich",
//     title: "Think and Grow Rich",
//     author: "Napoleon Hill",
//     category: "Self-Help",
//     cover: "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
//     description:
//       "A classic personal-development book exploring ambition, persistence, planning, and the principles associated with achieving personal goals.",
//     format: "EPUB",
//     pages: 320,
//     downloadable: false,
//     downloadUrl: "",
//     featured: false,
//   },
//   {
//     id: "sherlock-holmes",
//     title: "The Adventures of Sherlock Holmes",
//     author: "Arthur Conan Doyle",
//     category: "Mystery",
//     cover: "https://covers.openlibrary.org/b/isbn/9780140439074-L.jpg",
//     description:
//       "A collection of detective stories featuring Sherlock Holmes and his remarkable powers of observation, deduction, and problem-solving.",
//     format: "PDF",
//     pages: 307,
//     downloadable: false,
//     downloadUrl: "",
//     featured: false,
//   },
//   {
//     id: "rich-dad-poor-dad",
//     title: "Rich Dad Poor Dad",
//     author: "Robert T. Kiyosaki",
//     category: "Finance",
//     cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
//     description:
//       "An introduction to financial literacy, assets, liabilities, and different approaches to understanding money and wealth.",
//     format: "PDF",
//     pages: 336,
//     downloadable: false,
//     downloadUrl: "",
//     featured: false,
//   },
//   {
//     id: "pride-and-prejudice",
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     category: "Fiction",
//     cover: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
//     description:
//       "A celebrated classic about love, family, first impressions, and social expectations in nineteenth-century England.",
//     format: "EPUB",
//     pages: 432,
//     downloadable: false,
//     downloadUrl: "",
//     featured: false,
//   },
// ];

// type Book = (typeof books)[number];

// export default function BookDetailsPage() {
//   const params = useParams<{ id: string }>();
//   const [copied, setCopied] = useState(false);
//   const [saved, setSaved] = useState(false);

//   const book = books.find((item) => item.id === params.id);

//   if (!book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] px-5 text-[#203B30]">
//         <div className="max-w-sm text-center">
//           <BookOpen className="mx-auto text-[#66876B]" size={42} />
//           <h1 className="mt-5 text-2xl font-semibold">Book not found</h1>
//           <p className="mt-2 text-sm text-[#777C73]">
//             This book may have been removed or the link may be incorrect.
//           </p>
//           <Link
//             href="/"
//             className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#244B3A] px-5 text-sm font-semibold text-white"
//           >
//             <ArrowLeft size={16} />
//             Back to library
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   const relatedBooks = books
//     .filter(
//       (item) => item.id !== book.id && item.category === book.category
//     )
//     .slice(0, 4);

//   // async function handleShare() {
//   //   const url = window.location.href;

//   //   if (navigator.share) {
//   //     try {
//   //       await navigator.share({
//   //         title: book.title,
//   //         text: `Discover ${book.title} by ${book.author} on BookNest.`,
//   //         url,
//   //       });
//   //       return;
//   //     } catch (error) {
//   //       if (error instanceof Error && error.name === "AbortError") return;
//   //     }
//   //   }

//   //   try {
//   //     await navigator.clipboard.writeText(url);
//   //     setCopied(true);
//   //     window.setTimeout(() => setCopied(false), 2000);
//   //   } catch {
//   //     window.prompt("Copy this book link:", url);
//   //   }
//   // }


//   // const book = books.find((item) => item.id === params.id);

// // if (!book) {
// //   return (
// //     <div className="p-10 text-center">
// //       <h1>Book not found</h1>
// //       <Link href="/">Back to library</Link>
// //     </div>
// //   );
// // }

// // // Define this AFTER the book check
// // async function handleShare() {
// //   const url = window.location.href;

// //   try {
// //     if (navigator.share) {
// //       await navigator.share({
// //         title: book.title,
// //         text: `Discover ${book.title} by ${book.author} on BookNest.`,
// //         url,
// //       });
// //       return;
// //     }

// //     await navigator.clipboard.writeText(url);
// //     setCopied(true);
// //     window.setTimeout(() => setCopied(false), 2000);
// //   } catch (error) {
// //     if (error instanceof Error && error.name === "AbortError") {
// //       return;
// //     }

// //     window.prompt("Copy this book link:", url);
// //   }
// // }
// // const book = books.find((item) => item.id === params.id);

// if (!book) {
//   return (
//     <div className="p-10 text-center">
//       <h1>Book not found</h1>
//       <Link href="/">Back to library</Link>
//     </div>
//   );
// }

// // Define this AFTER the book check
// async function handleShare(book: Book) {
//   const url = window.location.href;

//   try {
//     if (navigator.share) {
//       await navigator.share({
//         title: book.title,
//         text: `Discover ${book.title} by ${book.author} on BookNest.`,
//         url,
//       });
//       return;
//     }

//     await navigator.clipboard.writeText(url);
//     setCopied(true);
//     window.setTimeout(() => setCopied(false), 2000);
//   } catch (error) {
//     if (error instanceof Error && error.name === "AbortError") {
//       return;
//     }

//     window.prompt("Copy this book link:", url);
//   }
// }

//   return (
//     <main className="min-h-screen overflow-x-clip bg-[#FAF9F5] pb-24 text-[#203B30] md:pb-10">
//       {/* Header */}
//       <header className="sticky top-0 z-30 border-b border-[#E9E7DE] bg-[#FAF9F5]/95 backdrop-blur-md">
//         <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
//           <Link href="/" className="flex items-center gap-2.5">
//             <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#244B3A] text-white">
//               <BookOpen size={20} />
//             </span>
//             <span className="text-xl font-bold tracking-tight">
//               Book<span className="text-[#66876B]">Nest</span>
//             </span>
//           </Link>

//           <Link
//             href="/"
//             className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#DDE1D7] px-4 text-sm font-medium text-[#244B3A] transition hover:bg-[#F0F3EA]"
//           >
//             <ArrowLeft size={16} />
//             <span className="hidden sm:inline">Back to library</span>
//             <span className="sm:hidden">Back</span>
//           </Link>
//         </div>
//       </header>

//       {/* Breadcrumb */}
//       <div className="mx-auto max-w-7xl px-4 pt-5 sm:px-8 sm:pt-7">
//         <nav className="flex items-center gap-2 overflow-hidden text-xs text-[#899084] sm:text-sm">
//           <Link href="/" className="shrink-0 hover:text-[#244B3A]">
//             Home
//           </Link>
//           <ChevronRight size={14} className="shrink-0" />
//           <Link href="/#explore" className="shrink-0 hover:text-[#244B3A]">
//             Library
//           </Link>
//           <ChevronRight size={14} className="shrink-0" />
//           <span className="truncate text-[#42654B]">{book.title}</span>
//         </nav>
//       </div>

//       {/* Main book details */}
//       <section className="mx-auto max-w-7xl px-4 py-7 sm:px-8 sm:py-12">
//         <div className="grid gap-8 md:grid-cols-[minmax(240px,0.75fr)_1.25fr] md:gap-12 lg:gap-20">
//           {/* Book cover */}
//           <div className="mx-auto w-full max-w-\[270px] sm:max-w-[320px] md:max-w-none">
//             <div className="overflow-hidden rounded-2xl bg-[#EAE9DF] shadow-[0_16px_45px_rgba(32,59,48,0.12)]">
//               <img
//                 src={book.cover}
//                 alt={`Cover of ${book.title}`}
//                 className="aspect-\[3/4] w-full object-cover"
//               />
//             </div>

//             <div className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-[#E3E5DB] bg-white/70 px-4 py-3 text-sm text-[#69756A]">
//               <FileText size={17} className="text-[#66876B]" />
//               {book.format} document
//             </div>
//           </div>

//           {/* Book information */}
//           <div className="min-w-0">
//             <span className="inline-flex rounded-full bg-[#EAF0E8] px-3 py-1.5 text-xs font-semibold text-[#42654B]">
//               {book.category}
//             </span>

//             <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
//               {book.title}
//             </h1>

//             <p className="mt-3 text-base text-[#73786E] sm:text-lg">
//               By <span className="font-semibold text-[#42654B]">{book.author}</span>
//             </p>

//             {/* Book stats */}
//             <div className="mt-6 grid grid-cols-2 gap-3 sm:max-w-md">
//               <div className="rounded-xl border border-[#E3E5DB] bg-white/70 p-4">
//                 <p className="text-xs text-[#899084]">Format</p>
//                 <p className="mt-1 font-semibold">{book.format}</p>
//               </div>
//               <div className="rounded-xl border border-[#E3E5DB] bg-white/70 p-4">
//                 <p className="text-xs text-[#899084]">Page count</p>
//                 <p className="mt-1 font-semibold">{book.pages} pages</p>
//               </div>
//             </div>

//             {/* Actions */}
//             <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
//               <Link
//                 href={`/read/${book.id}`}
//                 className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#244B3A] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#183629] active:scale-[0.99]"
//               >
//                 <BookOpen size={18} />
//                 Read Book
//               </Link>

//               {book.downloadable && book.downloadUrl && (
//                 <a
//                   href={book.downloadUrl}
//                   download
//                   className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#D7DED3] bg-white px-6 py-3 text-sm font-semibold text-[#244B3A] transition hover:bg-[#EAF0E8]"
//                 >
//                   <ArrowDownToLine size={18} />
//                   Download
//                 </a>
//               )}

//               {/* <button
//                 type="button"
//                 onClick={handleShare}
//                 className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#D7DED3] bg-white px-6 py-3 text-sm font-semibold text-[#244B3A] transition hover:bg-[#EAF0E8]"
//               >
//                 {copied ? <Check size={18} /> : <Share2 size={18} />}
//                 {copied ? "Link Copied" : "Share Book"}
//               </button> */}
// <button
//   type="button"
//   onClick={() => handleShare(book)}
//   className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#D7DED3] bg-white px-6 py-3 text-sm font-semibold text-[#244B3A]"
// >
//   {copied ? <Check size={18} /> : <Share2 size={18} />}
//   {copied ? "Link Copied" : "Share Book"}
// </button>

//             </div>

//             <p className="mt-3 text-xs leading-5 text-[#899084]">
//               Download availability depends on the permissions set for this book.
//             </p>

//             {/* Description */}
//             <div className="mt-9 border-t border-[#E3E5DB] pt-7 sm:mt-10 sm:pt-8">
//               <h2 className="text-xl font-semibold">About this book</h2>
//               <p className="mt-4 text-sm leading-7 text-[#69756A] sm:text-base sm:leading-8">
//                 {book.description}
//               </p>
//             </div>

//             {/* Additional information */}
//             <div className="mt-7 rounded-2xl bg-[#F0F3EA] p-5 sm:p-6">
//               <div className="flex items-start gap-3">
//                 <BookMarked
//                   size={21}
//                   className="mt-0.5 shrink-0 text-[#42654B]"
//                 />
//                 <div>
//                   <h3 className="font-semibold">Your next reading session</h3>
//                   <p className="mt-1 text-sm leading-6 text-[#69756A]">
//                     Open the book reader to start reading. Your reading
//                     experience can be connected to bookmarks and reading
//                     progress as those features are implemented.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Related books */}
//       {relatedBooks.length > 0 && (
//         <section className="border-t border-[#E9E7DE] bg-[#F2F2E9]">
//           <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-14">
//             <div className="mb-6 flex items-end justify-between gap-3">
//               <div>
//                 <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#66876B]">
//                   Keep exploring
//                 </p>
//                 <h2 className="mt-2 text-2xl font-semibold">
//                   More in {book.category}
//                 </h2>
//               </div>
//               <Link
//                 href="/#explore"
//                 className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-[#244B3A]"
//               >
//                 All books <ArrowRight size={15} />
//               </Link>
//             </div>

//             <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4">
//               {relatedBooks.map((related) => (
//                 <Link
//                   key={related.id}
//                   href={`/books/${related.id}`}
//                   className="group min-w-0"
//                 >
//                   <div className="overflow-hidden rounded-xl bg-[#EAE9DF]">
//                     <img
//                       src={related.cover}
//                       alt={`Cover of ${related.title}`}
//                       loading="lazy"
//                       className="aspect-\[3/4] w-full object-cover transition duration-300 group-hover:scale-[1.03]"
//                     />
//                   </div>
//                   <p className="mt-3 line-clamp-2 text-sm font-semibold group-hover:text-[#66876B] sm:text-base">
//                     {related.title}
//                   </p>
//                   <p className="mt-1 truncate text-xs text-[#777C73] sm:text-sm">
//                     {related.author}
//                   </p>
//                 </Link>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       <footer className="border-t border-[#E9E7DE] px-4 py-6 text-center text-xs text-[#899084] sm:text-sm">
//         © {new Date().getFullYear()} BookNest · Discover your next favourite book.
//       </footer>
//     </main>
//   );
// }


// "use client";

// import Link from "next/link";
// import { useParams } from "next/navigation";
// import { useEffect, useState } from "react";
// import ReadingStatusSelector from "@/components/books/ReadingStatusSelector";
// import type { ReactNode } from "react";
// import {
//   ArrowLeft,
//   ArrowRight,
//   BookOpen,
//   Bookmark,
//   BookmarkCheck,
//   Check,
//   ChevronRight,
//   Clock3,
//   Download,
//   FileText,
//   Headphones,
//   Library,
//   Leaf,
//   Play,
//   Share2,
//   Sparkles,
//   Video,
//   X,
// } from "lucide-react";

// type Book = {
//   id: string;
//   title: string;
//   author: string;
//   category: string;
//   cover: string;
//   description: string;
//   detail: string;
//   format: string;
//   pages: number;
//   featured: boolean;
//   downloadUrl: string;
//   audioUrl: string;
//   videoUrl: string;
//   takeaways: string[];
// };

// const books: Book[] = [
//   {
//     id: "atomic-habits",
//     title: "Atomic Habits",
//     author: "James Clear",
//     category: "Self-Help",
//     cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
//     description:
//       "A practical guide to building better habits and making small improvements over time.",
//     detail:
//       "Tiny changes, repeated consistently, can lead to remarkable results. Learn how habits work and how to design your environment and routines to make positive behaviours easier to maintain.",
//     format: "PDF",
//     pages: 320,
//     featured: true,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Build small habits that compound over time.",
//       "Design your environment for better decisions.",
//       "Create routines that are easier to maintain.",
//       "Focus on systems rather than goals alone.",
//     ],
//   },
//   {
//     id: "the-alchemist",
//     title: "The Alchemist",
//     author: "Paulo Coelho",
//     category: "Fiction",
//     cover: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
//     description:
//       "A young shepherd travels in search of treasure and discovers the importance of following his dreams.",
//     detail:
//       "Santiago's search for treasure becomes a journey about purpose, courage, listening to your heart, and recognising opportunities along the way.",
//     format: "EPUB",
//     pages: 208,
//     featured: true,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Follow your curiosity and personal ambitions.",
//       "Recognise opportunities along your journey.",
//       "Learn from setbacks and new experiences.",
//       "Discover meaning in the journey itself.",
//     ],
//   },
//   {
//     id: "deep-work",
//     title: "Deep Work",
//     author: "Cal Newport",
//     category: "Productivity",
//     cover: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
//     description:
//       "Discover how focused, distraction-free work can help you achieve better results.",
//     detail:
//       "Cal Newport explores the value of sustained concentration and practical ways to protect your attention in a world full of interruptions.",
//     format: "PDF",
//     pages: 304,
//     featured: true,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Protect time for focused work.",
//       "Reduce unnecessary digital distractions.",
//       "Build routines that support concentration.",
//       "Measure progress through meaningful output.",
//     ],
//   },
//   {
//     id: "psychology-of-money",
//     title: "The Psychology of Money",
//     author: "Morgan Housel",
//     category: "Finance",
//     cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
//     description:
//       "Timeless lessons about wealth, risk, behaviour, and financial decision-making.",
//     detail:
//       "Through short stories and observations, Morgan Housel explores how personal history, emotion, luck, and behaviour shape our relationship with money.",
//     format: "PDF",
//     pages: 256,
//     featured: false,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Understand the role of behaviour in finance.",
//       "Think carefully about risk and uncertainty.",
//       "Give long-term decisions enough time.",
//       "Define what financial independence means to you.",
//     ],
//   },
//   {
//     id: "think-and-grow-rich",
//     title: "Think and Grow Rich",
//     author: "Napoleon Hill",
//     category: "Self-Help",
//     cover: "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
//     description:
//       "A classic guide to ambition, persistence, planning, and personal achievement.",
//     detail:
//       "A classic personal-development title centred on goal setting, persistence, planning, and the mindset behind long-term achievement.",
//     format: "EPUB",
//     pages: 320,
//     featured: false,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Set clear and meaningful goals.",
//       "Develop persistence through challenges.",
//       "Turn ideas into actionable plans.",
//       "Review your progress consistently.",
//     ],
//   },
//   {
//     id: "sherlock-holmes",
//     title: "The Adventures of Sherlock Holmes",
//     author: "Arthur Conan Doyle",
//     category: "Mystery",
//     cover: "https://covers.openlibrary.org/b/isbn/9780140439074-L.jpg",
//     description:
//       "A collection of detective stories featuring Sherlock Holmes and his powers of observation.",
//     detail:
//       "Follow Sherlock Holmes and Dr. Watson through cases that reward careful observation, logic, and attention to the smallest details.",
//     format: "PDF",
//     pages: 307,
//     featured: false,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Look closely at the evidence.",
//       "Question assumptions and first impressions.",
//       "Connect details to find patterns.",
//       "Explore classic detective storytelling.",
//     ],
//   },
//   {
//     id: "rich-dad-poor-dad",
//     title: "Rich Dad Poor Dad",
//     author: "Robert T. Kiyosaki",
//     category: "Finance",
//     cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
//     description:
//       "An introduction to financial literacy, assets, liabilities, and money management.",
//     detail:
//       "This personal-finance book contrasts different attitudes toward money and introduces ideas around financial education, assets, liabilities, and financial independence.",
//     format: "PDF",
//     pages: 336,
//     featured: false,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Understand assets and liabilities.",
//       "Improve your financial literacy.",
//       "Think critically about spending and saving.",
//       "Build a long-term financial mindset.",
//     ],
//   },
//   {
//     id: "pride-and-prejudice",
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     category: "Fiction",
//     cover: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
//     description:
//       "A classic novel about love, family, first impressions, and social expectations.",
//     detail:
//       "Jane Austen's celebrated novel follows Elizabeth Bennet as she navigates family expectations, social pressures, and her changing understanding of Mr. Darcy.",
//     format: "EPUB",
//     pages: 432,
//     featured: false,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Question first impressions.",
//       "Explore family and social expectations.",
//       "Recognise the value of self-awareness.",
//       "Enjoy a classic of English literature.",
//     ],
//   },
// ];

// type MediaType = "audio" | "video" | null;

// export default function BookDetailsPage() {
//   const params = useParams<{ id: string }>();
//   const id = Array.isArray(params.id) ? params.id[0] : params.id;
//   const book = books.find((item) => item.id === id);

//   const [saved, setSaved] = useState(false);
//   const [activeMedia, setActiveMedia] = useState<MediaType>(null);
//   const [copied, setCopied] = useState(false);

//   useEffect(() => {
//     if (!book) return;

//     try {
//       const stored = JSON.parse(
//         localStorage.getItem("booknest-saved-books") || "[]"
//       );

//       setSaved(Array.isArray(stored) && stored.includes(book.id));
//     } catch {
//       setSaved(false);
//     }
//   }, [book]);

//   function toggleSaved() {
//     if (!book) return;

//     try {
//       const stored = JSON.parse(
//         localStorage.getItem("booknest-saved-books") || "[]"
//       );

//       const current: string[] = Array.isArray(stored) ? stored : [];

//       const next = current.includes(book.id)
//         ? current.filter((item) => item !== book.id)
//         : [...current, book.id];

//       localStorage.setItem("booknest-saved-books", JSON.stringify(next));
//       setSaved(next.includes(book.id));
//     } catch {
//       alert("Unable to save this book in your browser.");
//     }
//   }

//   async function shareBook() {
//     if (!book) return;

//     try {
//       if (navigator.share) {
//         await navigator.share({
//           title: book.title,
//           text: `Discover ${book.title} by ${book.author} on BookNest.`,
//           url: window.location.href,
//         });
//       } else {
//         await navigator.clipboard.writeText(window.location.href);
//         setCopied(true);
//         window.setTimeout(() => setCopied(false), 2000);
//       }
//     } catch (error) {
//       if (error instanceof Error && error.name === "AbortError") return;

//       try {
//         await navigator.clipboard.writeText(window.location.href);
//         setCopied(true);
//         window.setTimeout(() => setCopied(false), 2000);
//       } catch {
//         alert("Could not share the link. Please copy it from your browser.");
//       }
//     }
//   }

//   if (!book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#F8F7F2] px-5 text-[#203B30]">
//         <div className="max-w-md text-center">
//           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EEE5]">
//             <BookOpen size={30} />
//           </div>

//           <h1 className="mt-5 text-2xl font-semibold">
//             We couldn&apos;t find that book
//           </h1>

//           <p className="mt-2 text-sm leading-6 text-[#737B70]">
//             This book may have moved, or the link may be incorrect.
//           </p>

//           <Link
//             href="/"
//             className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#244B3A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#183629]"
//           >
//             <ArrowLeft size={16} />
//             Return to library
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   const relatedBooks = books
//     .filter((item) => item.id !== book.id && item.category === book.category)
//     .slice(0, 4);

//   return (
//     <main className="min-h-screen overflow-x-hidden bg-[#F8F7F2] text-[#203B30]">
//       {/* Navigation */}
//       <header className="sticky top-0 z-40 border-b border-[#E7E8DF] bg-[#F8F7F2]/90 backdrop-blur-xl">
//         <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-8">
//           <Link href="/" className="flex items-center gap-3">
//             <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#244B3A] text-white">
//               <BookOpen size={21} />
//             </span>

//             <span className="text-[21px] font-bold tracking-[-0.06em]">
//               Book<span className="text-[#739078]">Nest</span>
//             </span>
//           </Link>

//           <nav className="hidden items-center gap-7 text-sm font-medium text-[#737B70] md:flex">
//             <Link href="/#library" className="hover:text-[#244B3A]">
//               Explore books
//             </Link>
//             <Link href="/#featured" className="hover:text-[#244B3A]">
//               Featured
//             </Link>
//           </nav>

//           <Link
//             href="/#library"
//             className="inline-flex items-center gap-2 rounded-full border border-[#DDE2D8] bg-white/70 px-4 py-2.5 text-sm font-semibold hover:bg-white"
//           >
//             <ArrowLeft size={15} />
//             <span className="hidden sm:inline">Back to library</span>
//             <span className="sm:hidden">Back</span>
//           </Link>
//         </div>
//       </header>

//       {/* Breadcrumb */}
//       <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-8">
//         <nav className="flex flex-wrap items-center gap-2 text-xs text-[#899084] sm:text-sm">
//           <Link href="/" className="hover:text-[#244B3A]">
//             Home
//           </Link>
//           <ChevronRight size={14} />
//           <Link href="/#library" className="hover:text-[#244B3A]">
//             Library
//           </Link>
//           <ChevronRight size={14} />
//           <span className="font-medium text-[#42654B]">{book.title}</span>
//         </nav>
//       </div>

//       {/* Main book section */}
//       <section className="relative mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-12">
//         <div className="pointer-events-none absolute right-0 top-0 -z-0 h-80 w-80 rounded-full bg-[#E7EDE2]/70 blur-3xl" />

//         <div className="relative grid items-center gap-10 md:grid-cols-[0.78fr_1.22fr] md:gap-14 lg:gap-20">
//           {/* Cover */}
//           <div className="mx-auto w-full max-w-[330px]">
//             <div className="rounded-[26px] border border-white bg-white p-3 shadow-[0_28px_70px_rgba(32,59,48,0.15)] sm:p-4">
//               <div className="overflow-hidden rounded-[17px] bg-[#E8E8DE]">
//                 <img
//                   src={book.cover}
//                   alt={`Cover of ${book.title}`}
//                   className="aspect-[3/4] w-full object-cover"
//                 />
//               </div>

//               <div className="flex items-center justify-between gap-3 px-1 pb-1 pt-4">
//                 <div>
//                   <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A9586]">
//                     BOOKNEST COLLECTION
//                   </p>
//                   <p className="mt-1 text-sm font-semibold text-[#244B3A]">
//                     A good read starts here.
//                   </p>
//                 </div>

//                 <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFF3EC] text-[#42654B]">
//                   <Sparkles size={19} />
//                 </span>
//               </div>
//             </div>

//             <p className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-[#7D8879]">
//               <Leaf size={14} className="text-[#66876B]" />
//               Curated for curious minds
//             </p>
//           </div>
// {/* ======== */}
//           <ReadingStatusSelector
//   bookId={book.id}
//   totalPages={book.pages}
// />

//           {/* Book details */}
//           <div className="min-w-0">
//             <div className="flex flex-wrap items-center gap-2">
//               <span className="rounded-full border border-[#D6E1D2] bg-[#EAF0E8] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#42654B]">
//                 {book.category}
//               </span>

//               {book.featured && (
//                 <span className="flex items-center gap-1.5 rounded-full border border-[#E8DDC4] bg-[#F6F0E2] px-3 py-1.5 text-[11px] font-semibold text-[#887345]">
//                   <Sparkles size={12} />
//                   Featured read
//                 </span>
//               )}
//             </div>

//             <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
//               {book.title}
//             </h1>

//             <p className="mt-4 text-base text-[#777F73] sm:text-lg">
//               Written by{" "}
//               <span className="font-semibold text-[#355A43]">
//                 {book.author}
//               </span>
//             </p>

//             <p className="mt-6 max-w-2xl text-[15px] leading-7 text-[#667165] sm:text-base sm:leading-8">
//               {book.description}
//             </p>

//             {/* Metadata */}
//             <div className="mt-7 grid max-w-xl grid-cols-3 gap-3">
//               <InfoCard
//                 icon={<FileText size={17} />}
//                 label="Format"
//                 value={book.format}
//               />
//               <InfoCard
//                 icon={<Library size={17} />}
//                 label="Length"
//                 value={`${book.pages} pages`}
//               />
//               <InfoCard
//                 icon={<Clock3 size={17} />}
//                 label="Reading"
//                 value="Self-paced"
//               />
//             </div>

//             {/* Primary actions */}
//             <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
//               <Link
//                 href={`/read/${book.id}`}
//                 className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#244B3A] px-7 text-sm font-bold text-white shadow-lg shadow-[#244B3A]/15 transition hover:-translate-y-0.5 hover:bg-[#183629]"
//               >
//                 <BookOpen size={18} />
//                 Start Reading
//                 <ArrowRight size={16} />
//               </Link>

//               {book.downloadUrl && (
//                 <a
//                   href={book.downloadUrl}
//                   download
//                   className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#D9E0D5] bg-white px-6 text-sm font-bold text-[#244B3A] transition hover:bg-[#EFF3EC]"
//                 >
//                   <Download size={17} />
//                   Download
//                 </a>
//               )}

//               <button
//                 type="button"
//                 onClick={toggleSaved}
//                 className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#D9E0D5] bg-white px-6 text-sm font-bold text-[#244B3A] transition hover:bg-[#EFF3EC]"
//               >
//                 {saved ? (
//                   <BookmarkCheck size={17} />
//                 ) : (
//                   <Bookmark size={17} />
//                 )}
//                 {saved ? "Saved to Library" : "Save Book"}
//               </button>

//               <button
//                 type="button"
//                 onClick={shareBook}
//                 className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#D9E0D5] bg-white/70 px-6 text-sm font-bold text-[#244B3A] transition hover:bg-white"
//               >
//                 {copied ? <Check size={17} /> : <Share2 size={17} />}
//                 {copied ? "Link Copied" : "Share"}
//               </button>
//             </div>

//             <p className="mt-3 text-xs leading-5 text-[#92998D]">
//               Read online, save this title, or explore additional learning
//               formats below.
//             </p>

//             {/* Audio and video cards */}
//             <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
//               <button
//                 type="button"
//                 onClick={() =>
//                   setActiveMedia(activeMedia === "audio" ? null : "audio")
//                 }
//                 aria-expanded={activeMedia === "audio"}
//                 className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lg ${
//                   activeMedia === "audio"
//                     ? "border-[#9BB49A] bg-[#EFF4EC]"
//                     : "border-[#DDE3D8] bg-white hover:border-[#A8BDA7]"
//                 }`}
//               >
//                 <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E8] text-[#355A43]">
//                   <Headphones size={22} />
//                 </span>

//                 <span className="min-w-0 flex-1">
//                   <span className="block font-semibold text-[#244B3A]">
//                     Listen to Book
//                   </span>
//                   <span className="mt-1 block text-xs text-[#82897D]">
//                     Audiobook and narration
//                   </span>
//                 </span>

//                 <ArrowRight
//                   size={17}
//                   className="text-[#66876B] transition group-hover:translate-x-1"
//                 />
//               </button>

//               <button
//                 type="button"
//                 onClick={() =>
//                   setActiveMedia(activeMedia === "video" ? null : "video")
//                 }
//                 aria-expanded={activeMedia === "video"}
//                 className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lg ${
//                   activeMedia === "video"
//                     ? "border-[#9BB49A] bg-[#EFF4EC]"
//                     : "border-[#DDE3D8] bg-white hover:border-[#A8BDA7]"
//                 }`}
//               >
//                 <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E8] text-[#355A43]">
//                   <Video size={22} />
//                 </span>

//                 <span className="min-w-0 flex-1">
//                   <span className="block font-semibold text-[#244B3A]">
//                     Watch &amp; Learn
//                   </span>
//                   <span className="mt-1 block text-xs text-[#82897D]">
//                     Videos and book explainers
//                   </span>
//                 </span>

//                 <ArrowRight
//                   size={17}
//                   className="text-[#66876B] transition group-hover:translate-x-1"
//                 />
//               </button>
//             </div>

//             {/* Expandable media player */}
//             {activeMedia && (
//               <div className="mt-4 rounded-2xl border border-[#DDE3D8] bg-white p-5 sm:p-6">
//                 <div className="flex items-center justify-between gap-3">
//                   <div className="flex items-center gap-3">
//                     <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF0E8] text-[#355A43]">
//                       {activeMedia === "audio" ? (
//                         <Headphones size={20} />
//                       ) : (
//                         <Play size={20} />
//                       )}
//                     </span>

//                     <div>
//                       <h3 className="font-semibold text-[#244B3A]">
//                         {activeMedia === "audio"
//                           ? "Listen to this book"
//                           : "Watch and learn"}
//                       </h3>
//                       <p className="mt-1 text-xs text-[#82897D]">
//                         {book.title}
//                       </p>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => setActiveMedia(null)}
//                     aria-label="Close media player"
//                     className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDE3D8] text-[#244B3A] hover:bg-[#F3F5EF]"
//                   >
//                     <X size={17} />
//                   </button>
//                 </div>

//                 <div className="mt-5">
//                   {activeMedia === "audio" && book.audioUrl ? (
//                     <audio
//                       key={book.audioUrl}
//                       controls
//                       preload="metadata"
//                       className="w-full"
//                       src={book.audioUrl}
//                     >
//                       Your browser does not support audio playback.
//                     </audio>
//                   ) : activeMedia === "video" && book.videoUrl ? (
//                     <video
//                       key={book.videoUrl}
//                       controls
//                       preload="metadata"
//                       playsInline
//                       className="aspect-video w-full rounded-xl bg-black"
//                       src={book.videoUrl}
//                     >
//                       Your browser does not support video playback.
//                     </video>
//                   ) : (
//                     <div className="rounded-xl bg-[#F3F5EF] px-5 py-8 text-center">
//                       <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E3EBDD] text-[#42654B]">
//                         {activeMedia === "audio" ? (
//                           <Headphones size={22} />
//                         ) : (
//                           <Video size={22} />
//                         )}
//                       </div>

//                       <p className="mt-3 font-semibold text-[#244B3A]">
//                         {activeMedia === "audio"
//                           ? "Audiobook coming soon"
//                           : "Videos coming soon"}
//                       </p>

//                       <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#82897D]">
//                         {activeMedia === "audio"
//                           ? "Audio content is not available for this title yet."
//                           : "Video content is not available for this title yet."}{" "}
//                         You can still read the book online.
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* About and key takeaways */}
//       <section className="border-y border-[#E5E7DE] bg-white/60">
//         <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
//           <div>
//             <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#739078]">
//               About this book
//             </p>

//             <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em]">
//               A little more about this read.
//             </h2>

//             <p className="mt-5 text-sm leading-7 text-[#69756A] sm:text-base sm:leading-8">
//               {book.detail}
//             </p>

//             <div className="mt-7 rounded-2xl border border-[#E5E7DE] bg-[#F8F7F2] p-5 sm:p-6">
//               <div className="flex items-start gap-3">
//                 <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EEE3] text-[#42654B]">
//                   <BookOpen size={19} />
//                 </span>

//                 <div>
//                   <h3 className="font-semibold">Read at your own pace</h3>
//                   <p className="mt-1 text-sm leading-6 text-[#778074]">
//                     Take your time, explore new ideas, and return whenever
//                     you&apos;re ready to continue.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="rounded-[26px] border border-[#E5E7DE] bg-[#F8F7F2] p-6 sm:p-8">
//             <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#739078]">
//               Key takeaways
//             </p>

//             <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
//               What you&apos;ll explore
//             </h2>

//             <div className="mt-6 space-y-4">
//               {book.takeaways.map((takeaway, index) => (
//                 <div key={takeaway} className="flex items-start gap-3">
//                   <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E4ECE0] text-xs font-bold text-[#42654B]">
//                     {String(index + 1).padStart(2, "0")}
//                   </span>

//                   <p className="pt-1 text-sm leading-6 text-[#59695A]">
//                     {takeaway}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* BookNest promotional section
//       <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-8 sm:pt-16">
//         <div className="relative overflow-hidden rounded-[28px] bg-[#244B3A] p-7 text-white sm:p-10 lg:p-12">
//           <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[45px] border-white/[0.05]" />

//           <div className="relative max-w-2xl">
//             <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4D6C0]">
//               The BookNest approach
//             </p>

//             <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
//               Find a book. Find a new perspective.
//             </h2>

//             <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
//               Explore ideas, stories, and practical knowledge in one calm
//               space made for readers.
//             </p>

//             <Link
//               href="/#library"
//               className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F8F7F2] px-6 text-sm font-bold text-[#244B3A] transition hover:bg-white"
//             >
//               Explore the library
//               <ArrowRight size={16} />
//             </Link>
//           </div>
//         </div>
//       </section> */}

//       {/* Related books — no View All link
//       {relatedBooks.length > 0 && (
//         <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
//           <div className="mb-7">
//             <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#739078]">
//               Continue exploring
//             </p>

//             <h2 className="mt-2 text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">
//               More in {book.category}
//             </h2>

//             <p className="mt-2 text-sm text-[#82897D]">
//               Discover more titles from the same category.
//             </p>
//           </div>

//           <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
//             {relatedBooks.map((related) => (
//               <Link
//                 key={related.id}
//                 href={`/books/${related.id}`}
//                 className="group min-w-0 rounded-[20px] border border-[#E5E7DE] bg-white/70 p-3 transition duration-300 hover:-translate-y-1 hover:border-[#C9D6C5] hover:bg-white hover:shadow-xl hover:shadow-[#203B30]/[0.06] sm:p-4"
//               >
//                 <div className="overflow-hidden rounded-[13px] bg-[#E8E8DE]">
//                   <img
//                     src={related.cover}
//                     alt={`Cover of ${related.title}`}
//                     loading="lazy"
//                     className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
//                   />
//                 </div>

//                 <h3 className="mt-3 line-clamp-2 text-sm font-bold leading-5 text-[#2C4936] group-hover:text-[#66876B] sm:text-base">
//                   {related.title}
//                 </h3>

//                 <p className="mt-1 truncate text-xs text-[#82897D] sm:text-sm">
//                   {related.author}
//                 </p>

//                 <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#66876B]">
//                   View details
//                   <ArrowRight size={12} />
//                 </span>
//               </Link>
//             ))}
//           </div>
//         </section>
//       )} */}

//       <footer className="border-t border-[#E5E7DE] px-4 py-7 text-center text-xs text-[#92998D] sm:text-sm">
//         © 2026 BookNest · A little space for your next big idea.
//       </footer>
//     </main>
//   );
// }

// function InfoCard({
//   icon,
//   label,
//   value,
// }: {
//   icon: ReactNode;
//   label: string;
//   value: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-[#E5E7DE] bg-white/75 p-3.5 sm:p-4">
//       <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF3EC] text-[#42654B]">
//         {icon}
//       </span>

//       <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#92998D]">
//         {label}
//       </p>

//       <p className="mt-1 text-sm font-bold text-[#2E4C38] sm:text-base">
//         {value}
//       </p>
//     </div>
//   );
// }


// 

// "use client";

// import Link from "next/link";
// import { useParams } from "next/navigation";
// import { useEffect, useState } from "react";
// import ReadingStatusSelector from "@/components/books/ReadingStatusSelector";
// import { useReadingProgress } from "@/hooks/useReadingProgress";
// import type { ReactNode } from "react";
// import {
//   ArrowLeft,
//   ArrowRight,
//   BookOpen,
//   Bookmark,
//   BookmarkCheck,
//   Check,
//   ChevronRight,
//   Clock3,
//   Download,
//   FileText,
//   Headphones,
//   Library,
//   Leaf,
//   Play,
//   Share2,
//   Sparkles,
//   Video,
//   X,
// } from "lucide-react";

// type Book = {
//   id: string;
//   title: string;
//   author: string;
//   category: string;
//   cover: string;
//   description: string;
//   detail: string;
//   format: string;
//   pages: number;
//   featured: boolean;
//   downloadUrl: string;
//   audioUrl: string;
//   videoUrl: string;
//   takeaways: string[];
// };
// const books: Book[] = [
//   {
//     id: "atomic-habits",
//     title: "Atomic Habits",
//     author: "James Clear",
//     category: "Self-Help",
//     cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
//     description:
//       "A practical guide to building better habits and making small improvements over time.",
//     detail:
//       "Tiny changes, repeated consistently, can lead to remarkable results. Learn how habits work and how to design your environment and routines to make positive behaviours easier to maintain.",
//     format: "PDF",
//     pages: 320,
//     featured: true,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Build small habits that compound over time.",
//       "Design your environment for better decisions.",
//       "Create routines that are easier to maintain.",
//       "Focus on systems rather than goals alone.",
//     ],
//   },
//   {
//     id: "the-alchemist",
//     title: "The Alchemist",
//     author: "Paulo Coelho",
//     category: "Fiction",
//     cover: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
//     description:
//       "A young shepherd travels in search of treasure and discovers the importance of following his dreams.",
//     detail:
//       "Santiago's search for treasure becomes a journey about purpose, courage, listening to your heart, and recognising opportunities along the way.",
//     format: "EPUB",
//     pages: 208,
//     featured: true,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Follow your curiosity and personal ambitions.",
//       "Recognise opportunities along your journey.",
//       "Learn from setbacks and new experiences.",
//       "Discover meaning in the journey itself.",
//     ],
//   },
//    {
//     id: "deep-work",
//     title: "Deep Work",
//     author: "Cal Newport",
//     category: "Productivity",
//     cover: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
//     description:
//       "Discover how focused, distraction-free work can help you achieve better results.",
//     detail:
//       "Cal Newport explores the value of sustained concentration and practical ways to protect your attention in a world full of interruptions.",
//     format: "PDF",
//     pages: 304,
//     featured: true,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Protect time for focused work.",
//       "Reduce unnecessary digital distractions.",
//       "Build routines that support concentration.",
//       "Measure progress through meaningful output.",
//     ],
//   },
//   {
//     id: "psychology-of-money",
//     title: "The Psychology of Money",
//     author: "Morgan Housel",
//     category: "Finance",
//     cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
//     description:
//       "Timeless lessons about wealth, risk, behaviour, and financial decision-making.",
//     detail:
//       "Through short stories and observations, Morgan Housel explores how personal history, emotion, luck, and behaviour shape our relationship with money.",
//     format: "PDF",
//     pages: 256,
//     featured: false,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Understand the role of behaviour in finance.",
//       "Think carefully about risk and uncertainty.",
//       "Give long-term decisions enough time.",
//       "Define what financial independence means to you.",
//     ],
//   },
//   {
//     id: "think-and-grow-rich",
//     title: "Think and Grow Rich",
//     author: "Napoleon Hill",
//     category: "Self-Help",
//     cover: "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
//     description:
//       "A classic guide to ambition, persistence, planning, and personal achievement.",
//     detail:
//       "A classic personal-development title centred on goal setting, persistence, planning, and the mindset behind long-term achievement.",
//     format: "EPUB",
//     pages: 320,
//     featured: false,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Set clear and meaningful goals.",
//       "Develop persistence through challenges.",
//       "Turn ideas into actionable plans.",
//       "Review your progress consistently.",
//     ],
//   },
//   {
//     id: "sherlock-holmes",
//     title: "The Adventures of Sherlock Holmes",
//     author: "Arthur Conan Doyle",
//     category: "Mystery",
//     cover: "https://covers.openlibrary.org/b/isbn/9780140439074-L.jpg",
//     description:
//       "A collection of detective stories featuring Sherlock Holmes and his powers of observation.",
//     detail:
//       "Follow Sherlock Holmes and Dr. Watson through cases that reward careful observation, logic, and attention to the smallest details.",
//     format: "PDF",
//     pages: 307,
//     featured: false,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Look closely at the evidence.",
//       "Question assumptions and first impressions.",
//       "Connect details to find patterns.",
//       "Explore classic detective storytelling.",
//     ],
//   },
//    {
//     id: "rich-dad-poor-dad",
//     title: "Rich Dad Poor Dad",
//     author: "Robert T. Kiyosaki",
//     category: "Finance",
//     cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
//     description:
//       "An introduction to financial literacy, assets, liabilities, and money management.",
//     detail:
//       "This personal-finance book contrasts different attitudes toward money and introduces ideas around financial education, assets, liabilities, and financial independence.",
//     format: "PDF",
//     pages: 336,
//     featured: false,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Understand assets and liabilities.",
//       "Improve your financial literacy.",
//       "Think critically about spending and saving.",
//       "Build a long-term financial mindset.",
//     ],
//   },
//   {
//     id: "pride-and-prejudice",
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     category: "Fiction",
//     cover: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
//     description:
//       "A classic novel about love, family, first impressions, and social expectations.",
//     detail:
//       "Jane Austen's celebrated novel follows Elizabeth Bennet as she navigates family expectations, social pressures, and her changing understanding of Mr. Darcy.",
//     format: "EPUB",
//     pages: 432,
//     featured: false,
//     downloadUrl: "",
//     audioUrl: "",
//     videoUrl: "",
//     takeaways: [
//       "Question first impressions.",
//       "Explore family and social expectations.",
//       "Recognise the value of self-awareness.",
//       "Enjoy a classic of English literature.",
//     ],
//   },
// ];
// type MediaType = "audio" | "video" | null;

// export default function BookDetailsPage() {
//   const params = useParams<{ id: string }>();
//   const id = Array.isArray(params.id) ? params.id[0] : params.id;
//   const book = books.find((item) => item.id === id);
//   const { getBookRecord, updateStatus, isLoaded } = useReadingProgress();
//   const readingRecord = book ? getBookRecord(book.id) : undefined;

//   const [saved, setSaved] = useState(false);
//   const [activeMedia, setActiveMedia] = useState<MediaType>(null);
//   const [copied, setCopied] = useState(false);

//   useEffect(() => {
//     if (!book) return;

//     try {
//       const stored = JSON.parse(
//         localStorage.getItem("booknest-saved-books") || "[]"
//       );

//       setSaved(Array.isArray(stored) && stored.includes(book.id));
//     } catch {
//       setSaved(false);
//     }
//   }, [book]);

//   function toggleSaved() {
//     if (!book) return;

//     try {
//       const stored = JSON.parse(
//         localStorage.getItem("booknest-saved-books") || "[]"
//       );

//       const current: string[] = Array.isArray(stored) ? stored : [];

//       const next = current.includes(book.id)
//         ? current.filter((item) => item !== book.id)
//         : [...current, book.id];

//       localStorage.setItem("booknest-saved-books", JSON.stringify(next));
//       setSaved(next.includes(book.id));
//     } catch {
//       alert("Unable to save this book in your browser.");
//     }
//   }

//   async function shareBook() {
//     if (!book) return;

//     try {
//       if (navigator.share) {
//         await navigator.share({
//           title: book.title,
//           text: `Discover ${book.title} by ${book.author} on BookNest.`,
//           url: window.location.href,
//         });
//       } else {
//         await navigator.clipboard.writeText(window.location.href);
//         setCopied(true);
//         window.setTimeout(() => setCopied(false), 2000);
//       }
//     } catch (error) {
//       if (error instanceof Error && error.name === "AbortError") return;

//       try {
//         await navigator.clipboard.writeText(window.location.href);
//         setCopied(true);
//         window.setTimeout(() => setCopied(false), 2000);
//       } catch {
//         alert("Could not share the link. Please copy it from your browser.");
//       }
//     }
//   }
//    if (!book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#F8F7F2] px-5 text-[#203B30]">
//         <div className="max-w-md text-center">
//           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EEE5]">
//             <BookOpen size={30} />
//           </div>

//           <h1 className="mt-5 text-2xl font-semibold">
//             We couldn&apos;t find that book
//           </h1>

//           <p className="mt-2 text-sm leading-6 text-[#737B70]">
//             This book may have moved, or the link may be incorrect.
//           </p>

//           <Link
//             href="/"
//             className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#244B3A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#183629]"
//           >
//             <ArrowLeft size={16} />
//             Return to library
//           </Link>
//         </div>
//       </main>
//     );
//   }

//   const relatedBooks = books
//     .filter((item) => item.id !== book.id && item.category === book.category)
//     .slice(0, 4);

//   return (
//     <main className="min-h-screen overflow-x-hidden bg-[#F8F7F2] text-[#203B30]">
//       {/* Navigation */}
//       <header className="sticky top-0 z-40 border-b border-[#E7E8DF] bg-[#F8F7F2]/90 backdrop-blur-xl">
//         <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-8">
//           <Link href="/" className="flex items-center gap-3">
//             <span className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-[#244B3A] text-white">
//               <BookOpen size={21} />
//             </span>

//             <span className="text-[21px] font-bold tracking-[-0.06em]">
//               Book<span className="text-[#739078]">Nest</span>
//             </span>
//           </Link>

//           <nav className="hidden items-center gap-7 text-sm font-medium text-[#737B70] md:flex">
//             <Link href="/#library" className="hover:text-[#244B3A]">
//               Explore books
//             </Link>
//             <Link href="/#featured" className="hover:text-[#244B3A]">
//               Featured
//             </Link>
//           </nav>

//           <Link
//             href="/#library"
//             className="inline-flex items-center gap-2 rounded-full border border-[#DDE2D8] bg-white/70 px-4 py-2.5 text-sm font-semibold hover:bg-white"
//           >
//             <ArrowLeft size={15} />
//             <span className="hidden sm:inline">Back to library</span>
//             <span className="sm:hidden">Back</span>
//           </Link>
//         </div>
//       </header>
//        {/* Breadcrumb */}
//       <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-8">
//         <nav className="flex flex-wrap items-center gap-2 text-xs text-[#899084] sm:text-sm">
//           <Link href="/" className="hover:text-[#244B3A]">
//             Home
//           </Link>
//           <ChevronRight size={14} />
//           <Link href="/#library" className="hover:text-[#244B3A]">
//             Library
//           </Link>
//           <ChevronRight size={14} />
//           <span className="font-medium text-[#42654B]">{book.title}</span>
//         </nav>
//       </div>

//       {/* Main book section */}
//       <section className="relative mx-auto max-w-7xl px-4 pb-14 pt-8 sm:px-8 sm:pb-20 sm:pt-12">
//         <div className="pointer-events-none absolute right-0 top-0 -z-0 h-80 w-80 rounded-full bg-[#E7EDE2]/70 blur-3xl" />

//         <div className="relative grid items-center gap-10 md:grid-cols-[0.78fr_1.22fr] md:gap-14 lg:gap-20">
//           {/* Cover */}
//           <div className="mx-auto w-full max-w-[330px]">
//             <div className="rounded-[26px] border border-white bg-white p-3 shadow-[0_28px_70px_rgba(32,59,48,0.15)] sm:p-4">
//               <div className="overflow-hidden rounded-[17px] bg-[#E8E8DE]">
//                 <img
//                   src={book.cover}
//                   alt={`Cover of ${book.title}`}
//                   className="aspect-[3/4] w-full object-cover"
//                 />
//               </div>

//               <div className="flex items-center justify-between gap-3 px-1 pb-1 pt-4">
//                 <div>
//                   <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A9586]">
//                     BOOKNEST COLLECTION
//                   </p>
//                   <p className="mt-1 text-sm font-semibold text-[#244B3A]">
//                     A good read starts here.
//                   </p>
//                 </div>

//                 <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EFF3EC] text-[#42654B]">
//                   <Sparkles size={19} />
//                 </span>
//               </div>
//             </div>

//             <p className="mt-5 flex items-center justify-center gap-2 text-xs font-medium text-[#7D8879]">
//               <Leaf size={14} className="text-[#66876B]" />
//               Curated for curious minds
//             </p>
//           </div>
//           {/* Book details */}
//           <div className="min-w-0">
//             <div className="flex flex-wrap items-center gap-2">
//               <span className="rounded-full border border-[#D6E1D2] bg-[#EAF0E8] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#42654B]">
//                 {book.category}
//               </span>

//               {book.featured && (
//                 <span className="flex items-center gap-1.5 rounded-full border border-[#E8DDC4] bg-[#F6F0E2] px-3 py-1.5 text-[11px] font-semibold text-[#887345]">
//                   <Sparkles size={12} />
//                   Featured read
//                 </span>
//               )}
//             </div>

//             <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
//               {book.title}
//             </h1>

//             <p className="mt-4 text-base text-[#777F73] sm:text-lg">
//               Written by{" "}
//               <span className="font-semibold text-[#355A43]">
//                 {book.author}
//               </span>
//             </p>

//             <p className="mt-6 max-w-2xl text-[15px] leading-7 text-[#667165] sm:text-base sm:leading-8">
//               {book.description}
//             </p>
//               {/* Reading status */}
//             <div className="mt-6">
//               <ReadingStatusSelector
//                 bookId={book.id}
//                 totalPages={book.pages}
//               />
//             </div>

//             {/* Metadata */}
//             <div className="mt-7 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-3">
//               <InfoCard
//                 icon={<FileText size={17} />}
//                 label="Format"
//                 value={book.format}
//               />
//               <InfoCard
//                 icon={<Library size={17} />}
//                 label="Length"
//                 value={`${book.pages} pages`}
//               />
//               <InfoCard
//                 icon={<Clock3 size={17} />}
//                 label="Reading"
//                 value="Self-paced"
//               />
//             </div>

//             {/* Reading progress */}
//             {isLoaded && readingRecord && (
//               <div className="mt-6 max-w-xl rounded-2xl border border-[#E3E9DF] bg-white/80 p-4 sm:p-5">
//                 <div className="flex items-center justify-between gap-3">
//                   <div>
//                     <p className="text-sm font-semibold text-[#244B3A]">Your reading progress</p>
//                     <p className="mt-1 text-xs text-[#82897D]">
//                       {readingRecord.status === "finished"
//                         ? "You've completed this book"
//                         : readingRecord.status === "reading"
//                           ? `Page ${readingRecord.currentPage} of ${book.pages}`
//                           : "Saved in your reading list"}
//                     </p>
//                   </div>
//                   <span className="text-sm font-bold tabular-nums text-[#42654B]">
//                     {readingRecord.progress}%
//                   </span>
//                 </div>
//                 <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#E9EDE6]">
//                   <div
//                     className="h-full rounded-full bg-[#66876B] transition-all"
//                     style={{ width: `${Math.min(100, Math.max(0, readingRecord.progress))}%` }}
//                   />
//                 </div>
//               </div>
//             )}
//             {/* Primary actions */}
//             <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
//               <Link
//                 href={`/read/${book.id}`}
//                 onClick={() => {
//                   if (isLoaded) {
//                     updateStatus(
//                       book.id,
//                       "reading",
//                       book.pages,
//                       readingRecord?.currentPage || 0
//                     );
//                   }
//                 }}
//                 className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full bg-[#244B3A] px-7 text-sm font-bold text-white shadow-lg shadow-[#244B3A]/15 transition hover:-translate-y-0.5 hover:bg-[#183629]"
//               >
//                 <BookOpen size={18} />
//                 {!isLoaded
//                   ? "Loading..."
//                   : readingRecord?.status === "finished"
//                     ? "Read Again"
//                     : readingRecord?.status === "reading"
//                       ? "Continue Reading"
//                       : "Start Reading"}
//                 <ArrowRight size={16} />
//               </Link>

//               {book.downloadUrl && (
//                 <a
//                   href={book.downloadUrl}
//                   download
//                   className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#D9E0D5] bg-white px-6 text-sm font-bold text-[#244B3A] transition hover:bg-[#EFF3EC]"
//                 >
//                   <Download size={17} />
//                   Download
//                 </a>
//               )}

//               <button
//                 type="button"
//                 onClick={toggleSaved}
//                 className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#D9E0D5] bg-white px-6 text-sm font-bold text-[#244B3A] transition hover:bg-[#EFF3EC]"
//               >
//                 {saved ? (
//                   <BookmarkCheck size={17} />
//                 ) : (
//                   <Bookmark size={17} />
//                 )}
//                 {saved ? "Saved to Library" : "Save Book"}
//               </button>

//               <button
//                 type="button"
//                 onClick={shareBook}
//                 className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-full border border-[#D9E0D5] bg-white/70 px-6 text-sm font-bold text-[#244B3A] transition hover:bg-white"
//               >
//                 {copied ? <Check size={17} /> : <Share2 size={17} />}
//                 {copied ? "Link Copied" : "Share"}
//               </button>
//             </div>

//             <p className="mt-3 text-xs leading-5 text-[#92998D]">
//               Read online, save this title, or explore additional learning
//               formats below.
//             </p>
//              {/* Audio and video cards */}
//             <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
//               <button
//                 type="button"
//                 onClick={() =>
//                   setActiveMedia(activeMedia === "audio" ? null : "audio")
//                 }
//                 aria-expanded={activeMedia === "audio"}
//                 className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lg ${
//                   activeMedia === "audio"
//                     ? "border-[#9BB49A] bg-[#EFF4EC]"
//                     : "border-[#DDE3D8] bg-white hover:border-[#A8BDA7]"
//                 }`}
//               >
//                 <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E8] text-[#355A43]">
//                   <Headphones size={22} />
//                 </span>

//                 <span className="min-w-0 flex-1">
//                   <span className="block font-semibold text-[#244B3A]">
//                     Listen to Book
//                   </span>
//                   <span className="mt-1 block text-xs text-[#82897D]">
//                     Audiobook and narration
//                   </span>
//                 </span>

//                 <ArrowRight
//                   size={17}
//                   className="text-[#66876B] transition group-hover:translate-x-1"
//                 />
//               </button>

//               <button
//                 type="button"
//                 onClick={() =>
//                   setActiveMedia(activeMedia === "video" ? null : "video")
//                 }
//                 aria-expanded={activeMedia === "video"}
//                 className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lg ${
//                   activeMedia === "video"
//                     ? "border-[#9BB49A] bg-[#EFF4EC]"
//                     : "border-[#DDE3D8] bg-white hover:border-[#A8BDA7]"
//                 }`}
//               >
//                 <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E8] text-[#355A43]">
//                   <Video size={22} />
//                 </span>

//                 <span className="min-w-0 flex-1">
//                   <span className="block font-semibold text-[#244B3A]">
//                     Watch &amp; Learn
//                   </span>
//                   <span className="mt-1 block text-xs text-[#82897D]">
//                     Videos and book explainers
//                   </span>
//                 </span>

//                 <ArrowRight
//                   size={17}
//                   className="text-[#66876B] transition group-hover:translate-x-1"
//                 />
//               </button>
//             </div>
//               {/* Expandable media player */}
//             {activeMedia && (
//               <div className="mt-4 rounded-2xl border border-[#DDE3D8] bg-white p-5 sm:p-6">
//                 <div className="flex items-center justify-between gap-3">
//                   <div className="flex items-center gap-3">
//                     <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF0E8] text-[#355A43]">
//                       {activeMedia === "audio" ? (
//                         <Headphones size={20} />
//                       ) : (
//                         <Play size={20} />
//                       )}
//                     </span>

//                     <div>
//                       <h3 className="font-semibold text-[#244B3A]">
//                         {activeMedia === "audio"
//                           ? "Listen to this book"
//                           : "Watch and learn"}
//                       </h3>
//                       <p className="mt-1 text-xs text-[#82897D]">
//                         {book.title}
//                       </p>
//                     </div>
//                   </div>

//                   <button
//                     type="button"
//                     onClick={() => setActiveMedia(null)}
//                     aria-label="Close media player"
//                     className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DDE3D8] text-[#244B3A] hover:bg-[#F3F5EF]"
//                   >
//                     <X size={17} />
//                   </button>
//                 </div>

//                 <div className="mt-5">
//                   {activeMedia === "audio" && book.audioUrl ? (
//                     <audio
//                       key={book.audioUrl}
//                       controls
//                       preload="metadata"
//                       className="w-full"
//                       src={book.audioUrl}
//                     >
//                       Your browser does not support audio playback.
//                     </audio>
//                   ) : activeMedia === "video" && book.videoUrl ? (
//                     <video
//                       key={book.videoUrl}
//                       controls
//                       preload="metadata"
//                       playsInline
//                       className="aspect-video w-full rounded-xl bg-black"
//                       src={book.videoUrl}
//                     >
//                       Your browser does not support video playback.
//                     </video>
//                   ) : (
//                     <div className="rounded-xl bg-[#F3F5EF] px-5 py-8 text-center">
//                       <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#E3EBDD] text-[#42654B]">
//                         {activeMedia === "audio" ? (
//                           <Headphones size={22} />
//                         ) : (
//                           <Video size={22} />
//                         )}
//                       </div>
//                         <p className="mt-3 font-semibold text-[#244B3A]">
//                         {activeMedia === "audio"
//                           ? "Audiobook coming soon"
//                           : "Videos coming soon"}
//                       </p>

//                       <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#82897D]">
//                         {activeMedia === "audio"
//                           ? "Audio content is not available for this title yet."
//                           : "Video content is not available for this title yet."}{" "}
//                         You can still read the book online.
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* About and key takeaways */}
//       <section className="border-y border-[#E5E7DE] bg-white/60">
//         <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
//           <div>
//             <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#739078]">
//               About this book
//             </p>

//             <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em]">
//               A little more about this read.
//             </h2>

//             <p className="mt-5 text-sm leading-7 text-[#69756A] sm:text-base sm:leading-8">
//               {book.detail}
//             </p>

//             <div className="mt-7 rounded-2xl border border-[#E5E7DE] bg-[#F8F7F2] p-5 sm:p-6">
//               <div className="flex items-start gap-3">
//                 <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E7EEE3] text-[#42654B]">
//                   <BookOpen size={19} />
//                 </span>

//                 <div>
//                   <h3 className="font-semibold">Read at your own pace</h3>
//                   <p className="mt-1 text-sm leading-6 text-[#778074]">
//                     Take your time, explore new ideas, and return whenever
//                     you&apos;re ready to continue.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="rounded-[26px] border border-[#E5E7DE] bg-[#F8F7F2] p-6 sm:p-8">
//             <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#739078]">
//               Key takeaways
//             </p>
//             <h2 className="mt-3 text-2xl font-semibold tracking-[-0.04em]">
//               What you&apos;ll explore
//             </h2>

//             <div className="mt-6 space-y-4">
//               {book.takeaways.map((takeaway, index) => (
//                 <div key={takeaway} className="flex items-start gap-3">
//                   <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E4ECE0] text-xs font-bold text-[#42654B]">
//                     {String(index + 1).padStart(2, "0")}
//                   </span>

//                   <p className="pt-1 text-sm leading-6 text-[#59695A]">
//                     {takeaway}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* BookNest promotional section
//       <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-8 sm:pt-16">
//         <div className="relative overflow-hidden rounded-[28px] bg-[#244B3A] p-7 text-white sm:p-10 lg:p-12">
//           <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border-[45px] border-white/[0.05]" />

//           <div className="relative max-w-2xl">
//             <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4D6C0]">
//               The BookNest approach
//             </p>

//             <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
//               Find a book. Find a new perspective.
//             </h2>

//             <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
//               Explore ideas, stories, and practical knowledge in one calm
//               space made for readers.
//             </p>

//             <Link
//               href="/#library"
//               className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F8F7F2] px-6 text-sm font-bold text-[#244B3A] transition hover:bg-white"
//             >
//               Explore the library
//               <ArrowRight size={16} />
//             </Link>
//           </div>
//         </div>
//       </section> */}
// {/* Related books */}
//       {relatedBooks.length > 0 && (
//         <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
//           <div className="mb-7">
//             <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#739078]">
//               Continue exploring
//             </p>

//             <h2 className="mt-2 text-2xl font-semibold tracking-[-0.045em] sm:text-3xl">
//               More in {book.category}
//             </h2>

//             <p className="mt-2 text-sm text-[#82897D]">
//               Discover more titles from the same category.
//             </p>
//           </div>

//           <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
//             {relatedBooks.map((related) => (
//               <Link
//                 key={related.id}
//                 href={`/books/${related.id}`}
//                 className="group min-w-0 rounded-[20px] border border-[#E5E7DE] bg-white/70 p-3 transition duration-300 hover:-translate-y-1 hover:border-[#C9D6C5] hover:bg-white hover:shadow-xl hover:shadow-[#203B30]/[0.06] sm:p-4"
//               >
//                 <div className="overflow-hidden rounded-[13px] bg-[#E8E8DE]">
//                   <img
//                     src={related.cover}
//                     alt={`Cover of ${related.title}`}
//                     loading="lazy"
//                     className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
//                   />
//                 </div>

//                 <h3 className="mt-3 line-clamp-2 text-sm font-bold leading-5 text-[#2C4936] group-hover:text-[#66876B] sm:text-base">
//                   {related.title}
//                 </h3>

//                 <p className="mt-1 truncate text-xs text-[#82897D] sm:text-sm">
//                   {related.author}
//                 </p>

//                 <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#66876B]">
//                   View details
//                   <ArrowRight size={12} />
//                 </span>
//               </Link>
//             ))}
//           </div>
//         </section>
//       )}
//  <footer className="border-t border-[#E5E7DE] px-4 py-7 text-center text-xs text-[#92998D] sm:text-sm">
//         © 2026 BookNest · A little space for your next big idea.
//       </footer>
//     </main>
//   );
// }

// function InfoCard({
//   icon,
//   label,
//   value,
// }: {
//   icon: ReactNode;
//   label: string;
//   value: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-[#E5E7DE] bg-white/75 p-3.5 sm:p-4">
//       <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#EFF3EC] text-[#42654B]">
//         {icon}
//       </span>

//       <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#92998D]">
//         {label}
//       </p>

//       <p className="mt-1 text-sm font-bold text-[#2E4C38] sm:text-base">
//         {value}
//       </p>
//     </div>
//   );
// }







"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeft,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Download,
  FileText,
  Headphones,
  Share2,
  Video,
  Loader2,
  BookMarked,
} from "lucide-react";

type Book = {
  _id?: string;
  bookId: string;
  title: string;
  author: string;
  category?: string;
  description?: string;
  format: "PDF" | "EPUB";
  coverStorageKey?: string;
  coverMimeType?: string;
  isPublished?: boolean;
  downloadUrl?: string;
  audioUrl?: string;
  videoUrl?: string;
};

// export default function BookDetailsPage() {
function BookDetailsContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const bookId = String(params.id);

  const [book, setBook] = useState<Book | null>(null);
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [checkingSaved, setCheckingSaved] = useState(true);
  const [saving, setSaving] = useState(false);
  const [shareMessage, setShareMessage] = useState("");
  const [saveMessage, setSaveMessage] = useState("");

  // Fetch published books
  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/books", {
          method: "GET",
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to load books.");
        }

        const data = await response.json();
        const books: Book[] = Array.isArray(data.books)
          ? data.books
          : [];

        setAllBooks(books);

        const selectedBook = books.find(
          (item) => item.bookId === bookId
        );

        if (!selectedBook) {
          setBook(null);
          setError("We couldn't find this book.");
          return;
        }

        setBook(selectedBook);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => controller.abort();
  }, [bookId]);

  // Check saved status from MongoDB
  useEffect(() => {
    let active = true;

    async function checkSavedStatus() {
      setCheckingSaved(true);

      try {
        const response = await fetch("/api/library", {
          method: "GET",
          cache: "no-store",
        });

        if (!response.ok) {
          if (active) setSaved(false);
          return;
        }

        const data = await response.json();
        const libraryBooks = Array.isArray(data.books)
          ? data.books
          : [];

        if (active) {
          setSaved(
            libraryBooks.some(
              (item: Book) => item.bookId === bookId
            )
          );
        }
      } catch (err) {
        console.error("Unable to check library:", err);
      } finally {
        if (active) setCheckingSaved(false);
      }
    }

    checkSavedStatus();

    return () => {
      active = false;
    };
  }, [bookId]);

  // Save or remove book from MongoDB Library
  const toggleSave = async () => {
    if (saving) return;

    setSaving(true);
    setSaveMessage("");

    try {
      const response = await fetch("/api/library", {
        method: saved ? "DELETE" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ bookId }),
      });

      const data = await response.json();

      if (response.status === 401) {
        router.push("/login");
        return;
      }

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Unable to update your library."
        );
      }

      setSaved(!saved);
      setSaveMessage(
        saved
          ? "Removed from your library."
          : "Book saved to your library!"
      );
    } catch (err) {
      setSaveMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  // Share book
  const handleShare = async () => {
    if (!book) return;

    const shareData = {
      title: book.title,
      text: `Read ${book.title} by ${book.author} on BookNest.`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        setShareMessage("Link copied!");
        setTimeout(() => setShareMessage(""), 2500);
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;

      setShareMessage("Unable to share this book.");
      setTimeout(() => setShareMessage(""), 2500);
    }
  };

  const relatedBooks = allBooks
    .filter(
      (item) =>
        item.bookId !== bookId &&
        item.category === book?.category
    )
    .slice(0, 4);

  const coverUrl = book?.coverStorageKey
    ? `/api/books/${encodeURIComponent(book.bookId)}/cover`
    : null;

//   if (loading) {
//     return (
//       // <main className="min-h-screen bg-[#FAF9F5] flex items-center justify-center">
//       //   <div className="flex items-center gap-3 text-[#244B3A]">
//       //     <Loader2 className="animate-spin" size={22} />
//       //     <span className="text-sm font-medium">Loading book...</span>
//       //   </div>
//       // </main>

//       <main
//   className="min-h-screen flex items-center justify-center"
//   style={{
//     background: "var(--background)",
//     color: "var(--foreground)",
//   }}
// >
//   <div className="flex items-center gap-3">
//     <Loader2 className="animate-spin" size={22} />
//     <span className="text-sm font-medium">
//       Loading book...
//     </span>
//   </div>
// </main>
//     );
//   }




if (loading) {
  return (
    <main
      className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      {/* Reader header skeleton */}
      <header className="flex h-16 shrink-0 items-center gap-3 border-b px-4"
        style={{ borderColor: "var(--border)" }}>
        <div className="h-9 w-9 animate-pulse rounded-lg bg-black/10 dark:bg-white/10" />
        <div className="flex-1 space-y-2">
          <div className="h-4 w-40 max-w-[60%] animate-pulse rounded bg-black/10 dark:bg-white/10" />
          <div className="h-3 w-24 animate-pulse rounded bg-black/10 dark:bg-white/10" />
        </div>
        <div className="h-9 w-9 animate-pulse rounded-lg bg-black/10 dark:bg-white/10" />
      </header>

      {/* Document skeleton */}
      <section className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-4">
        <div className="h-full max-h-[75vh] w-full max-w-3xl animate-pulse rounded-xl border"
          style={{
            background: "var(--surface)",
            borderColor: "var(--border)",
          }}
        />
      </section>

      {/* Bottom controls skeleton */}
      <footer className="flex h-20 shrink-0 items-center justify-center gap-6 border-t"
        style={{ borderColor: "var(--border)" }}>
        <div className="h-10 w-10 animate-pulse rounded-xl bg-black/10 dark:bg-white/10" />
        <div className="h-3 w-28 animate-pulse rounded bg-black/10 dark:bg-white/10" />
        <div className="h-10 w-10 animate-pulse rounded-xl bg-black/10 dark:bg-white/10" />
      </footer>
    </main>
  );
}



  if (error || !book) {
    return (
      // <main className="min-h-screen bg-[#FAF9F5] px-5 flex items-center justify-center">
      <main className="theme-bg flex min-h-screen items-center justify-center px-5">
        {/* <div className="text-center max-w-md">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9EDE7] text-[#244B3A]"> */}
           <div className="w-full max-w-md text-center">
    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--surface-secondary)] text-[var(--primary)]">
            <BookOpen size={30} />
          </div>

          {/* <h1 className="text-2xl font-semibold text-[#203B30]"> */}
           <h1 className="text-2xl font-semibold theme-heading">
            Book not found
          </h1>

          {/* <p className="mt-2 text-sm text-[#777C73]"> */}
            <p className="mt-2 text-sm theme-muted">
            {error || "This book may have been removed or is unavailable."}
          </p>

          <Link
            href="/"
            // className="inline-flex mt-6 items-center gap-2 rounded-xl bg-[#244B3A] px-5 py-3 text-sm font-medium text-white hover:bg-[#1B392B]"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#244B3A] px-5 py-3 text-sm font-medium text-white hover:bg-[#1B392B]"

         >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    // <main className="min-h-screen bg-[#FAF9F5] text-[#26372D]">
    //   <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-12">
    <main className="min-h-screen theme-bg theme-text">
  <div className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-12">

        <Link
          href="/"
          // className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#777C73] transition hover:text-[#244B3A]"
      className="mb-8 inline-flex items-center gap-2 text-sm font-medium theme-muted transition hover:text-[var(--primary)]"

      >
          <ArrowLeft size={17} />
          Back to Library
        </Link>

        <section className="grid grid-cols-1 gap-10 md:grid-cols-[300px_1fr] md:gap-16">

          {/* Book Cover */}
          <div className="mx-auto w-full max-w-[280px] md:mx-0">
            {/* <div className="overflow-hidden rounded-2xl bg-[#EAE9E2] shadow-[0_15px_40px_rgba(35,55,43,0.12)]"> */}
             <div className="overflow-hidden rounded-2xl theme-surface-secondary shadow-[0_15px_40px_rgba(35,55,43,0.12)]">
              {coverUrl ? (
                <img
                  src={coverUrl}
                  alt={book.title}
                  className="aspect-[3/4] w-full object-cover"
                />
              ) : (
                // <div className="flex aspect-[3/4] flex-col items-center justify-center gap-4 p-6 text-center">
                //   <BookOpen size={52} className="text-[#66876B]" />
                //   <span className="text-xl font-semibold text-[#244B3A]">
                //     {book.title}
                //   </span>
                // </div>
                <div className="flex aspect-[3/4] flex-col items-center justify-center gap-4 p-6 text-center">
  <BookOpen size={52} className="text-[var(--primary)]" />
  <span className="text-xl font-semibold theme-heading">
    {book.title}
  </span>
</div>


              )}
            </div>
          </div>

          {/* Book Information */}
          <div className="flex flex-col justify-center">

            <div className="mb-5 flex flex-wrap items-center gap-2">
              {book.category && (
                <span className="rounded-full bg-[#E9EDE7] px-3 py-1.5 text-xs font-medium text-[#365A42]">
                  {book.category}
                </span>
              )}

              <span className="rounded-full bg-[#F0E9DC] px-3 py-1.5 text-xs font-medium text-[#89683E]">
                {book.format}
              </span>
            </div>

            {/* <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#203B30] md:text-5xl"> */}
              <h1 className="text-3xl font-bold leading-tight tracking-tight theme-heading md:text-5xl">
              {book.title}
            </h1>

            {/* <p className="mt-4 text-base text-[#777C73] md:text-lg">
              By{" "}
              <span className="font-semibold text-[#405B47]">
                {book.author}
              </span>
            </p> */}
            <p className="mt-4 text-base theme-muted md:text-lg">
  By{" "}
  <span className="font-semibold text-[var(--primary)]">
    {book.author}
  </span>
</p>

            {/* <div className="mt-8 max-w-2xl">
              <h2 className="mb-3 text-lg font-semibold text-[#203B30]"> */}
              <div className="mt-8 max-w-2xl">
  <h2 className="mb-3 text-lg font-semibold theme-heading">
                About this book
              </h2>

              {/* <p className="whitespace-pre-line text-sm leading-7 text-[#777C73] md:text-base"> */}
                <p className="whitespace-pre-line text-sm leading-7 theme-muted md:text-base">
                {book.description || "No description available for this book."}
              </p>
            </div>

            {/* Actions */}
            <div className="mt-9 flex flex-wrap gap-3">

              <Link
                href={`/read/${encodeURIComponent(book.bookId)}`}
                // className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#244B3A] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1B392B]"
             className="inline-flex items-center justify-center gap-2 rounded-xl border theme-border theme-surface px-5 py-3.5 text-sm font-semibold text-[var(--primary)] transition hover:bg-[var(--surface-hover)]"

             >
                <BookOpen size={18} />
                Read Now
              </Link>

              {/* <button
                onClick={toggleSave}
                disabled={saving || checkingSaved}
                // className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D9DED5] bg-white px-5 py-3.5 text-sm font-semibold text-[#244B3A] transition hover:bg-[#F0F2EC] disabled:cursor-not-allowed disabled:opacity-60"
             className="inline-flex items-center justify-center gap-2 rounded-xl border theme-border theme-surface px-5 py-3.5 text-sm font-semibold text-[var(--primary)] transition hover:bg-[var(--surface-hover)]"

             >
                {saving || checkingSaved ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : saved ? (
                  <BookmarkCheck size={18} />
                ) : (
                  <Bookmark size={18} />
                )}

                {checkingSaved
                  ? "Checking..."
                  : saving
                  ? "Please wait..."
                  : saved
                  ? "Saved to Library"
                  : "Save to Library"}
              </button> */}

              <button
  onClick={toggleSave}
  disabled={saving || checkingSaved}
  className="inline-flex items-center justify-center gap-2 rounded-xl border theme-border theme-surface px-5 py-3.5 text-sm font-semibold text-[var(--primary)] transition hover:bg-[var(--surface-hover)] disabled:cursor-not-allowed disabled:opacity-60"
>
  {saved ? (
    <BookmarkCheck size={18} />
  ) : (
    <Bookmark size={18} />
  )}

  {saved ? "Saved to Library" : "Save to Library"}
</button>

              <button
                onClick={handleShare}
                // className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D9DED5] bg-white px-5 py-3.5 text-sm font-semibold text-[#244B3A] transition hover:bg-[#F0F2EC]"
              className="inline-flex items-center justify-center gap-2 rounded-xl border theme-border theme-surface px-5 py-3.5 text-sm font-semibold text-[var(--primary)] transition hover:bg-[var(--surface-hover)]"

              >
                <Share2 size={18} />
                Share
              </button>

              {book.downloadUrl && (
                <a
                  href={book.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  // className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#D9DED5] bg-white px-5 py-3.5 text-sm font-semibold text-[#244B3A] transition hover:bg-[#F0F2EC]"
                className="inline-flex items-center justify-center gap-2 rounded-xl border theme-border theme-surface px-5 py-3.5 text-sm font-semibold text-[var(--primary)] transition hover:bg-[var(--surface-hover)]"

                >
                  <Download size={18} />
                  Download
                </a>
              )}
            </div>

            {saveMessage && (
              <p className="mt-3 text-sm text-[#66876B]" role="status">
                {saveMessage}
              </p>
            )}

            {shareMessage && (
              <p className="mt-3 text-sm text-[#66876B]" role="status">
                {shareMessage}
              </p>
            )}

            {/* <div className="mt-9 flex items-center gap-3 border-t border-[#E7E7DF] pt-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E9EDE7] text-[#365A42]"> */}
              <div className="mt-9 flex items-center gap-3 border-t theme-border pt-6">
  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--primary)]">
                <FileText size={21} />
              </div>

              <div>
                {/* <p className="text-sm font-semibold text-[#203B30]"> */}
                 <p className="text-sm font-semibold theme-heading">
                  Digital Book
                </p>
                {/* <p className="text-xs text-[#777C73]"> */}
                  <p className="text-xs theme-muted">
                  Available in {book.format} format
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Audio / Video Preview */}
        {(book.audioUrl || book.videoUrl) && (
          <section className="mt-16 border-t border-[#E7E7DF] pt-10">
            {/* <h2 className="mb-6 text-2xl font-bold text-[#203B30]"> */}
            <h2 className="mb-6 text-2xl font-bold theme-heading">
              Explore More
            </h2>

            <div className="grid gap-5 md:grid-cols-2">
              {book.audioUrl && (
                // <div className="rounded-2xl border border-[#E5E7DF] bg-white p-5">
                <div className="rounded-2xl border theme-border theme-card p-5">
                  <div className="mb-4 flex items-center gap-3">
                    {/* <Headphones className="text-[#66876B]" /> */}
                    <Headphones className="text-[var(--primary)]" />
                    <h3 className="font-semibold theme-heading">Audio Preview</h3>
                  </div>
                  <audio controls className="w-full">
                    <source src={book.audioUrl} />
                  </audio>
                </div>
              )}

              {book.videoUrl && (
                // <div className="rounded-2xl border border-[#E5E7DF] bg-white p-5">
                <div className="rounded-2xl border theme-border theme-card p-5">
                  <div className="mb-4 flex items-center gap-3">
                    {/* <Video className="text-[#66876B]" /> */}
                    <Video className="text-[var(--primary)]" />
                    <h3 className="font-semibold theme-heading">Video Preview</h3>
                  </div>
                  <video
                    controls
                    className="w-full rounded-xl"
                    src={book.videoUrl}
                  />
                </div>
              )}
            </div>
          </section>
        )}

        {/* Related Books */}
        {relatedBooks.length > 0 && (
          // <section className="mt-16 border-t border-[#E7E7DF] pt-10">
          <section className="mt-16 border-t theme-border pt-10">
            <div className="mb-7 flex items-center justify-between">
              <div>
                {/* <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#66876B]"> */}
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--primary)]">
                  Keep Exploring
                </p>
                {/* <h2 className="text-2xl font-bold text-[#203B30]"> */}
                 <h2 className="text-2xl font-bold theme-heading">
                  You May Also Like
                </h2>
              </div>

              <Link
                href="/search"
                className="text-sm font-semibold text-[#66876B] hover:text-[#244B3A]"
              >
                Explore all
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4">
              {relatedBooks.map((related) => (
                <Link
                  key={related.bookId}
                  href={`/books/${encodeURIComponent(related.bookId)}`}
                  className="group"
                >
                  {/* <div className="mb-3 aspect-[3/4] overflow-hidden rounded-xl bg-[#EAE9E2]"> */}
                   <div className="mb-3 aspect-[3/4] overflow-hidden rounded-xl theme-surface-secondary">
                    {related.coverStorageKey ? (
                      <img
                        src={`/api/books/${encodeURIComponent(related.bookId)}/cover`}
                        alt={related.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      // <div className="flex h-full items-center justify-center">
                      //   <BookMarked size={32} className="text-[#66876B]" />
                      // </div>
                      <div className="flex h-full items-center justify-center">
  <BookMarked size={32} className="text-[var(--primary)]" />
</div>
                    )}
                  </div>

                  {/* <h3 className="line-clamp-2 text-sm font-semibold text-[#203B30] group-hover:text-[#66876B]"> */}
                  <h3 className="line-clamp-2 text-sm font-semibold theme-heading group-hover:text-[var(--primary)]">
                    {related.title}
                  </h3>

                  {/* <p className="mt-1 text-xs text-[#777C73]"> */}
                  <p className="mt-1 text-xs theme-muted">
                    {related.author}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}


export default function BookDetailsPage() {
  return (
    <Suspense
      // fallback={
      //   <main className="min-h-screen bg-[#FAF9F5] flex items-center justify-center">
      //     <div className="text-[#244B3A] flex items-center gap-3">
      //       <Loader2 className="animate-spin" size={22} />
      //       <span>Loading book details...</span>
      //     </div>
      //   </main>
      // }

      fallback={
  <main className="theme-bg flex min-h-screen items-center justify-center">
    <div className="flex items-center gap-3 text-[var(--primary)]">
      <Loader2 className="animate-spin" size={22} />
      <span className="theme-text">Loading book details...</span>
    </div>
  </main>
}
    >
      <BookDetailsContent />
    </Suspense>
  );
}

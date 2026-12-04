
// "use client";

// import { useEffect, useRef, useState } from "react";

// const epubFiles: Record<string, string> = {
//   "1": "/books/pride-and-prejudice.epub",
//   "2": "/books/alice.epub",
//   "3": "/books/sherlock-holmes.epub",
//   "4": "/books/frankenstein.epub",
//   "5": "/books/secret-garden.epub",
//   "6": "/books/dracula.epub",
// };

// const titles: Record<string, string> = {
//   "1": "Pride and Prejudice",
//   "2": "Alice's Adventures in Wonderland",
//   "3": "The Adventures of Sherlock Holmes",
//   "4": "Frankenstein",
//   "5": "The Secret Garden",
//   "6": "Dracula",
// };

// export default function ReadBook({
//   params,
// }: {
//   params: Promise<{ id: string }>;
// }) {
//   const [id, setId] = useState("");
//   const [ready, setReady] = useState(false);
//   const [error, setError] = useState("");
//   const [fontSize, setFontSize] = useState(100);
//   const [progress, setProgress] = useState(0);

//   const readerRef = useRef<HTMLDivElement>(null);
//   const renditionRef = useRef<any>(null);

//   useEffect(() => {
//     let cancelled = false;
//     let book: any;

//     async function loadBook() {
//       try {
//         const resolved = await params;
//         if (cancelled) return;

//         setId(resolved.id);

//         const src = epubFiles[resolved.id];

//         if (!src) {
//           throw new Error("This book does not exist in the library.");
//         }

//         const response = await fetch(src);

//         if (!response.ok) {
//           throw new Error(
//             "Book file not found. Please add the EPUB file to public/books."
//           );
//         }

//         const ePub = (await import("epubjs")).default;
//         if (cancelled || !readerRef.current) return;

//         book = ePub(src);

//         const rendition = book.renderTo(readerRef.current, {
//           width: "100%",
//           height: "70vh",
//           spread: "none",
//           flow: "paginated",
//         });

//         renditionRef.current = rendition;

//         rendition.themes.default({
//           body: {
//             color: "#292524",
//             background: "#fffdf8",
//             "font-family": "Georgia, serif",
//             "line-height": "1.9",
//             padding: "12px",
//           },
//           p: {
//             "line-height": "1.9",
//           },
//         });

//         rendition.themes.fontSize(`${fontSize}%`);

//         await rendition.display();

//         if (cancelled) return;

//         rendition.on("relocated", (location: any) => {
//           const percentage = location?.start?.percentage;
//           if (typeof percentage === "number") {
//             setProgress(Math.round(percentage * 100));
//           }
//         });

//         setReady(true);
//       } catch (err) {
//         if (!cancelled) {
//           setError(
//             err instanceof Error ? err.message : "Unable to open this book."
//           );
//         }
//       }
//     }

//     loadBook();

//     return () => {
//       cancelled = true;
//       renditionRef.current = null;
//       book?.destroy();
//     };
//   }, [params]);

//   useEffect(() => {
//     renditionRef.current?.themes.fontSize(`${fontSize}%`);
//   }, [fontSize]);

//   function changePage(direction: "prev" | "next") {
//     if (direction === "prev") {
//       renditionRef.current?.prev();
//     } else {
//       renditionRef.current?.next();
//     }
//   }

//   return (
//     <main className="min-h-screen bg-[#faf9f6] text-stone-900">
//       <header className="flex flex-wrap items-center justify-between gap-3 border-b bg-white px-5 py-4">
//         <a href="/" className="text-xl font-black">
//           <span className="text-emerald-800">Open</span>Shelf
//         </a>
//         <a href="/#library" className="text-sm text-emerald-800">
//           ← Back to library
//         </a>
//       </header>

//       <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
//         <h1 className="text-2xl font-semibold sm:text-3xl">
//           {titles[id] || "Online Book Reader"}
//         </h1>

//         <p className="mt-2 text-sm text-stone-500">
//           Your reading progress: {progress}%
//         </p>

//         <div
//           className="mt-3 h-1.5 overflow-hidden rounded-full bg-stone-200"
//           role="progressbar"
//           aria-valuenow={progress}
//           aria-valuemin={0}
//           aria-valuemax={100}
//         >
//           <div
//             className="h-full rounded-full bg-emerald-700 transition-all"
//             style={{ width: `${progress}%` }}
//           />
//         </div>

//         <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white p-3">
//           <span className="text-sm font-medium">Reading settings</span>

//           <div className="flex items-center gap-2">
//             <button
//               onClick={() => setFontSize((size) => Math.max(80, size - 10))}
//               disabled={fontSize <= 80}
//               className="rounded-lg border px-3 py-2 disabled:opacity-40"
//               aria-label="Decrease font size"
//             >
//               A−
//             </button>
//             <span className="min-w-12 text-center text-sm">{fontSize}%</span>
//             <button
//               onClick={() => setFontSize((size) => Math.min(160, size + 10))}
//               disabled={fontSize >= 160}
//               className="rounded-lg border px-3 py-2 disabled:opacity-40"
//               aria-label="Increase font size"
//             >
//               A+
//             </button>
//           </div>
//         </div>

//         {error ? (
//           <div className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-5">
//             <h2 className="font-semibold">Book unavailable</h2>
//             <p className="mt-2 text-sm leading-6">{error}</p>
//             <p className="mt-2 text-sm text-stone-600">
//               Add the appropriate EPUB file to your public/books folder,
//               then refresh this page.
//             </p>
//           </div>
//         ) : (
//           <>
//             {!ready && (
//               <p className="py-6 text-center text-stone-500">
//                 Loading your book…
//               </p>
//             )}

//             <div
//               ref={readerRef}
//               className="mt-5 overflow-hidden rounded-xl border border-stone-200 bg-[#fffdf8] shadow-sm"
//             />

//             <div className="mt-5 flex justify-between gap-3">
//               <button
//                 onClick={() => changePage("prev")}
//                 disabled={!ready}
//                 className="rounded-xl border border-stone-300 bg-white px-5 py-3 font-medium disabled:opacity-40"
//               >
//                 ← Previous
//               </button>
//               <button
//                 onClick={() => changePage("next")}
//                 disabled={!ready}
//                 className="rounded-xl bg-emerald-800 px-5 py-3 font-medium text-white disabled:opacity-40"
//               >
//                 Next →
//               </button>
//             </div>
//           </>
//         )}
//       </section>
//     </main>
//   );
// }




// "use client";

// import { useState } from "react";
// import Link from "next/link";
// import { useParams } from "next/navigation";
// import {
//   ArrowLeft,
//   ArrowRight,
//   BookOpen,
//   Bookmark,
//   Minus,
//   Plus,
//   Sun,
//   Moon,
// } from "lucide-react";
// import { books } from "@/lib/books";

// export default function ReadBookPage() {
//   const params = useParams<{ id: string }>();
//   const id = Number(params.id);
//   const book = books.find((item) => item.id === id);

//   const [chapterIndex, setChapterIndex] = useState(0);
//   const [fontSize, setFontSize] = useState(18);
//   const [darkMode, setDarkMode] = useState(false);
//   const [bookmarked, setBookmarked] = useState(false);

//   if (!book || !Number.isInteger(id)) {
//     return (
//       <main className="flex min-h-screen flex-col items-center justify-center bg-[#F7F5F0] px-6 text-center text-[#243D30]">
//         <BookOpen size={48} className="mb-4" />
//         <h1 className="text-3xl font-semibold">Book not found</h1>
//         <p className="mt-3 text-[#77766F]">
//           Sorry, this book is not available in your library.
//         </p>
//         <Link
//           href="/#library"
//           className="mt-6 rounded-full bg-[#244B3A] px-6 py-3 text-white"
//         >
//           Back to Library
//         </Link>
//       </main>
//     );
//   }

//   const chapter = book.chapters[chapterIndex];
//   const progress = Math.round(
//     ((chapterIndex + 1) / book.chapters.length) * 100
//   );

//   const changeChapter = (nextIndex: number) => {
//     setChapterIndex(nextIndex);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <main
//       className={`min-h-screen transition-colors ${
//         darkMode
//           ? "bg-[#18221D] text-[#F2F0E8]"
//           : "bg-[#F7F5F0] text-[#243D30]"
//       }`}
//     >
//       {/* Top navigation */}
//       <header
//         className={`sticky top-0 z-20 border-b backdrop-blur ${
//           darkMode
//             ? "border-white/10 bg-[#18221D]/95"
//             : "border-[#E6E3DA] bg-[#F7F5F0]/95"
//         }`}
//       >
//         <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-8">
//           <Link
//             href="/#library"
//             className="flex items-center gap-2 font-semibold"
//           >
//             <ArrowLeft size={20} />
//             <span className="hidden sm:inline">Back to Library</span>
//             <span className="sm:hidden">Back</span>
//           </Link>

//           <Link href="/" className="text-xl font-bold tracking-tight">
//             BookNest <span>📚</span>
//           </Link>

//           <button
//             onClick={() => setDarkMode((value) => !value)}
//             aria-label="Toggle reading theme"
//             className="flex h-10 w-10 items-center justify-center rounded-full border border-current/20"
//           >
//             {darkMode ? <Sun size={19} /> : <Moon size={19} />}
//           </button>
//         </div>

//         <div
//           className={`h-1 ${
//             darkMode ? "bg-white/10" : "bg-[#E6E3DA]"
//           }`}
//         >
//           <div
//             className="h-full bg-[#779477] transition-all duration-300"
//             style={{ width: `${progress}%` }}
//           />
//         </div>
//       </header>

//       {/* Book details */}
//       <section className="mx-auto max-w-4xl px-5 pb-10 pt-10 sm:px-8 sm:pt-14">
//         <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-center sm:gap-8 sm:text-left">
//           <img
//             src={book.cover}
//             alt={`${book.title} book cover`}
//             className="h-52 w-36 rounded-xl object-cover shadow-xl"
//           />

//           <div className="flex-1">
//             <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#779477]">
//               {book.category}
//             </p>

//             <h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-4xl">
//               {book.title}
//             </h1>

//             <p
//               className={`mt-3 ${
//                 darkMode ? "text-gray-400" : "text-[#77766F]"
//               }`}
//             >
//               By {book.author}
//             </p>

//             <p
//               className={`mt-4 max-w-lg leading-7 ${
//                 darkMode ? "text-gray-300" : "text-[#77766F]"
//               }`}
//             >
//               {book.description}
//             </p>

//             <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
//               <span className="rounded-full bg-[#E4EADD] px-4 py-2 text-sm text-[#244B3A]">
//                 Chapter {chapterIndex + 1} of {book.chapters.length}
//               </span>

//               <button
//                 onClick={() => setBookmarked((value) => !value)}
//                 className="flex items-center gap-2 rounded-full border border-current/20 px-4 py-2 text-sm"
//               >
//                 <Bookmark
//                   size={16}
//                   fill={bookmarked ? "currentColor" : "none"}
//                 />
//                 {bookmarked ? "Bookmarked" : "Bookmark"}
//               </button>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Reading controls */}
//       <section
//         className={`border-y ${
//           darkMode
//             ? "border-white/10 bg-white/[0.03]"
//             : "border-[#E6E3DA] bg-white/60"
//         }`}
//       >
//         <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
//           <div>
//             <p className="text-sm font-semibold">Reading progress</p>
//             <p
//               className={`mt-1 text-xs ${
//                 darkMode ? "text-gray-400" : "text-[#77766F]"
//               }`}
//             >
//               {progress}% completed
//             </p>
//           </div>

//           <div className="flex items-center gap-3">
//             <span className="text-sm">Font size</span>

//             <button
//               disabled={fontSize <= 14}
//               onClick={() =>
//                 setFontSize((size) => Math.max(14, size - 2))
//               }
//               aria-label="Decrease font size"
//               className="rounded-full border border-current/20 p-2 disabled:opacity-30"
//             >
//               <Minus size={16} />
//             </button>

//             <span className="min-w-6 text-center text-sm">{fontSize}</span>

//             <button
//               disabled={fontSize >= 28}
//               onClick={() =>
//                 setFontSize((size) => Math.min(28, size + 2))
//               }
//               aria-label="Increase font size"
//               className="rounded-full border border-current/20 p-2 disabled:opacity-30"
//             >
//               <Plus size={16} />
//             </button>
//           </div>
//         </div>
//       </section>

//       {/* Book text */}
//       <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
//         <div className="mb-10 text-center">
//           <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#779477]">
//             {book.title}
//           </p>

//           <h2 className="mt-4 text-3xl font-semibold leading-snug sm:text-4xl">
//             {chapter.title}
//           </h2>

//           <div className="mx-auto mt-5 h-1 w-14 rounded-full bg-[#779477]" />
//         </div>

//         <div
//           className="space-y-7"
//           style={{
//             fontSize: `${fontSize}px`,
//             lineHeight: 1.95,
//           }}
//         >
//           {chapter.paragraphs.map((paragraph, index) => (
//             <p key={index} className="text-justify">
//               {paragraph}
//             </p>
//           ))}
//         </div>

//         {/* Chapter navigation */}
//         <div
//           className={`mt-14 grid grid-cols-2 gap-3 border-t pt-8 ${
//             darkMode ? "border-white/15" : "border-[#E6E3DA]"
//           }`}
//         >
//           <button
//             disabled={chapterIndex === 0}
//             onClick={() => changeChapter(chapterIndex - 1)}
//             className="flex items-center justify-center gap-2 rounded-full border border-current/20 px-3 py-3 text-sm font-medium transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-30 sm:px-5"
//           >
//             <ArrowLeft size={17} />
//             Previous
//           </button>

//           <button
//             disabled={chapterIndex === book.chapters.length - 1}
//             onClick={() => changeChapter(chapterIndex + 1)}
//             className="flex items-center justify-center gap-2 rounded-full bg-[#244B3A] px-3 py-3 text-sm font-medium text-white transition hover:bg-[#35634D] disabled:cursor-not-allowed disabled:opacity-30 sm:px-5"
//           >
//             Next Chapter
//             <ArrowRight size={17} />
//           </button>
//         </div>

//         <div className="mt-10 text-center">
//           <Link
//             href="/#library"
//             className="text-sm font-medium text-[#779477] hover:underline"
//           >
//             ← Explore more books
//           </Link>
//         </div>
//       </article>

//       <footer className="border-t border-current/10 px-5 py-7 text-center text-sm opacity-70">
//         BookNest · A quiet corner for curious minds.
//       </footer>
//     </main>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";
// import Link from "next/link";
// import { useParams } from "next/navigation";

// type Book = {
//   id: number;
//   title: string;
//   author: string;
//   category: string;
//   cover: string;
//   description: string;
//   content?: string;
// };

// export default function ReaderPage() {
//   const params = useParams<{ id: string }>();
//   const [book, setBook] = useState<Book | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let cancelled = false;

//     async function loadBook() {
//       try {
//         const response = await fetch("/api/books");

//         if (!response.ok) {
//           throw new Error("Books fetch failed");
//         }

//         const data = await response.json();
//         const foundBook = data.books.find(
//           (item: Book) => String(item.id) === String(params.id)
//         );

//         if (!foundBook) {
//           throw new Error("Book not found");
//         }

//         if (!cancelled) setBook(foundBook);
//       } catch {
//         if (!cancelled) setError("Book load nahi ho paayi.");
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     }

//     loadBook();

//     return () => {
//       cancelled = true;
//     };
//   }, [params.id]);

//   if (loading) {
//     return <main className="p-10">Loading book...</main>;
//   }

//   if (error || !book) {
//     return (
//       <main className="p-10">
//         <p>{error || "Book not found."}</p>
//         <Link href="/" className="mt-4 inline-block underline">
//           Back to library
//         </Link>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-[#F7F5F0] px-5 py-10 text-[#243D30]">
//       <article className="mx-auto max-w-3xl">
//         <Link href="/" className="text-sm underline">
//           ← Back to library
//         </Link>

//         <img
//           src={book.cover}
//           alt={`${book.title} cover`}
//           className="mt-8 h-64 w-44 rounded-xl object-cover shadow"
//         />

//         <p className="mt-6 text-sm text-[#779477]">{book.category}</p>
//         <h1 className="mt-2 text-3xl font-bold">{book.title}</h1>
//         <p className="mt-2 text-[#77766F]">By {book.author}</p>

//         <p className="mt-8 leading-8">
//           {book.content || book.description}
//         </p>
//       </article>
//     </main>
//   );
// }



// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import { useParams } from "next/navigation";
// import { Document, Page, pdfjs } from "react-pdf";
// import ePub from "epubjs";

// import "react-pdf/dist/Page/AnnotationLayer.css";
// import "react-pdf/dist/Page/TextLayer.css";

// // import type { Book } from "@/app/lib/books";
// import type { Book } from "../../../lib/books";
// pdfjs.GlobalWorkerOptions.workerSrc = new URL(
//   "pdfjs-dist/build/pdf.worker.min.mjs",
//   import.meta.url
// ).toString();

// export default function ReaderPage() {
//   const params = useParams<{ id: string }>();

//   const [book, setBook] = useState<Book | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [pdfPages, setPdfPages] = useState(0);
//   const [pdfPage, setPdfPage] = useState(1);
//   const [fontSize, setFontSize] = useState(18);

//   const epubContainer = useRef<HTMLDivElement>(null);

//   useEffect(() => {
//     const controller = new AbortController();

//     async function loadBook() {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch(
//           `/api/books?id=${encodeURIComponent(params.id)}`,
//           { signal: controller.signal }
//         );

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(data.error || "Unable to load book");
//         }

//         setBook(data.book as Book);
//       } catch (err) {
//         if (
//           err instanceof Error &&
//           err.name === "AbortError"
//         ) {
//           return;
//         }

//         setError(
//           err instanceof Error
//             ? err.message
//             : "Unable to load book"
//         );
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoading(false);
//         }
//       }
//     }

//     loadBook();

//     return () => controller.abort();
//   }, [params.id]);

//   useEffect(() => {
//     if (
//       !book ||
//       book.format !== "epub" ||
//       !book.fileUrl ||
//       !epubContainer.current
//     ) {
//       return;
//     }

//     let cancelled = false;
//     let publication: ReturnType<typeof ePub> | undefined;
//     let rendition:
//       | ReturnType<ReturnType<typeof ePub>["renderTo"]>
//       | undefined;

//     async function renderEpub() {
//       try {
//         publication = ePub(book!.fileUrl!);

//         rendition = publication.renderTo(
//           epubContainer.current!,
//           {
//             width: "100%",
//             height: "70vh",
//             flow: "paginated",
//             spread: "none",
//           }
//         );

//         await rendition.display();

//         if (cancelled) {
//           rendition.destroy();
//         }
//       } catch {
//         if (!cancelled) {
//           setError("Unable to display EPUB file.");
//         }
//       }
//     }

//     renderEpub();

//     return () => {
//       cancelled = true;
//       rendition?.destroy();
//       publication?.destroy();
//     };
//   }, [book]);

//   if (loading) {
//     return <main className="p-10">Loading book...</main>;
//   }

//   if (error || !book) {
//     return (
//       <main className="p-10">
//         <p role="alert">{error || "Book not found."}</p>
//         <Link href="/" className="mt-4 inline-block underline">
//           Back to library
//         </Link>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen bg-[#F7F5F0] px-5 py-10 text-[#243D30]">
//       <article className="mx-auto max-w-4xl">
//         <Link href="/" className="text-sm underline">
//           ← Back to library
//         </Link>

//         <header className="my-8 flex items-start gap-4">
//           <img
//             src={book.cover || "/book-placeholder.png"}
//             alt={`${book.title} cover`}
//             className="h-40 w-28 rounded-xl object-cover shadow"
//           />

//           <div>
//             <p className="text-sm text-[#779477]">
//               {book.category}
//             </p>
//             <h1 className="mt-2 text-3xl font-bold">
//               {book.title}
//             </h1>
//             <p className="mt-2 text-[#77766F]">
//               By {book.author}
//             </p>
//           </div>
//         </header>

//         {book.format === "text" && (
//           <section className="rounded-xl bg-white p-6 shadow-sm">
//             <div className="mb-5 flex items-center justify-end gap-3">
//               <button
//                 onClick={() =>
//                   setFontSize((size) => Math.max(14, size - 2))
//                 }
//                 disabled={fontSize <= 14}
//                 className="rounded border px-3 py-1 disabled:opacity-40"
//               >
//                 A−
//               </button>

//               <span className="text-sm">{fontSize}px</span>

//               <button
//                 onClick={() =>
//                   setFontSize((size) => Math.min(30, size + 2))
//                 }
//                 disabled={fontSize >= 30}
//                 className="rounded border px-3 py-1 disabled:opacity-40"
//               >
//                 A+
//               </button>
//             </div>

//             <div
//               className="whitespace-pre-wrap leading-8"
//               style={{ fontSize }}
//             >
//               {book.content || book.description}
//             </div>
//           </section>
//         )}

//         {book.format === "pdf" && book.fileUrl && (
//           <section className="rounded-xl bg-white p-4 shadow-sm">
//             <Document
//               file={book.fileUrl}
//               onLoadSuccess={({ numPages }) => {
//                 setPdfPages(numPages);
//                 setPdfPage(1);
//               }}
//               loading={<p>Loading PDF...</p>}
//               error={<p>Unable to open PDF.</p>}
//             >
//               <div className="flex justify-center">
//                 <Page
//                   pageNumber={pdfPage}
//                   width={Math.min(
//                     typeof window === "undefined"
//                       ? 700
//                       : window.innerWidth - 48,
//                     700
//                   )}
//                 />
//               </div>
//             </Document>

//             {pdfPages > 0 && (
//               <div className="mt-5 flex items-center justify-center gap-5">
//                 <button
//                   disabled={pdfPage <= 1}
//                   onClick={() =>
//                     setPdfPage((page) => Math.max(1, page - 1))
//                   }
//                   className="rounded-full border px-4 py-2 disabled:opacity-40"
//                 >
//                   Previous
//                 </button>

//                 <span>
//                   {pdfPage} / {pdfPages}
//                 </span>

//                 <button
//                   disabled={pdfPage >= pdfPages}
//                   onClick={() =>
//                     setPdfPage((page) =>
//                       Math.min(pdfPages, page + 1)
//                     )
//                   }
//                   className="rounded-full border px-4 py-2 disabled:opacity-40"
//                 >
//                   Next
//                 </button>
//               </div>
//             )}
//           </section>
//         )}

//         {book.format === "epub" && book.fileUrl && (
//           <section className="rounded-xl bg-white p-4 shadow-sm">
//             <div
//               ref={epubContainer}
//               className="min-h-[60vh] w-full overflow-hidden"
//             />
//           </section>
//         )}

//         {book.format !== "text" && !book.fileUrl && (
//           <p role="alert" className="rounded-xl bg-white p-6">
//             The ebook file URL is missing.
//           </p>
//         )}
//       </article>
//     </main>
//   );
// }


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

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import {
//   ArrowLeft,
//   Bookmark,
//   Check,
//   ChevronLeft,
//   ChevronRight,
//   Minus,
//   Plus,
//   Settings2,
//   Sun,
//   Moon,
//   BookOpen,
// } from "lucide-react";

// import { getBookById } from "@/lib/books";
// import {
//   getReadingRecords,
//   saveReadingRecord,
// } from "@/lib/reading";

// type ReadingTheme = "light" | "sepia" | "dark";

// const themeStyles = {
//   light: {
//     page: "bg-white",
//     text: "text-[#292D29]",
//     muted: "text-[#92968F]",
//     border: "border-[#EAEAE5]",
//     control: "bg-[#F5F5F1]",
//   },
//   sepia: {
//     page: "bg-[#F5EDDF]",
//     text: "text-[#514333]",
//     muted: "text-[#9A876D]",
//     border: "border-[#E7DCC9]",
//     control: "bg-[#EDE2D0]",
//   },
//   dark: {
//     page: "bg-[#202722]",
//     text: "text-[#E8E8DF]",
//     muted: "text-[#A2AAA0]",
//     border: "border-[#39433B]",
//     control: "bg-[#303A33]",
//   },
// };

// const sampleContent = [
//   {
//     heading: "A New Beginning",
//     paragraphs: [
//       "Every meaningful journey begins with a small decision. It does not require a perfect plan, extraordinary circumstances, or an immediate transformation. Sometimes, all it takes is the willingness to begin.",
//       "We often underestimate the power of small actions because their results are not immediately visible. A single page may not change your understanding, just as one small decision may not change your life. But repeated consistently, these small actions become something much greater.",
//       "The important thing is to make progress without becoming overwhelmed by the distance ahead. Focus on what you can do today. Let tomorrow take care of itself.",
//     ],
//   },
//   {
//     heading: "The Power of Consistency",
//     paragraphs: [
//       "Consistency is not about being perfect every day. It is about returning to the things that matter, even after an interruption. Progress is built through repetition, patience, and the willingness to continue.",
//       "A little effort, repeated over time, can create results that once seemed impossible. The secret is to make the process simple enough that you can return to it again and again.",
//       "Do not measure every day by how much you accomplish. Measure it by whether you kept moving in the direction you chose.",
//     ],
//   },
//   {
//     heading: "Making It Last",
//     paragraphs: [
//       "A lasting change is rarely the result of one extraordinary moment. It is usually the result of ordinary moments handled with intention.",
//       "Build an environment that supports the person you want to become. Make useful actions easier to repeat, and remove unnecessary friction from the things that matter.",
//       "Over time, the smallest decisions become part of who you are. That is where meaningful progress begins.",
//     ],
//   },
// ];

// export default function ReaderPage() {
//   const params = useParams();
//   const router = useRouter();

//   const bookId = params.id as string;
//   const book = getBookById(bookId);

//   const totalPages = book?.pages ?? 1;

//   const [currentPage, setCurrentPage] = useState(1);
//   const [fontSize, setFontSize] = useState(19);
//   const [theme, setTheme] = useState<ReadingTheme>("sepia");
//   const [showSettings, setShowSettings] = useState(false);
//   const [isBookmarked, setIsBookmarked] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);

//   const colors = themeStyles[theme];

//   useEffect(() => {
//     if (!book) return;

//     const record = getReadingRecords().find(
//       (item) => item.bookId === bookId
//     );

//     if (record) {
//       setCurrentPage(
//         Math.min(
//           Math.max(record.currentPage || 1, 1),
//           totalPages
//         )
//       );
//     }

//     setIsLoaded(true);
//   }, [bookId, book, totalPages]);

//   useEffect(() => {
//     if (!book || !isLoaded) return;

//     const existingRecord = getReadingRecords().find(
//       (item) => item.bookId === bookId
//     );

//     saveReadingRecord({
//       bookId,
//       status: "reading",
//       currentPage,
//       progress: Math.round((currentPage / totalPages) * 100),
//       startedAt:
//         existingRecord?.startedAt ?? new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     });
//   }, [bookId, book, currentPage, isLoaded, totalPages]);

//   if (!book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] px-6">
//         <div className="text-center">
//           <BookOpen
//             size={38}
//             className="mx-auto mb-4 text-[#315443]"
//           />

//           <h1 className="font-serif text-3xl text-[#203B30]">
//             Book not found
//           </h1>

//           <p className="mt-2 text-sm text-[#899084]">
//             This book may have been removed from your library.
//           </p>

//           <button
//             onClick={() => router.push("/library")}
//             className="mt-6 rounded-full bg-[#203B30] px-6 py-3 text-sm text-white"
//           >
//             Return to Library
//           </button>
//         </div>
//       </main>
//     );
//   }

//   const progress = Math.round((currentPage / totalPages) * 100);

//   const contentIndex = Math.min(
//     Math.floor(((currentPage - 1) / totalPages) * sampleContent.length),
//     sampleContent.length - 1
//   );

//   const currentContent = sampleContent[contentIndex];

//   const goToPage = (page: number) => {
//     setCurrentPage(Math.min(Math.max(page, 1), totalPages));
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   return (
//     <main
//       className={`min-h-screen transition-colors duration-300 ${colors.page} ${colors.text}`}
//     >
//       {/* Minimal Header */}
//       <header
//         className={`sticky top-0 z-40 border-b backdrop-blur-md ${colors.border} ${colors.page}/95`}
//       >
//         <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between px-5 sm:px-8">
//           <button
//             onClick={() => router.push(`/books/${bookId}`)}
//             aria-label="Back to book details"
//             className={`flex items-center gap-2 text-sm transition-opacity hover:opacity-60 ${colors.text}`}
//           >
//             <ArrowLeft size={19} />
//             <span className="hidden sm:inline">Back to book</span>
//           </button>

//           <div className="min-w-0 px-4 text-center">
//             <p className="truncate font-serif text-base font-semibold">
//               {book.title}
//             </p>
//             <p className={`truncate text-xs ${colors.muted}`}>
//               {book.author}
//             </p>
//           </div>

//           <div className="flex items-center gap-1">
//             <button
//               onClick={() => setIsBookmarked(!isBookmarked)}
//               aria-label="Bookmark page"
//               aria-pressed={isBookmarked}
//               className={`rounded-full p-2.5 transition hover:opacity-60 ${colors.text}`}
//             >
//               {isBookmarked ? (
//                 <Bookmark size={19} fill="currentColor" />
//               ) : (
//                 <Bookmark size={19} />
//               )}
//             </button>

//             <button
//               onClick={() => setShowSettings(!showSettings)}
//               aria-label="Reading settings"
//               aria-expanded={showSettings}
//               className={`rounded-full p-2.5 transition hover:opacity-60 ${colors.text}`}
//             >
//               <Settings2 size={19} />
//             </button>
//           </div>
//         </div>

//         {/* Slim progress indicator */}
//         <div className={`h-[2px] w-full ${colors.control}`}>
//           <div
//             className="h-full bg-[#A77B45] transition-all duration-300"
//             style={{ width: `${progress}%` }}
//           />
//         </div>

//         {/* Reading Settings */}
//         {showSettings && (
//           <div
//             className={`absolute right-4 top-[76px] z-50 w-[280px] rounded-2xl border p-5 shadow-xl sm:right-8 ${colors.page} ${colors.border}`}
//           >
//             <div className="mb-5 flex items-center justify-between">
//               <h3 className="font-serif text-lg font-semibold">
//                 Reading settings
//               </h3>

//               <button
//                 onClick={() => setShowSettings(false)}
//                 aria-label="Close settings"
//                 className={colors.muted}
//               >
//                 <Check size={18} />
//               </button>
//             </div>

//             <div className="mb-6">
//               <p className={`mb-3 text-xs font-medium ${colors.muted}`}>
//                 FONT SIZE
//               </p>

//               <div className="flex items-center justify-between">
//                 <button
//                   onClick={() =>
//                     setFontSize(Math.max(14, fontSize - 1))
//                   }
//                   disabled={fontSize <= 14}
//                   className={`rounded-lg p-2 disabled:opacity-30 ${colors.control}`}
//                   aria-label="Decrease font size"
//                 >
//                   <Minus size={17} />
//                 </button>

//                 <span className="text-sm font-medium">
//                   {fontSize}px
//                 </span>

//                 <button
//                   onClick={() =>
//                     setFontSize(Math.min(28, fontSize + 1))
//                   }
//                   disabled={fontSize >= 28}
//                   className={`rounded-lg p-2 disabled:opacity-30 ${colors.control}`}
//                   aria-label="Increase font size"
//                 >
//                   <Plus size={17} />
//                 </button>
//               </div>
//             </div>

//             <div>
//               <p className={`mb-3 text-xs font-medium ${colors.muted}`}>
//                 READING THEME
//               </p>

//               <div className="grid grid-cols-3 gap-2">
//                 <button
//                   onClick={() => setTheme("light")}
//                   className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-xs ${
//                     theme === "light"
//                       ? "border-[#A77B45]"
//                       : "border-transparent"
//                   }`}
//                 >
//                   <Sun size={18} />
//                   Light
//                 </button>

//                 <button
//                   onClick={() => setTheme("sepia")}
//                   className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-xs ${
//                     theme === "sepia"
//                       ? "border-[#A77B45]"
//                       : "border-transparent"
//                   }`}
//                 >
//                   <BookOpen size={18} />
//                   Sepia
//                 </button>

//                 <button
//                   onClick={() => setTheme("dark")}
//                   className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-xs ${
//                     theme === "dark"
//                       ? "border-[#A77B45]"
//                       : "border-transparent"
//                   }`}
//                 >
//                   <Moon size={18} />
//                   Dark
//                 </button>
//               </div>
//             </div>
//           </div>
//         )}
//       </header>

//       {/* Reading Area */}
//       <section className="mx-auto min-h-[calc(100vh-150px)] max-w-3xl px-6 pb-16 pt-16 sm:px-12 sm:pt-24">
//         <article className="mx-auto max-w-[660px]">
//           {/* Chapter Label */}
//           <div className="mb-12 text-center">
//             <p
//               className={`mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] ${colors.muted}`}
//             >
//               {book.category}
//             </p>

//             <h1 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">
//               {currentContent.heading}
//             </h1>

//             <div className="mx-auto mt-6 h-px w-12 bg-[#A77B45]" />
//           </div>

//           {/* Book Text */}
//           <div
//             className="space-y-7 font-serif leading-[2]"
//             style={{ fontSize: `${fontSize}px` }}
//           >
//             {currentContent.paragraphs.map((paragraph, index) => (
//               <p
//                 key={`${contentIndex}-${index}`}
//                 className={index === 0 ? "first-letter:text-4xl first-letter:font-semibold first-letter:text-[#A77B45] first-letter:float-left first-letter:mr-2 first-letter:mt-1" : ""}
//               >
//                 {paragraph}
//               </p>
//             ))}
//           </div>

//           {/* Chapter Ending */}
//           <div className="mt-20 text-center">
//             <div className="mx-auto mb-5 flex items-center justify-center gap-3">
//               <span className="h-px w-8 bg-[#A77B45]/50" />
//               <span className="text-[#A77B45]">✦</span>
//               <span className="h-px w-8 bg-[#A77B45]/50" />
//             </div>

//             <p className={`font-serif text-sm italic ${colors.muted}`}>
//               Continue at your own pace.
//             </p>
//           </div>
//         </article>
//       </section>

//       {/* Bottom Reading Controls */}
//       <footer
//         className={`sticky bottom-0 z-30 border-t backdrop-blur-md ${colors.border} ${colors.page}/95`}
//       >
//         <div className="mx-auto flex h-[76px] max-w-3xl items-center justify-between px-5 sm:px-8">
//           <button
//             onClick={() => goToPage(currentPage - 1)}
//             disabled={currentPage <= 1}
//             className={`flex items-center gap-2 text-sm transition hover:opacity-60 disabled:opacity-25 ${colors.text}`}
//           >
//             <ChevronLeft size={20} />
//             <span className="hidden sm:inline">Previous</span>
//           </button>

//           <div className="flex flex-col items-center gap-1">
//             <p className="text-xs font-medium">
//               {currentPage} <span className={colors.muted}>/ {totalPages}</span>
//             </p>

//             <p className={`text-[10px] ${colors.muted}`}>
//               {progress}% completed
//             </p>
//           </div>

//           <button
//             onClick={() => goToPage(currentPage + 1)}
//             disabled={currentPage >= totalPages}
//             className="flex items-center gap-2 text-sm font-medium text-[#A77B45] transition hover:opacity-60 disabled:opacity-25"
//           >
//             <span className="hidden sm:inline">Next</span>
//             <ChevronRight size={20} />
//           </button>
//         </div>
//       </footer>
//     </main>
//   );
// }




// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import {
//   ArrowLeft,
//   Bookmark,
//   BookmarkCheck,
//   ChevronLeft,
//   ChevronRight,
//   Settings2,
//   Sun,
//   Moon,
//   BookOpen,
//   Minus,
//   Plus,
//   List,
//   X,
//   Type,
//   Maximize2,
// } from "lucide-react";

// import { getBookById } from "@/lib/books";
// import {
//   getReadingRecords,
//   saveReadingRecord,
// } from "@/lib/reading";

// type Theme = "light" | "sepia" | "dark";

// const readingContent = [
//   {
//     chapter: "Chapter 01",
//     title: "The Beginning",
//     paragraphs: [
//       "Every meaningful journey begins with a small decision. It does not require a perfect plan, extraordinary circumstances, or an immediate transformation. Sometimes, all it takes is the willingness to begin.",
//       "We often underestimate the power of small actions because their results are not immediately visible. A single page may not change your understanding, just as one small decision may not change your life. But repeated consistently, these small actions become something much greater.",
//       "The important thing is to make progress without becoming overwhelmed by the distance ahead. Focus on what you can do today. Let tomorrow take care of itself.",
//     ],
//   },
//   {
//     chapter: "Chapter 02",
//     title: "Understanding Time",
//     paragraphs: [
//       "Time has a remarkable way of changing the value of our decisions. What appears insignificant today can become meaningful through patience and consistency.",
//       "The ability to think beyond the present moment is one of the most valuable skills a person can develop. It allows us to make choices based on where we want to go, rather than where we happen to be.",
//       "Small improvements, repeated over time, create lasting change.",
//     ],
//   },
//   {
//     chapter: "Chapter 03",
//     title: "Building Better Habits",
//     paragraphs: [
//       "The things we do repeatedly shape our everyday lives. Our habits influence how we spend our time, how we think, and what we eventually achieve.",
//       "Rather than depending entirely on motivation, build a system that makes good decisions easier. Keep your goals visible and your next action simple.",
//       "Consistency is not perfection. It is the decision to return and continue.",
//     ],
//   },
// ];

// const themes = {
//   light: {
//     background: "#FFFFFF",
//     foreground: "#FAFAF8",
//     text: "#292D29",
//     muted: "#92968F",
//     border: "#EAEAE5",
//     control: "#F2F2EE",
//   },
//   sepia: {
//     background: "#F5EDDF",
//     foreground: "#F9F3E9",
//     text: "#514333",
//     muted: "#927F67",
//     border: "#E6D9C5",
//     control: "#EDE2D0",
//   },
//   dark: {
//     background: "#202722",
//     foreground: "#252E28",
//     text: "#E8E8DF",
//     muted: "#A2AAA0",
//     border: "#39433B",
//     control: "#303A33",
//   },
// };

// export default function ReaderPage() {
//   const params = useParams();
//   const router = useRouter();

//   const bookId = params.id as string;
//   const book = getBookById(bookId);

//   const totalPages = Math.max(book?.pages ?? 1, 1);

//   // Reading preferences
//   const [currentPage, setCurrentPage] = useState(1);
//   const [fontSize, setFontSize] = useState(19);
//   const [lineHeight, setLineHeight] = useState(1.9);
//   const [theme, setTheme] = useState<Theme>("sepia");

//   // Interface states
//   const [showSettings, setShowSettings] = useState(false);
//   const [showContents, setShowContents] = useState(false);
//   const [focusMode, setFocusMode] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);

//   // Bookmarks
//   const [bookmarks, setBookmarks] = useState<number[]>([]);

//   const colors = themes[theme];

//   const progress = Math.min(
//     100,
//     Math.round((currentPage / totalPages) * 100)
//   );

//   const contentIndex = Math.min(
//     Math.floor(
//       ((currentPage - 1) / totalPages) * readingContent.length
//     ),
//     readingContent.length - 1
//   );

//   const currentContent = readingContent[contentIndex];

//   const isBookmarked = bookmarks.includes(currentPage);

//   // Load saved reading position and bookmarks
//   useEffect(() => {
//     if (!book) return;

//     const record = getReadingRecords().find(
//       (item) => item.bookId === bookId
//     );

//     if (record) {
//       setCurrentPage(
//         Math.min(
//           Math.max(record.currentPage || 1, 1),
//           totalPages
//         )
//       );
//     }

//     try {
//       const savedBookmarks = localStorage.getItem(
//         `booknest-bookmarks-${bookId}`
//       );

//       if (savedBookmarks) {
//         const parsed = JSON.parse(savedBookmarks);

//         if (Array.isArray(parsed)) {
//           setBookmarks(
//             parsed.filter(
//               (page): page is number =>
//                 Number.isInteger(page) &&
//                 page >= 1 &&
//                 page <= totalPages
//             )
//           );
//         }
//       }
//     } catch {
//       setBookmarks([]);
//     }

//     setIsLoaded(true);
//   }, [bookId, book, totalPages]);

//   // Save reading progress
//   useEffect(() => {
//     if (!book || !isLoaded) return;

//     const existingRecord = getReadingRecords().find(
//       (item) => item.bookId === bookId
//     );

//     saveReadingRecord({
//       bookId,
//       status: "reading",
//       currentPage,
//       progress,
//       startedAt:
//         existingRecord?.startedAt ?? new Date().toISOString(),
//       updatedAt: new Date().toISOString(),
//     });
//   }, [bookId, book, currentPage, isLoaded, progress]);

//   // Navigate between pages
//   const goToPage = (page: number) => {
//     const nextPage = Math.min(
//       Math.max(page, 1),
//       totalPages
//     );

//     setCurrentPage(nextPage);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   // Toggle bookmark for current page
//   const toggleBookmark = () => {
//     const updatedBookmarks = isBookmarked
//       ? bookmarks.filter((page) => page !== currentPage)
//       : [...bookmarks, currentPage].sort((a, b) => a - b);

//     setBookmarks(updatedBookmarks);

//     try {
//       localStorage.setItem(
//         `booknest-bookmarks-${bookId}`,
//         JSON.stringify(updatedBookmarks)
//       );
//     } catch {
//       // Keep the bookmark in the current session if storage fails.
//     }
//   };

//   if (!book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] px-6">
//         <div className="text-center">
//           <BookOpen
//             size={38}
//             className="mx-auto mb-4 text-[#315443]"
//           />

//           <h1 className="font-serif text-3xl text-[#203B30]">
//             Book not found
//           </h1>

//           <p className="mt-2 text-sm text-[#899084]">
//             This book may have been removed from your library.
//           </p>

//           <button
//             onClick={() => router.push("/library")}
//             className="mt-6 rounded-full bg-[#203B30] px-6 py-3 text-sm text-white transition hover:bg-[#315443]"
//           >
//             Return to Library
//           </button>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main
//       className="min-h-screen transition-colors duration-300"
//       style={{
//         backgroundColor: colors.background,
//         color: colors.text,
//       }}
//     >
//       {/* READER HEADER */}
//       {!focusMode && (
//         <header
//           className="sticky top-0 z-40 border-b backdrop-blur-md"
//           style={{
//             backgroundColor: colors.background,
//             borderColor: colors.border,
//           }}
//         >
//           <div className="mx-auto grid h-16 max-w-6xl grid-cols-3 items-center px-4 sm:px-8">
//             {/* Back button */}
//             <div className="flex justify-start">
//               <button
//                 onClick={() => router.push(`/books/${bookId}`)}
//                 aria-label="Back to book details"
//                 className="flex items-center gap-2 rounded-full p-2 text-sm transition-opacity hover:opacity-60"
//               >
//                 <ArrowLeft size={19} strokeWidth={1.7} />
//                 <span className="hidden sm:inline">
//                   Back to book
//                 </span>
//               </button>
//             </div>

//             {/* Book information */}
//             <div className="min-w-0 text-center">
//               <p className="truncate font-serif text-[15px] font-semibold">
//                 {book.title}
//               </p>

//               <p
//                 className="truncate text-[11px]"
//                 style={{ color: colors.muted }}
//               >
//                 {book.author}
//               </p>
//             </div>

//             {/* Header actions */}
//             <div className="flex justify-end gap-1">
//               <button
//                 onClick={toggleBookmark}
//                 aria-label={
//                   isBookmarked
//                     ? "Remove bookmark"
//                     : "Bookmark current page"
//                 }
//                 aria-pressed={isBookmarked}
//                 className="flex h-10 w-10 items-center justify-center rounded-full transition hover:opacity-60"
//               >
//                 {isBookmarked ? (
//                   <BookmarkCheck size={19} />
//                 ) : (
//                   <Bookmark size={19} />
//                 )}
//               </button>

//               <button
//                 onClick={() => setShowSettings((value) => !value)}
//                 aria-label="Reading settings"
//                 aria-expanded={showSettings}
//                 className="flex h-10 w-10 items-center justify-center rounded-full transition hover:opacity-60"
//               >
//                 <Settings2 size={19} />
//               </button>
//             </div>
//           </div>

//           {/* Reading progress */}
//           <div
//             className="h-[2px] w-full"
//             style={{ backgroundColor: colors.control }}
//           >
//             <div
//               className="h-full bg-[#A77B45] transition-all duration-300"
//               style={{ width: `${progress}%` }}
//             />
//           </div>
//         </header>
//       )}

//       {/* READING SETTINGS */}
//       {showSettings && !focusMode && (
//         <div
//           className="fixed right-4 top-20 z-50 w-[300px] max-w-[calc(100vw-2rem)] rounded-2xl border p-5 shadow-xl"
//           style={{
//             backgroundColor: colors.foreground,
//             borderColor: colors.border,
//           }}
//         >
//           <div className="mb-5 flex items-center justify-between">
//             <h3 className="font-serif text-lg font-semibold">
//               Reading settings
//             </h3>

//             <button
//               onClick={() => setShowSettings(false)}
//               aria-label="Close settings"
//               className="rounded-full p-2 transition hover:opacity-60"
//             >
//               <X size={18} />
//             </button>
//           </div>

//           {/* Font size */}
//           <div className="mb-6">
//             <div className="mb-3 flex items-center gap-2">
//               <Type size={15} />

//               <span className="text-xs font-semibold uppercase tracking-wider">
//                 Font size
//               </span>
//             </div>

//             <div className="flex items-center justify-between">
//               <button
//                 onClick={() =>
//                   setFontSize((size) => Math.max(14, size - 1))
//                 }
//                 disabled={fontSize <= 14}
//                 aria-label="Decrease font size"
//                 className="rounded-lg p-2 disabled:opacity-30"
//                 style={{ backgroundColor: colors.control }}
//               >
//                 <Minus size={17} />
//               </button>

//               <span className="text-sm font-medium">
//                 {fontSize}px
//               </span>

//               <button
//                 onClick={() =>
//                   setFontSize((size) => Math.min(28, size + 1))
//                 }
//                 disabled={fontSize >= 28}
//                 aria-label="Increase font size"
//                 className="rounded-lg p-2 disabled:opacity-30"
//                 style={{ backgroundColor: colors.control }}
//               >
//                 <Plus size={17} />
//               </button>
//             </div>
//           </div>

//           {/* Line spacing */}
//           <div className="mb-6">
//             <p className="mb-3 text-xs font-semibold uppercase tracking-wider">
//               Line spacing
//             </p>

//             <div className="grid grid-cols-3 gap-2">
//               {[1.6, 1.9, 2.2].map((value) => (
//                 <button
//                   key={value}
//                   onClick={() => setLineHeight(value)}
//                   className="rounded-lg border px-2 py-2 text-xs transition"
//                   style={{
//                     borderColor:
//                       lineHeight === value
//                         ? "#A77B45"
//                         : colors.border,
//                     backgroundColor:
//                       lineHeight === value
//                         ? colors.control
//                         : "transparent",
//                   }}
//                 >
//                   {value === 1.6
//                     ? "Compact"
//                     : value === 1.9
//                       ? "Normal"
//                       : "Relaxed"}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Reading themes */}
//           <div>
//             <p className="mb-3 text-xs font-semibold uppercase tracking-wider">
//               Reading theme
//             </p>

//             <div className="grid grid-cols-3 gap-2">
//               {(
//                 [
//                   { id: "light", label: "Light", icon: Sun },
//                   { id: "sepia", label: "Sepia", icon: BookOpen },
//                   { id: "dark", label: "Dark", icon: Moon },
//                 ] as const
//               ).map((item) => {
//                 const Icon = item.icon;

//                 return (
//                   <button
//                     key={item.id}
//                     onClick={() => setTheme(item.id)}
//                     className="flex flex-col items-center gap-2 rounded-xl border p-3 text-xs transition"
//                     style={{
//                       borderColor:
//                         theme === item.id
//                           ? "#A77B45"
//                           : colors.border,
//                     }}
//                   >
//                     <Icon size={18} />
//                     {item.label}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           <button
//             onClick={() => setShowSettings(false)}
//             className="mt-6 w-full rounded-xl bg-[#203B30] py-3 text-sm font-medium text-white transition hover:bg-[#315443]"
//           >
//             Done
//           </button>
//         </div>
//       )}

//       {/* TABLE OF CONTENTS MODAL */}
//       {showContents && (
//         <div
//           className="fixed inset-0 z-[100] flex items-center justify-center bg-[#17231D]/40 p-4 backdrop-blur-sm"
//           onClick={() => setShowContents(false)}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby="contents-title"
//             onClick={(event) => event.stopPropagation()}
//             className="w-full max-w-[520px] overflow-hidden rounded-2xl border border-[#E8E2D7] bg-[#FAF9F5] shadow-2xl"
//           >
//             {/* Modal header */}
//             {/* <div className="flex items-center justify-between border-b border-[#EAE5DC] px-6 py-5">
//               <div>
//                 <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A77B45]">
//                   Book navigation
//                 </p>

//                 <h2
//                   id="contents-title"
//                   className="mt-1 font-serif text-2xl text-[#203B30]"
//                 >
//                   Table of Contents
//                 </h2>

//                 <p className="mt-1 text-xs text-[#899084]">
//                   {book.title}
//                 </p>
//               </div>

//               <button
//                 onClick={() => setShowContents(false)}
//                 className="rounded-full p-2 text-[#59645A] transition hover:bg-[#EEECE5]"
//                 aria-label="Close contents"
//               >
//                 <X size={19} />
//               </button>
//             </div> */}

//             {showContents && (
//   <div
//     className="fixed inset-0 z-[100] flex justify-end"
//     role="dialog"
//     aria-modal="true"
//     aria-labelledby="contents-title"
//   >
//     {/* Backdrop */}
//     <div
//       className="absolute inset-0 bg-[#17231C]/35 backdrop-blur-[3px] animate-in fade-in duration-200"
//       onClick={() => setShowContents(false)}
//     />

//     {/* Right panel */}
//     <div className="relative flex h-full w-full max-w-[420px] flex-col border-l border-[#E8E1D5] bg-[#FAF9F5] shadow-2xl animate-in slide-in-from-right duration-300">

//       {/* Header */}
//       <div className="border-b border-[#EAE5DC] px-7 pb-6 pt-8">
//         <div className="flex items-start justify-between">
//           <div>
//             <div className="mb-3 flex items-center gap-2">
//               <span className="h-px w-6 bg-[#A77B45]" />
//               <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A77B45]">
//                 Book navigation
//               </p>
//             </div>

//             <h2
//               id="contents-title"
//               className="font-serif text-[27px] leading-tight text-[#203B30]"
//             >
//               Contents
//             </h2>

//             <p className="mt-2 max-w-[280px] truncate text-xs text-[#899084]">
//               {book.title}
//             </p>
//           </div>

//           <button
//             onClick={() => setShowContents(false)}
//             className="rounded-full border border-[#E8E3D9] p-2.5 text-[#59645A] transition-all hover:border-[#A77B45]/40 hover:bg-[#F0EDE5] hover:text-[#203B30]"
//             aria-label="Close contents"
//           >
//             <X size={18} strokeWidth={1.8} />
//           </button>
//         </div>

//         <div className="mt-6 flex items-center justify-between text-[11px] text-[#899084]">
//           <span>YOUR READING JOURNEY</span>
//           <span className="font-medium text-[#203B30]">
//             {Math.round(progress)}% completed
//           </span>
//         </div>

//         <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#EAE5DC]">
//           <div
//             className="h-full rounded-full bg-[#A77B45] transition-all duration-300"
//             style={{ width: `${progress}%` }}
//           />
//         </div>
//       </div>

//       {/* Chapter list */}
//       <div className="flex-1 overflow-y-auto px-5 py-6">
//         <p className="mb-4 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A0A096]">
//           Chapters
//         </p>

//         <div className="space-y-2">
//           {readingContent.map((chapter, index) => {
//             const isActive = contentIndex === index;

//             return (
//               <button
//                 key={index}
//                 onClick={() => {
//                   goToPage(
//                     Math.floor((index / readingContent.length) * totalPages) + 1
//                   );
//                   setShowContents(false);
//                 }}
//                 className={`group flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all duration-200 ${
//                   isActive
//                     ? "border-[#A77B45]/40 bg-[#F0EDE5] shadow-sm"
//                     : "border-transparent bg-transparent hover:border-[#EAE5DC] hover:bg-white"
//                 }`}
//               >
//                 <div
//                   className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-serif text-sm ${
//                     isActive
//                       ? "bg-[#203B30] text-[#F8F5EC]"
//                       : "bg-[#EEECE5] text-[#899084] group-hover:bg-[#E8E3D9]"
//                   }`}
//                 >
//                   {String(index + 1).padStart(2, "0")}
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <p
//                     className={`text-[10px] font-medium uppercase tracking-[0.12em] ${
//                       isActive ? "text-[#A77B45]" : "text-[#A0A096]"
//                     }`}
//                   >
//                     Chapter {String(index + 1).padStart(2, "0")}
//                   </p>

//                   <h3
//                     className={`mt-1 truncate font-serif text-base ${
//                       isActive ? "text-[#203B30]" : "text-[#59645A]"
//                     }`}
//                   >
//                     {chapter.title}
//                   </h3>
//                 </div>

//                 {isActive && (
//                   <span className="h-2 w-2 shrink-0 rounded-full bg-[#A77B45]" />
//                 )}

//                 {!isActive && (
//                   <ChevronRight
//                     size={16}
//                     className="shrink-0 text-[#B4B3A9] transition-transform group-hover:translate-x-1"
//                   />
//                 )}
//               </button>
//             );
//           })}
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="border-t border-[#EAE5DC] px-7 py-5">
//         <p className="text-center text-[11px] text-[#899084]">
//           Take your time. Enjoy every page.
//         </p>
//       </div>
//     </div>
//   </div>
// )}

//             {/* Chapter list */}
//             <div className="max-h-[55vh] overflow-y-auto p-4 sm:p-5">
//               <p className="mb-3 px-2 text-[10px] font-semibold uppercase tracking-widest text-[#92968F]">
//                 Chapters
//               </p>

//               <div className="space-y-2">
//                 {readingContent.map((chapter, index) => {
//                   const chapterPage = Math.max(
//                     1,
//                     Math.floor(
//                       (index / readingContent.length) * totalPages
//                     ) + 1
//                   );

//                   const nextChapterPage =
//                     index === readingContent.length - 1
//                       ? totalPages
//                       : Math.floor(
//                           ((index + 1) / readingContent.length) *
//                             totalPages
//                         );

//                   const isActive = contentIndex === index;

//                   return (
//                     <button
//                       key={chapter.chapter}
//                       onClick={() => {
//                         goToPage(chapterPage);
//                         setShowContents(false);
//                       }}
//                       className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
//                         isActive
//                           ? "border-[#315443] bg-[#EDF1EB]"
//                           : "border-[#EAE5DC] bg-white hover:border-[#B8C4B8] hover:bg-[#F7F7F2]"
//                       }`}
//                     >
//                       <div
//                         className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-serif text-sm ${
//                           isActive
//                             ? "bg-[#203B30] text-white"
//                             : "bg-[#F2EFE8] text-[#927D63]"
//                         }`}
//                       >
//                         {String(index + 1).padStart(2, "0")}
//                       </div>

//                       <div className="min-w-0 flex-1">
//                         <p className="mb-1 text-[10px] uppercase tracking-wider text-[#A77B45]">
//                           {chapter.chapter}
//                         </p>

//                         <h3 className="truncate font-serif text-base font-semibold text-[#203B30]">
//                           {chapter.title}
//                         </h3>

//                         <p className="mt-1 text-[11px] text-[#92968F]">
//                           Pages {chapterPage}–{nextChapterPage}
//                         </p>
//                       </div>

//                       {isActive ? (
//                         <span className="shrink-0 rounded-full bg-[#DCE7DD] px-3 py-1 text-[10px] font-semibold text-[#315443]">
//                           Reading
//                         </span>
//                       ) : (
//                         <ChevronRight
//                           size={17}
//                           className="shrink-0 text-[#92968F]"
//                         />
//                       )}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>

//             {/* Modal footer */}
//             <div className="flex items-center justify-between border-t border-[#EAE5DC] bg-[#F5F3ED] px-6 py-4">
//               <span className="text-xs text-[#899084]">
//                 {readingContent.length} chapters
//               </span>

//               <button
//                 onClick={() => setShowContents(false)}
//                 className="rounded-full bg-[#203B30] px-5 py-2.5 text-xs font-medium text-white transition hover:bg-[#315443]"
//               >
//                 Continue Reading
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* READING CANVAS */}
//       <section className="mx-auto max-w-5xl px-4 pb-24 pt-10 sm:px-8 sm:pt-14">
//         <article
//           className="mx-auto max-w-[760px] rounded-sm border px-6 py-12 shadow-sm sm:px-16 sm:py-16 md:px-20 md:py-20"
//           style={{
//             backgroundColor: colors.foreground,
//             borderColor: colors.border,
//             color: colors.text,
//           }}
//         >
//           {/* Chapter heading */}
//           <div className="mb-14 text-center">
//             <p
//               className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em]"
//               style={{ color: colors.muted }}
//             >
//               {currentContent.chapter}
//             </p>

//             <h1 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">
//               {currentContent.title}
//             </h1>

//             <div className="mx-auto mt-7 h-px w-12 bg-[#A77B45]" />
//           </div>

//           {/* Book text */}
//           <div
//             className="space-y-8 font-serif"
//             style={{
//               fontSize: `${fontSize}px`,
//               lineHeight,
//             }}
//           >
//             {currentContent.paragraphs.map((paragraph, index) => (
//               <p
//                 key={index}
//                 className={
//                   index === 0
//                     ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-5xl first-letter:font-semibold first-letter:text-[#A77B45]"
//                     : ""
//                 }
//               >
//                 {paragraph}
//               </p>
//             ))}
//           </div>

//           {/* Page ending ornament */}
//           <div className="mt-20 flex items-center justify-center gap-3">
//             <span
//               className="h-px w-10"
//               style={{ backgroundColor: colors.border }}
//             />

//             <span className="text-sm text-[#A77B45]">✦</span>

//             <span
//               className="h-px w-10"
//               style={{ backgroundColor: colors.border }}
//             />
//           </div>

//           <p
//             className="mt-5 text-center font-serif text-xs"
//             style={{ color: colors.muted }}
//           >
//             {currentPage}
//           </p>
//         </article>
//       </section>

//       {/* BOTTOM READER BAR */}
//       {!focusMode && (
//         <footer
//           className="sticky bottom-0 z-30 border-t backdrop-blur-md"
//           style={{
//             backgroundColor: colors.background,
//             borderColor: colors.border,
//           }}
//         >
//           <div className="mx-auto flex h-[72px] max-w-5xl items-center justify-between px-5 sm:px-10">
//             {/* Contents button */}
//             {/* <button
//               onClick={() => setShowContents(true)}
//               className="flex items-center gap-2 text-xs transition-opacity hover:opacity-60"
//             >
//               <List size={19} />
//               <span className="hidden sm:inline">Contents</span>
//             </button> */}

//             <button
//   onClick={() => setShowContents(true)}
//   className="group inline-flex items-center gap-2.5 rounded-full border border-[#E8E3D9] bg-[#FAF9F5] px-4 py-2.5 text-sm font-medium text-[#203B30] shadow-sm transition-all duration-200 hover:border-[#A77B45]/50 hover:bg-[#F2EFE7] hover:shadow-md active:scale-[0.98]"
// >
//   <List
//     size={17}
//     strokeWidth={1.8}
//     className="text-[#A77B45] transition-transform group-hover:scale-110"
//   />
//   <span>Contents</span>
//   <span className="ml-1 text-[10px] text-[#A0A096]">⌘</span>
// </button>

//             {/* Page navigation */}
//             <div className="flex items-center gap-4 sm:gap-5">
//               <button
//                 onClick={() => goToPage(currentPage - 1)}
//                 disabled={currentPage <= 1}
//                 aria-label="Previous page"
//                 className="transition-opacity hover:opacity-60 disabled:opacity-25"
//               >
//                 <ChevronLeft size={21} />
//               </button>

//               <div className="min-w-[95px] text-center">
//                 <p className="text-xs font-semibold">
//                   {currentPage} / {totalPages}
//                 </p>

//                 <p
//                   className="mt-1 text-[10px]"
//                   style={{ color: colors.muted }}
//                 >
//                   {progress}% completed
//                 </p>
//               </div>

//               <button
//                 onClick={() => goToPage(currentPage + 1)}
//                 disabled={currentPage >= totalPages}
//                 aria-label="Next page"
//                 className="transition-opacity hover:opacity-60 disabled:opacity-25"
//               >
//                 <ChevronRight size={21} />
//               </button>
//             </div>

//             {/* Focus mode */}
//             <button
//               onClick={() => setFocusMode(true)}
//               aria-label="Enter focus mode"
//               className="flex items-center gap-2 text-xs transition-opacity hover:opacity-60"
//             >
//               <Maximize2 size={17} />
//               <span className="hidden sm:inline">Focus</span>
//             </button>
//           </div>
//         </footer>
//       )}

//       {/* FOCUS MODE EXIT */}
//       {focusMode && (
//         <button
//           onClick={() => setFocusMode(false)}
//           className="fixed right-5 top-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm"
//           style={{
//             backgroundColor: colors.foreground,
//             borderColor: colors.border,
//           }}
//           aria-label="Exit focus mode"
//         >
//           <X size={19} />
//         </button>
//       )}
//     </main>
//   );
// }


// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import type { ReactNode } from "react";
// import { useParams, useRouter } from "next/navigation";
// import {
//   ArrowLeft,
//   Bookmark,
//   BookmarkCheck,
//   ChevronLeft,
//   ChevronRight,
//   Settings2,
//   Sun,
//   Moon,
//   BookOpen,
//   Minus,
//   Plus,
//   List,
//   X,
//   Type,
//   Maximize2,
//   Highlighter,
//   StickyNote,
//   MessageSquareText,
//   Trash2,
//   Clock3,
//   Check,
// } from "lucide-react";

// import { getBookById } from "@/lib/books";
// import { getReadingRecords, saveReadingRecord } from "@/lib/reading";

// type Theme = "light" | "sepia" | "dark";
// type HighlightColor = "yellow" | "green" | "pink";
// type ReaderHighlight = {
//   id: string;
//   page: number;
//   chapterIndex: number;
//   paragraphIndex: number;
//   start: number;
//   end: number;
//   text: string;
//   color: HighlightColor;
//   note?: string;
// };

// const readingContent = [
//   {
//     chapter: "Chapter 01",
//     title: "The Beginning",
//     paragraphs: [
//       "Every meaningful journey begins with a small decision. It does not require a perfect plan, extraordinary circumstances, or an immediate transformation. Sometimes, all it takes is the willingness to begin.",
//       "We often underestimate the power of small actions because their results are not immediately visible. A single page may not change your understanding, just as one small decision may not change your life. But repeated consistently, these small actions become something much greater.",
//       "The important thing is to make progress without becoming overwhelmed by the distance ahead. Focus on what you can do today. Let tomorrow take care of itself.",
//     ],
//   },
//   {
//     chapter: "Chapter 02",
//     title: "Understanding Time",
//     paragraphs: [
//       "Time has a remarkable way of changing the value of our decisions. What appears insignificant today can become meaningful through patience and consistency.",
//       "The ability to think beyond the present moment is one of the most valuable skills a person can develop. It allows us to make choices based on where we want to go, rather than where we happen to be.",
//       "Small improvements, repeated over time, create lasting change.",
//     ],
//   },
//   {
//     chapter: "Chapter 03",
//     title: "Building Better Habits",
//     paragraphs: [
//       "The things we do repeatedly shape our everyday lives. Our habits influence how we spend our time, how we think, and what we eventually achieve.",
//       "Rather than depending entirely on motivation, build a system that makes good decisions easier. Keep your goals visible and your next action simple.",
//       "Consistency is not perfection. It is the decision to return and continue.",
//     ],
//   },
// ];
// const themes = {
//   light: {
//     background: "#FFFFFF",
//     foreground: "#FAFAF8",
//     text: "#292D29",
//     muted: "#92968F",
//     border: "#EAEAE5",
//     control: "#F2F2EE",
//   },
//   sepia: {
//     background: "#F5EDDF",
//     foreground: "#F9F3E9",
//     text: "#514333",
//     muted: "#927F67",
//     border: "#E6D9C5",
//     control: "#EDE2D0",
//   },
//   dark: {
//     background: "#202722",
//     foreground: "#252E28",
//     text: "#E8E8DF",
//     muted: "#A2AAA0",
//     border: "#39433B",
//     control: "#303A33",
//   },
// };

// const highlightColors: Record<HighlightColor, string> = {
//   yellow: "rgba(245, 204, 91, 0.52)",
//   green: "rgba(137, 183, 139, 0.48)",
//   pink: "rgba(231, 157, 173, 0.48)",
// };

// const highlightColorOptions: { id: HighlightColor; label: string; color: string }[] = [
//   { id: "yellow", label: "Yellow", color: "#F5CC5B" },
//   { id: "green", label: "Green", color: "#89B78B" },
//   { id: "pink", label: "Pink", color: "#E79DAD" },
// ];

// export default function ReaderPage() {
//   const params = useParams();
//   const router = useRouter();
//   const bookId = params.id as string;
//   const book = getBookById(bookId);
//   const totalPages = Math.max(book?.pages ?? 1, 1);

//   const [currentPage, setCurrentPage] = useState(1);
//   const [fontSize, setFontSize] = useState(19);
//   const [lineHeight, setLineHeight] = useState(1.9);
//   const [theme, setTheme] = useState<Theme>("sepia");
//   const [showSettings, setShowSettings] = useState(false);
//   const [showContents, setShowContents] = useState(false);
//   const [showMarks, setShowMarks] = useState(false);
//   const [focusMode, setFocusMode] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [bookmarks, setBookmarks] = useState<number[]>([]);
//   const [highlights, setHighlights] = useState<ReaderHighlight[]>([]);
//   const [selectedText, setSelectedText] = useState("");
//   const [selectionPosition, setSelectionPosition] = useState<{ x: number; y: number } | null>(null);
//   const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

// //   const [selectedText, setSelectedText] = useState("");
// // const [selectionPosition, setSelectionPosition] = useState<{
// //   x: number;
// //   y: number;
// // } | null>(null);

//   const colors = themes[theme];
//   const progress = Math.min(100, Math.round((currentPage / totalPages) * 100));
//   const contentIndex = Math.min(
//     Math.floor(((currentPage - 1) / totalPages) * readingContent.length),
//     readingContent.length - 1
//   );
//   const currentContent = readingContent[contentIndex];
//   const isBookmarked = bookmarks.includes(currentPage);
//   const pageHighlights = useMemo(
//     () => highlights.filter((item) => item.page === currentPage),
//     [highlights, currentPage]
//   );

//   // Restore reading position, bookmarks and highlights for this book.
//   useEffect(() => {
//     if (!book) return;

//     const record = getReadingRecords().find((item) => item.bookId === bookId);
//     if (record) {
//       setCurrentPage(Math.min(Math.max(record.currentPage || 1, 1), totalPages));
//       setLastSavedAt(record.updatedAt || null);
//     }
//  try {
//       const savedBookmarks = localStorage.getItem(`booknest-bookmarks-${bookId}`);
//       if (savedBookmarks) {
//         const parsed: unknown = JSON.parse(savedBookmarks);
//         if (Array.isArray(parsed)) {
//           setBookmarks(
//             parsed.filter(
//               (page): page is number =>
//                 Number.isInteger(page) && page >= 1 && page <= totalPages
//             )
//           );
//         }
//       }
//     } catch {
//       setBookmarks([]);
//     }

//     try {
//       const savedHighlights = localStorage.getItem(`booknest-highlights-${bookId}`);
//       if (savedHighlights) {
//         const parsed: unknown = JSON.parse(savedHighlights);
//         if (Array.isArray(parsed)) setHighlights(parsed as ReaderHighlight[]);
//       }
//     } catch {
//       setHighlights([]);
//     }

//     setIsLoaded(true);
//   }, [bookId, book, totalPages]);

//   // Persist reading position whenever the page changes.
//   useEffect(() => {
//     if (!book || !isLoaded) return;

//     const existingRecord = getReadingRecords().find((item) => item.bookId === bookId);
//     const updatedAt = new Date().toISOString();

//     saveReadingRecord({
//       bookId,
//       status: "reading",
//       currentPage,
//       progress,
//       startedAt: existingRecord?.startedAt ?? updatedAt,
//       updatedAt,
//     });
//     setLastSavedAt(updatedAt);
//   }, [bookId, book, currentPage, isLoaded, progress]);

//   useEffect(() => {
//     if (!isLoaded) return;
//     try {
//       localStorage.setItem(`booknest-bookmarks-${bookId}`, JSON.stringify(bookmarks));
//     } catch {
//       // Browser storage may be unavailable; keep the current session state.
//     }
//   }, [bookmarks, bookId, isLoaded]);

//   useEffect(() => {
//     if (!isLoaded) return;
//     try {
//       localStorage.setItem(`booknest-highlights-${bookId}`, JSON.stringify(highlights));
//     } catch {
//       // Browser storage may be unavailable; keep the current session state.
//     }
//   }, [highlights, bookId, isLoaded]);

//   const goToPage = useCallback(
//     (page: number) => {
//       const nextPage = Math.min(Math.max(page, 1), totalPages);
//       setCurrentPage(nextPage);
//       setSelectionPosition(null);
//       setSelectedText("");
//       window.getSelection()?.removeAllRanges();
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     },
//     [totalPages]
//   );

//   const toggleBookmark = () => {
//     setBookmarks((previous) =>
//       previous.includes(currentPage)
//         ? previous.filter((page) => page !== currentPage)
//         : [...previous, currentPage].sort((a, b) => a - b)
//     );
//   };

//   const clearSelectionToolbar = () => {
//     window.getSelection()?.removeAllRanges();
//     setSelectedText("");
//     setSelectionPosition(null);
//   };
  
//   const saveSelectedHighlight = (color: HighlightColor, note?: string) => {
//     const selected = getSelectionDetails();
//     if (!selected) {
//       clearSelectionToolbar();
//       return;
//     }

//     const newHighlight: ReaderHighlight = {
//       id: typeof crypto !== "undefined" && "randomUUID" in crypto
//         ? crypto.randomUUID()
//         : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
//       page: currentPage,
//       chapterIndex: contentIndex,
//       paragraphIndex: selected.paragraphIndex,
//       start: selected.start,
//       end: selected.end,
//       text: selected.text,
//       color,
//       note,
//     };

//     setHighlights((previous) => [...previous, newHighlight]);
//     clearSelectionToolbar();
//   };

//   const addNoteToHighlight = (highlightId: string) => {
//     const existing = highlights.find((item) => item.id === highlightId);
//     const note = window.prompt("Write a note for this passage:", existing?.note || "");
//     if (note === null) return;
//     setHighlights((previous) =>
//       previous.map((item) => item.id === highlightId ? { ...item, note: note.trim() || undefined } : item)
//     );
//   };

//   const addNoteToSelection = () => {
//     const note = window.prompt("Write a note for this passage:");
//     if (note === null || !note.trim()) return;
//     saveSelectedHighlight("yellow", note.trim());
//   };

//   const removeHighlight = (highlightId: string) => {
//     setHighlights((previous) => previous.filter((item) => item.id !== highlightId));
//   };

//   const jumpToHighlight = (item: ReaderHighlight) => {
//     goToPage(item.page);
//     setShowMarks(false);
//   };

//   const renderParagraph = (paragraph: string, paragraphIndex: number): ReactNode => {
//     const matching = highlights
//       .filter((item) => item.chapterIndex === contentIndex && item.paragraphIndex === paragraphIndex)
//       .sort((a, b) => a.start - b.start);

//     const segments: ReactNode[] = [];
//     let cursor = 0;

//     matching.forEach((item) => {
//       // Ignore stale or overlapping ranges instead of highlighting incorrect text.
//       if (
//         item.start < cursor ||
//         item.start < 0 ||
//         item.end > paragraph.length ||
//         paragraph.slice(item.start, item.end) !== item.text
//       ) return;

//       if (item.start > cursor) {
//         segments.push(<span key={`${item.id}-before`}>{paragraph.slice(cursor, item.start)}</span>);
//       }

//       segments.push(
//         <mark
//           key={item.id}
//           title={item.note || "Saved highlight"}
//           className="rounded-[2px] px-0.5"
//           style={{ backgroundColor: highlightColors[item.color], color: "inherit" }}
//         >
//           {item.text}
//         </mark>
//       );
//       cursor = item.end;
//     });

//     if (cursor < paragraph.length) {
//       segments.push(<span key="remaining">{paragraph.slice(cursor)}</span>);
//     }

//     return segments.length ? segments : paragraph;
//   };

//   if (!book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] px-6">
//         <div className="text-center">
//           <BookOpen size={38} className="mx-auto mb-4 text-[#315443]" />
//           <h1 className="font-serif text-3xl text-[#203B30]">Book not found</h1>
//           <p className="mt-2 text-sm text-[#899084]">This book may have been removed from your library.</p>
//           <button onClick={() => router.push("/library")} className="mt-6 rounded-full bg-[#203B30] px-6 py-3 text-sm text-white transition hover:bg-[#315443]">
//             Return to Library
//           </button>
//         </div>
//       </main>
//     );
//   }
//   return (
//     <main className="min-h-screen transition-colors duration-300" style={{ backgroundColor: colors.background, color: colors.text }}>
//       {/* Floating selection toolbar */}
//       {selectionPosition && selectedText && !focusMode && (
//         <div
//           className="fixed z-[120] flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-[#E8E1D5] bg-white p-2 text-[#203B30] shadow-xl"
//           style={{ left: selectionPosition.x, top: selectionPosition.y }}
//         >
//           <span className="px-2 text-[10px] font-semibold uppercase tracking-wide text-[#899084]">Mark</span>
//           {highlightColorOptions.map((option) => (
//             <button
//               key={option.id}
//               onMouseDown={(event) => event.preventDefault()}
//               onClick={() => saveSelectedHighlight(option.id)}
//               aria-label={`Highlight ${option.label}`}
//               title={`${option.label} highlight`}
//               className="h-7 w-7 rounded-full border border-black/10 transition hover:scale-110"
//               style={{ backgroundColor: option.color }}
//             />
//           ))}
//           <button onMouseDown={(event) => event.preventDefault()} onClick={addNoteToSelection} title="Add note" aria-label="Add note" className="ml-1 rounded-lg p-2 hover:bg-[#F2EFE7]">
//             <StickyNote size={16} />
//           </button>
//           <button onClick={clearSelectionToolbar} title="Close" aria-label="Close selection toolbar" className="rounded-lg p-2 text-[#899084] hover:bg-[#F2EFE7]">
//             <X size={15} />
//           </button>
//         </div>
//       )}

//       {/* Reader header */}
//       {!focusMode && (
//         <header className="sticky top-0 z-40 border-b backdrop-blur-md" style={{ backgroundColor: colors.background, borderColor: colors.border }}>
//           <div className="mx-auto grid h-[68px] max-w-6xl grid-cols-3 items-center px-4 sm:px-8">
//             <div className="flex justify-start">
//               <button onClick={() => router.push(`/books/${bookId}`)} aria-label="Back to book details" className="flex items-center gap-2 rounded-full p-2 text-sm transition-opacity hover:opacity-60">
//                 <ArrowLeft size={19} strokeWidth={1.7} />
//                 <span className="hidden sm:inline">Back to book</span>
//               </button>
//             </div>
//             <div className="min-w-0 text-center">
//               <p className="truncate font-serif text-[15px] font-semibold">{book.title}</p>
//               <p className="truncate text-[11px]" style={{ color: colors.muted }}>{book.author}</p>
//             </div>
//             <div className="flex justify-end gap-1">
//               <button onClick={() => setShowMarks(true)} aria-label="Open my reading marks" className="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 <Highlighter size={19} />
//                 {highlights.length > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#A77B45]" />}
//               </button>
//               <button onClick={toggleBookmark} aria-label={isBookmarked ? "Remove bookmark" : "Bookmark current page"} aria-pressed={isBookmarked} className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 {isBookmarked ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
//               </button>
//               <button onClick={() => setShowSettings((value) => !value)} aria-label="Reading settings" aria-expanded={showSettings} className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 <Settings2 size={19} />
//               </button>
//             </div>
//           </div>
//           <div className="h-[2px] w-full" style={{ backgroundColor: colors.control }}>
//             <div className="h-full bg-[#A77B45] transition-all duration-300" style={{ width: `${progress}%` }} />
//           </div>
//         </header>
//       )}
//  {/* Reading settings */}
//       {showSettings && !focusMode && (
//         <>
//           <button className="fixed inset-0 z-40 cursor-default" aria-label="Close settings" onClick={() => setShowSettings(false)} />
//           <div className="fixed right-4 top-20 z-50 w-[300px] max-w-[calc(100vw-2rem)] rounded-2xl border p-5 shadow-xl" style={{ backgroundColor: colors.foreground, borderColor: colors.border }}>
//             <div className="mb-5 flex items-center justify-between">
//               <h3 className="font-serif text-lg font-semibold">Reading settings</h3>
//               <button onClick={() => setShowSettings(false)} aria-label="Close settings" className="rounded-full p-2 transition hover:opacity-60"><X size={18} /></button>
//             </div>
//             <div className="mb-6">
//               <div className="mb-3 flex items-center gap-2"><Type size={15} /><span className="text-xs font-semibold uppercase tracking-wider">Font size</span></div>
//               <div className="flex items-center justify-between">
//                 <button onClick={() => setFontSize((size) => Math.max(14, size - 1))} disabled={fontSize <= 14} aria-label="Decrease font size" className="rounded-lg p-2 disabled:opacity-30" style={{ backgroundColor: colors.control }}><Minus size={17} /></button>
//                 <span className="text-sm font-medium">{fontSize}px</span>
//                 <button onClick={() => setFontSize((size) => Math.min(28, size + 1))} disabled={fontSize >= 28} aria-label="Increase font size" className="rounded-lg p-2 disabled:opacity-30" style={{ backgroundColor: colors.control }}><Plus size={17} /></button>
//               </div>
//             </div>
//             <div className="mb-6">
//               <p className="mb-3 text-xs font-semibold uppercase tracking-wider">Line spacing</p>
//               <div className="grid grid-cols-3 gap-2">
//                 {[1.6, 1.9, 2.2].map((value) => (
//                   <button key={value} onClick={() => setLineHeight(value)} className="rounded-lg border px-2 py-2 text-xs transition" style={{ borderColor: lineHeight === value ? "#A77B45" : colors.border, backgroundColor: lineHeight === value ? colors.control : "transparent" }}>
//                     {value === 1.6 ? "Compact" : value === 1.9 ? "Normal" : "Relaxed"}
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <p className="mb-3 text-xs font-semibold uppercase tracking-wider">Reading theme</p>
//               <div className="grid grid-cols-3 gap-2">
//                 {([{ id: "light", label: "Light", icon: Sun }, { id: "sepia", label: "Sepia", icon: BookOpen }, { id: "dark", label: "Dark", icon: Moon }] as const).map((item) => {
//                   const Icon = item.icon;
//                   return <button key={item.id} onClick={() => setTheme(item.id)} className="flex flex-col items-center gap-2 rounded-xl border p-3 text-xs transition" style={{ borderColor: theme === item.id ? "#A77B45" : colors.border, backgroundColor: theme === item.id ? colors.control : "transparent" }}><Icon size={18} />{item.label}</button>;
//                 })}
//               </div>
//             </div>
//             <button onClick={() => setShowSettings(false)} className="mt-6 w-full rounded-xl bg-[#203B30] py-3 text-sm font-medium text-white transition hover:bg-[#315443]">Done</button>
//           </div>
//         </>
//       )}
//         {/* Contents right-side drawer */}
//       {showContents && (
//         <div className="fixed inset-0 z-[100] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="contents-title">
//           <button className="absolute inset-0 bg-[#17231C]/35 backdrop-blur-[3px]" onClick={() => setShowContents(false)} aria-label="Close contents" />
//           <aside className="relative flex h-full w-full max-w-[420px] flex-col border-l border-[#E8E1D5] bg-[#FAF9F5] text-[#203B30] shadow-2xl animate-in slide-in-from-right duration-300">
//             <div className="border-b border-[#EAE5DC] px-7 pb-6 pt-8">
//               <div className="flex items-start justify-between">
//                 <div>
//                   <div className="mb-3 flex items-center gap-2"><span className="h-px w-6 bg-[#A77B45]" /><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A77B45]">Book navigation</p></div>
//                   <h2 id="contents-title" className="font-serif text-[27px] leading-tight">Contents</h2>
//                   <p className="mt-2 max-w-[280px] truncate text-xs text-[#899084]">{book.title}</p>
//                 </div>
//                 <button onClick={() => setShowContents(false)} className="rounded-full border border-[#E8E3D9] p-2.5 text-[#59645A] transition hover:bg-[#F0EDE5]" aria-label="Close contents"><X size={18} /></button>
//               </div>
//               <div className="mt-6 flex items-center justify-between text-[11px] text-[#899084]"><span>YOUR READING JOURNEY</span><span className="font-medium text-[#203B30]">{progress}% completed</span></div>
//               <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#EAE5DC]"><div className="h-full rounded-full bg-[#A77B45] transition-all" style={{ width: `${progress}%` }} /></div>
//             </div>
//             <div className="flex-1 overflow-y-auto px-5 py-6">
//               <p className="mb-4 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A0A096]">Chapters</p>
//               <div className="space-y-2">
//                 {readingContent.map((chapter, index) => {
//                   const chapterPage = Math.max(1, Math.floor((index / readingContent.length) * totalPages) + 1);
//                   const nextChapterPage = index === readingContent.length - 1 ? totalPages : Math.max(chapterPage, Math.floor(((index + 1) / readingContent.length) * totalPages));
//                   const isActive = contentIndex === index;
//                   return (
//                     <button key={chapter.chapter} onClick={() => { goToPage(chapterPage); setShowContents(false); }} className={`group flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${isActive ? "border-[#A77B45]/40 bg-[#F0EDE5] shadow-sm" : "border-transparent hover:border-[#EAE5DC] hover:bg-white"}`}>
//                       <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-serif text-sm ${isActive ? "bg-[#203B30] text-[#F8F5EC]" : "bg-[#EEECE5] text-[#899084]"}`}>{String(index + 1).padStart(2, "0")}</div>
//                       <div className="min-w-0 flex-1">
//                         <p className={`text-[10px] font-medium uppercase tracking-[0.12em] ${isActive ? "text-[#A77B45]" : "text-[#A0A096]"}`}>{chapter.chapter}</p>
//                         <h3 className={`mt-1 truncate font-serif text-base ${isActive ? "text-[#203B30]" : "text-[#59645A]"}`}>{chapter.title}</h3>
//                         <p className="mt-1 text-[10px] text-[#A0A096]">Pages {chapterPage}–{nextChapterPage}</p>
//                       </div>
//                       {isActive ? <span className="rounded-full bg-[#DCE7DD] px-2.5 py-1 text-[10px] font-semibold text-[#315443]">Reading</span> : <ChevronRight size={16} className="text-[#B4B3A9] transition-transform group-hover:translate-x-1" />}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//             <div className="border-t border-[#EAE5DC] px-7 py-5"><p className="text-center text-[11px] text-[#899084]">Take your time. Enjoy every page.</p></div>
//           </aside>
//         </div>
//       )}

//       {/* My Reading Marks drawer */}
//       {showMarks && (
//         <div className="fixed inset-0 z-[110] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="marks-title">
//           <button className="absolute inset-0 bg-[#17231C]/35 backdrop-blur-sm" onClick={() => setShowMarks(false)} aria-label="Close reading marks" />
//           <aside className="relative flex h-full w-full max-w-[440px] flex-col border-l border-[#E8E1D5] bg-[#FAF9F5] text-[#203B30] shadow-2xl animate-in slide-in-from-right duration-300">
//             <div className="flex items-center justify-between border-b border-[#EAE5DC] px-6 py-6">
//               <div>
//                 <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A77B45]">Your personal library</p>
//                 <h2 id="marks-title" className="mt-1 font-serif text-2xl">My Reading Marks</h2>
//                 <p className="mt-1 text-xs text-[#899084]">{highlights.length} highlights · {bookmarks.length} bookmarks</p>
//               </div>
//               <button onClick={() => setShowMarks(false)} className="rounded-full border border-[#E8E3D9] p-2.5 text-[#59645A] hover:bg-[#EEECE5]" aria-label="Close reading marks"><X size={18} /></button>
//             </div>
//             <div className="flex gap-2 border-b border-[#EAE5DC] px-6 py-3 text-[11px] text-[#899084]">
//               <span className="rounded-full bg-[#EEECE5] px-3 py-1.5">{highlights.length} Highlights & Notes</span>
//               <span className="rounded-full bg-[#EEECE5] px-3 py-1.5">{bookmarks.length} Bookmarks</span>
//             </div>
//             <div className="flex-1 space-y-4 overflow-y-auto p-5">
//               {highlights.length === 0 && bookmarks.length === 0 ? (
//                 <div className="flex h-full flex-col items-center justify-center px-6 text-center">
//                   <div className="mb-4 rounded-2xl bg-[#F0EDE5] p-4 text-[#A77B45]"><Highlighter size={28} /></div>
//                   <h3 className="font-serif text-xl text-[#203B30]">Your reading notes start here</h3>
//                   <p className="mt-2 max-w-[260px] text-xs leading-6 text-[#899084]">Select a passage while reading to save a highlight or personal note. You can also bookmark any page.</p>
//                 </div>
//               ) : (
//                 <>
//                   {bookmarks.map((page) => (
//                     <div key={`bookmark-${page}`} className="flex items-center justify-between rounded-xl border border-[#EAE5DC] bg-white p-4">
//                       <div className="flex items-center gap-3"><div className="rounded-lg bg-[#F0EDE5] p-2 text-[#A77B45]"><Bookmark size={16} /></div><div><p className="text-xs font-semibold text-[#203B30]">Bookmarked page {page}</p><p className="mt-1 text-[10px] text-[#899084]">{readingContent[Math.min(Math.floor(((page - 1) / totalPages) * readingContent.length), readingContent.length - 1)]?.title}</p></div></div>
//                       <div className="flex items-center gap-1">
//                         <button onClick={() => { goToPage(page); setShowMarks(false); }} className="rounded-lg px-3 py-2 text-xs font-semibold text-[#315443] hover:bg-[#F2EFE7]">Open</button>
//                         <button onClick={() => setBookmarks((previous) => previous.filter((item) => item !== page))} aria-label={`Remove bookmark for page ${page}`} className="rounded-lg p-2 text-[#899084] hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>
//                       </div>
//                     </div>
//                   ))}
//                   {highlights.map((item) => (
//                     <div key={item.id} className="rounded-xl border border-[#EAE5DC] bg-white p-4">
//                       <div className="mb-3 flex items-center justify-between gap-2">
//                         <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#A77B45]">{readingContent[item.chapterIndex]?.title || "Chapter"} · Page {item.page}</span>
//                         <div className="flex shrink-0 items-center gap-1">
//                           <button onClick={() => addNoteToHighlight(item.id)} aria-label="Add or edit note" className="rounded-lg p-2 text-[#899084] hover:bg-[#F2EFE7] hover:text-[#203B30]"><MessageSquareText size={15} /></button>
//                           <button onClick={() => removeHighlight(item.id)} aria-label="Delete highlight" className="rounded-lg p-2 text-[#899084] hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>
//                         </div>
//                       </div>
//                       <button onClick={() => jumpToHighlight(item)} className="block w-full text-left">
//                         <p className="rounded-md p-3 font-serif text-sm leading-7 text-[#514333]" style={{ backgroundColor: highlightColors[item.color] || highlightColors.yellow }}>“{item.text}”</p>
//                       </button>
//                       {item.note && <div className="mt-3 border-l-2 border-[#A77B45] pl-3"><p className="text-[10px] font-semibold uppercase tracking-wider text-[#A77B45]">Your note</p><p className="mt-1 whitespace-pre-wrap text-xs leading-5 text-[#59645A]">{item.note}</p></div>}
//                       <button onClick={() => jumpToHighlight(item)} className="mt-3 text-xs font-semibold text-[#315443] hover:text-[#A77B45]">Return to passage →</button>
//                     </div>
//                   ))}
//                 </>
//               )}
//             </div>
//           </aside>
//         </div>
//       )}

//  {/* Reading canvas */}
//       <section className="mx-auto max-w-5xl px-4 pb-28 pt-10 sm:px-8 sm:pt-14">
//         <div className="mx-auto mb-4 flex max-w-[760px] items-center justify-between px-1 text-[10px]" style={{ color: colors.muted }}>
//           <span className="flex items-center gap-1.5"><Clock3 size={12} /> Your place is saved automatically</span>
//           <span>{pageHighlights.length} marks on this page</span>
//         </div>
//         <article className="mx-auto max-w-[760px] rounded-sm border px-6 py-12 shadow-sm sm:px-16 sm:py-16 md:px-20 md:py-20" style={{ backgroundColor: colors.foreground, borderColor: colors.border, color: colors.text }}>
//           <div className="mb-14 text-center">
//             <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em]" style={{ color: colors.muted }}>{currentContent.chapter}</p>
//             <h1 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">{currentContent.title}</h1>
//             <div className="mx-auto mt-7 h-px w-12 bg-[#A77B45]" />
//           </div>
//           <div className="space-y-8 font-serif" style={{ fontSize: `${fontSize}px`, lineHeight }}>
//             {currentContent.paragraphs.map((paragraph, index) => (
//             //   <p
//             //     key={`${contentIndex}-${index}`}
//             //     data-paragraph-index={index}
//             //     onMouseUp={handleTextSelection}
//             //     onTouchEnd={() => window.setTimeout(handleTextSelection, 120)}
//             //     className={index === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-5xl first-letter:font-semibold first-letter:text-[#A77B45]" : ""}
//             //   >
//             //     {renderParagraph(paragraph, index)}
//             //   </p>

//             <p
//   key={`${contentIndex}-${index}`}
//   data-paragraph-index={index}
//   onMouseUp={handleTextSelection}
//   onTouchEnd={() => window.setTimeout(handleTextSelection, 120)}
//   className={
//     index === 0
//       ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-5xl first-letter:font-semibold first-letter:text-[#A77B45]"
//       : ""
//   }
// >
//   {renderParagraph(paragraph, index)}
// </p>
//             ))}
//           </div>
//           <div className="mt-20 flex items-center justify-center gap-3"><span className="h-px w-10" style={{ backgroundColor: colors.border }} /><span className="text-sm text-[#A77B45]">✦</span><span className="h-px w-10" style={{ backgroundColor: colors.border }} /></div>
//           <p className="mt-5 text-center font-serif text-xs" style={{ color: colors.muted }}>{currentPage}</p>
//         </article>
//         <div className="mx-auto mt-5 flex max-w-[760px] items-center justify-between px-1 text-[10px]" style={{ color: colors.muted }}>
//           <span>{lastSavedAt ? "Reading position saved" : "Saving your reading position"}</span>
//           <span>{progress}% completed</span>
//         </div>
//       </section>

//       {/* Bottom reader controls */}
//       {!focusMode && (
//         <footer className="sticky bottom-0 z-30 border-t backdrop-blur-md" style={{ backgroundColor: colors.background, borderColor: colors.border }}>
//           <div className="mx-auto flex h-[76px] max-w-5xl items-center justify-between gap-2 px-3 sm:px-8">
//             <div className="flex items-center gap-2">
//               <button onClick={() => setShowContents(true)} className="group inline-flex items-center gap-2 rounded-full border px-3 py-2.5 text-xs font-medium transition hover:shadow-sm sm:px-4 sm:text-sm" style={{ borderColor: colors.border, backgroundColor: colors.foreground, color: colors.text }}>
//                 <List size={17} className="text-[#A77B45]" /><span>Contents</span>
//               </button>
//               <button onClick={() => setShowMarks(true)} className="group inline-flex items-center gap-2 rounded-full border px-3 py-2.5 text-xs font-medium transition hover:shadow-sm sm:px-4 sm:text-sm" style={{ borderColor: colors.border, backgroundColor: colors.foreground, color: colors.text }}>
//                 <Highlighter size={16} className="text-[#A77B45]" /><span className="hidden sm:inline">My Marks</span><span className="rounded-full px-1.5 py-0.5 text-[10px]" style={{ backgroundColor: colors.control }}>{highlights.length + bookmarks.length}</span>
//               </button>
//             </div>
//             <div className="flex items-center gap-2 sm:gap-5">
//               <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage <= 1} aria-label="Previous page" className="rounded-full p-2 transition hover:bg-black/5 disabled:opacity-25"><ChevronLeft size={21} /></button>
//               <div className="min-w-[75px] text-center sm:min-w-[95px]"><p className="text-xs font-semibold">{currentPage} / {totalPages}</p><p className="mt-1 text-[10px]" style={{ color: colors.muted }}>{progress}% completed</p></div>
//               <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage >= totalPages} aria-label="Next page" className="rounded-full p-2 transition hover:bg-black/5 disabled:opacity-25"><ChevronRight size={21} /></button>
//             </div>
//             <button onClick={() => setFocusMode(true)} aria-label="Enter focus mode" className="flex items-center gap-2 rounded-full p-2 text-xs transition hover:bg-black/5"><Maximize2 size={17} /><span className="hidden sm:inline">Focus</span></button>
//           </div>
//         </footer>
//       )}

//       {/* Focus mode exit */}
//       {focusMode && (
//         <button onClick={() => setFocusMode(false)} className="fixed right-5 top-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm" style={{ backgroundColor: colors.foreground, borderColor: colors.border }} aria-label="Exit focus mode"><X size={19} /></button>
//       )}
//     </main>
//   );
// }


// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import type { ReactNode } from "react";
// import { useParams, useRouter } from "next/navigation";
// import {
//   ArrowLeft,
//   Bookmark,
//   BookmarkCheck,
//   ChevronLeft,
//   ChevronRight,
//   Settings2,
//   Sun,
//   Moon,
//   BookOpen,
//   Minus,
//   Plus,
//   List,
//   X,
//   Type,
//   Maximize2,
//   Highlighter,
//   StickyNote,
//   MessageSquareText,
//   Trash2,
//   Clock3,
// } from "lucide-react";

// import { getBookById } from "@/lib/books";
// import { getReadingRecords, saveReadingRecord } from "@/lib/reading";

// type Theme = "light" | "sepia" | "dark";
// type HighlightColor = "yellow" | "green" | "pink";
// type ReaderHighlight = {
//   id: string;
//   page: number;
//   chapterIndex: number;
//   paragraphIndex: number;
//   start: number;
//   end: number;
//   text: string;
//   color: HighlightColor;
//   note?: string;
// };

// const readingContent = [
//   {
//     chapter: "Chapter 01",
//     title: "The Beginning",
//     paragraphs: [
//       "Every meaningful journey begins with a small decision. It does not require a perfect plan, extraordinary circumstances, or an immediate transformation. Sometimes, all it takes is the willingness to begin.",
//       "We often underestimate the power of small actions because their results are not immediately visible. A single page may not change your understanding, just as one small decision may not change your life. But repeated consistently, these small actions become something much greater.",
//       "The important thing is to make progress without becoming overwhelmed by the distance ahead. Focus on what you can do today. Let tomorrow take care of itself.",
//     ],
//   },
//   {
//     chapter: "Chapter 02",
//     title: "Understanding Time",
//     paragraphs: [
//       "Time has a remarkable way of changing the value of our decisions. What appears insignificant today can become meaningful through patience and consistency.",
//       "The ability to think beyond the present moment is one of the most valuable skills a person can develop. It allows us to make choices based on where we want to go, rather than where we happen to be.",
//       "Small improvements, repeated over time, create lasting change.",
//     ],
//   },
//   {
//     chapter: "Chapter 03",
//     title: "Building Better Habits",
//     paragraphs: [
//       "The things we do repeatedly shape our everyday lives. Our habits influence how we spend our time, how we think, and what we eventually achieve.",
//       "Rather than depending entirely on motivation, build a system that makes good decisions easier. Keep your goals visible and your next action simple.",
//       "Consistency is not perfection. It is the decision to return and continue.",
//     ],
//   },
// ];
// const themes = {
//   light: {
//     background: "#FFFFFF",
//     foreground: "#FAFAF8",
//     text: "#292D29",
//     muted: "#92968F",
//     border: "#EAEAE5",
//     control: "#F2F2EE",
//   },
//   sepia: {
//     background: "#F5EDDF",
//     foreground: "#F9F3E9",
//     text: "#514333",
//     muted: "#927F67",
//     border: "#E6D9C5",
//     control: "#EDE2D0",
//   },
//   dark: {
//     background: "#202722",
//     foreground: "#252E28",
//     text: "#E8E8DF",
//     muted: "#A2AAA0",
//     border: "#39433B",
//     control: "#303A33",
//   },
// };

// const highlightColors: Record<HighlightColor, string> = {
//   yellow: "rgba(245, 204, 91, 0.52)",
//   green: "rgba(137, 183, 139, 0.48)",
//   pink: "rgba(231, 157, 173, 0.48)",
// };

// const highlightColorOptions: { id: HighlightColor; label: string; color: string }[] = [
//   { id: "yellow", label: "Yellow", color: "#F5CC5B" },
//   { id: "green", label: "Green", color: "#89B78B" },
//   { id: "pink", label: "Pink", color: "#E79DAD" },
// ];

// export default function ReaderPage() {
//   const params = useParams();
//   const router = useRouter();
//   const bookId = params.id as string;
//   const book = getBookById(bookId);
//   const totalPages = Math.max(book?.pages ?? 1, 1);

//   const [currentPage, setCurrentPage] = useState(1);
//   const [fontSize, setFontSize] = useState(19);
//   const [lineHeight, setLineHeight] = useState(1.9);
//   const [theme, setTheme] = useState<Theme>("sepia");
//   const [showSettings, setShowSettings] = useState(false);
//   const [showContents, setShowContents] = useState(false);
//   const [showMarks, setShowMarks] = useState(false);
//   const [focusMode, setFocusMode] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [bookmarks, setBookmarks] = useState<number[]>([]);
//   const [highlights, setHighlights] = useState<ReaderHighlight[]>([]);
//   const [selectedText, setSelectedText] = useState("");
//   const [selectionPosition, setSelectionPosition] = useState<{ x: number; y: number } | null>(null);
//   const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

// //   const [selectedText, setSelectedText] = useState("");
// // const [selectionPosition, setSelectionPosition] = useState<{
// //   x: number;
// //   y: number;
// // } | null>(null);

//   const colors = themes[theme];
//   const progress = Math.min(100, Math.round((currentPage / totalPages) * 100));
//   const contentIndex = Math.min(
//     Math.floor(((currentPage - 1) / totalPages) * readingContent.length),
//     readingContent.length - 1
//   );
//   const currentContent = readingContent[contentIndex];
//   const isBookmarked = bookmarks.includes(currentPage);
//   const pageHighlights = useMemo(
//     () => highlights.filter((item) => item.page === currentPage),
//     [highlights, currentPage]
//   );
//    // Restore reading position, bookmarks and highlights for this book.
//   useEffect(() => {
//     if (!book) return;

//     const record = getReadingRecords().find((item) => item.bookId === bookId);
//     if (record) {
//       setCurrentPage(Math.min(Math.max(record.currentPage || 1, 1), totalPages));
//       setLastSavedAt(record.updatedAt || null);
//     }
//  try {
//       const savedBookmarks = localStorage.getItem(`booknest-bookmarks-${bookId}`);
//       if (savedBookmarks) {
//         const parsed: unknown = JSON.parse(savedBookmarks);
//         if (Array.isArray(parsed)) {
//           setBookmarks(
//             parsed.filter(
//               (page): page is number =>
//                 Number.isInteger(page) && page >= 1 && page <= totalPages
//             )
//           );
//         }
//       }
//     } catch {
//       setBookmarks([]);
//     }

//      try {
//       const savedHighlights = localStorage.getItem(`booknest-highlights-${bookId}`);
//       if (savedHighlights) {
//         const parsed: unknown = JSON.parse(savedHighlights);
//         if (Array.isArray(parsed)) setHighlights(parsed as ReaderHighlight[]);
//       }
//     } catch {
//       setHighlights([]);
//     }

//     setIsLoaded(true);
//   }, [bookId, book, totalPages]);

//   // Persist reading position whenever the page changes.
//   useEffect(() => {
//     if (!book || !isLoaded) return;

//     const existingRecord = getReadingRecords().find((item) => item.bookId === bookId);
//     const updatedAt = new Date().toISOString();

//     saveReadingRecord({
//       bookId,
//       status: "reading",
//       currentPage,
//       progress,
//       startedAt: existingRecord?.startedAt ?? updatedAt,
//       updatedAt,
//     });
//     setLastSavedAt(updatedAt);
//   }, [bookId, book, currentPage, isLoaded, progress]);

//   useEffect(() => {
//     if (!isLoaded) return;
//     try {
//       localStorage.setItem(`booknest-bookmarks-${bookId}`, JSON.stringify(bookmarks));
//     } catch {
//       // Browser storage may be unavailable; keep the current session state.
//     }
//   }, [bookmarks, bookId, isLoaded]);

//   useEffect(() => {
//     if (!isLoaded) return;
//     try {
//       localStorage.setItem(`booknest-highlights-${bookId}`, JSON.stringify(highlights));
//     } catch {
//       // Browser storage may be unavailable; keep the current session state.
//     }
//   }, [highlights, bookId, isLoaded]);

//   const goToPage = useCallback(
//     (page: number) => {
//       const nextPage = Math.min(Math.max(page, 1), totalPages);
//       setCurrentPage(nextPage);
//       setSelectionPosition(null);
//       setSelectedText("");
//       window.getSelection()?.removeAllRanges();
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     },
//     [totalPages]
//   );
//    const toggleBookmark = () => {
//     setBookmarks((previous) =>
//       previous.includes(currentPage)
//         ? previous.filter((page) => page !== currentPage)
//         : [...previous, currentPage].sort((a, b) => a - b)
//     );
//   };

//   const clearSelectionToolbar = () => {
//     window.getSelection()?.removeAllRanges();
//     setSelectedText("");
//     setSelectionPosition(null);
//   };
  
//   type SelectionDetails = {
//     paragraphIndex: number;
//     start: number;
//     end: number;
//     text: string;
//   };

//   const getSelectionDetails = (): SelectionDetails | null => {
//     const selection = window.getSelection();

//     if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
//       return null;
//     }

//     const range = selection.getRangeAt(0);

//     const getElement = (node: Node): Element | null =>
//       node.nodeType === Node.ELEMENT_NODE
//         ? (node as Element)
//         : node.parentElement;

//     const startParagraph = getElement(range.startContainer)?.closest(
//       "[data-paragraph-index]"
//     );
//     const endParagraph = getElement(range.endContainer)?.closest(
//       "[data-paragraph-index]"
//     );
//     // Highlights are intentionally limited to one paragraph at a time.
//     if (!startParagraph || startParagraph !== endParagraph) {
//       return null;
//     }

//     const paragraphIndex = Number(
//       startParagraph.getAttribute("data-paragraph-index")
//     );

//     if (!Number.isInteger(paragraphIndex)) return null;

//     const text = range.toString();
//     if (!text.trim()) return null;

//     // Calculate offsets against the paragraph's complete text, including
//     // text wrapped in existing <mark> and <span> elements.
//     const prefixRange = document.createRange();
//     prefixRange.selectNodeContents(startParagraph);
//     prefixRange.setEnd(range.startContainer, range.startOffset);

//     const start = prefixRange.toString().length;
//     const end = start + text.length;
//     const paragraphText = startParagraph.textContent || "";

//     if (paragraphText.slice(start, end) !== text) return null;

//     return { paragraphIndex, start, end, text };
//   };
//  const handleTextSelection = () => {
//     const selected = getSelectionDetails();

//     if (!selected) {
//       setSelectedText("");
//       setSelectionPosition(null);
//       return;
//     }

//     const selection = window.getSelection();
//     if (!selection || selection.rangeCount === 0) return;

//     const rect = selection.getRangeAt(0).getBoundingClientRect();

//     setSelectedText(selected.text);
//     setSelectionPosition({
//       x: Math.min(
//         Math.max(rect.left + rect.width / 2, 145),
//         window.innerWidth - 145
//       ),
//       y: Math.max(rect.top - 66, 12),
//     });
//   };
// const saveSelectedHighlight = (color: HighlightColor, note?: string) => {
//     const selected = getSelectionDetails();
//     if (!selected) {
//       clearSelectionToolbar();
//       return;
//     }

//     const newHighlight: ReaderHighlight = {
//       id: typeof crypto !== "undefined" && "randomUUID" in crypto
//         ? crypto.randomUUID()
//         : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
//       page: currentPage,
//       chapterIndex: contentIndex,
//       paragraphIndex: selected.paragraphIndex,
//       start: selected.start,
//       end: selected.end,
//       text: selected.text,
//       color,
//       note,
//     };

//     setHighlights((previous) => [...previous, newHighlight]);
//     clearSelectionToolbar();
//   };
//    const addNoteToHighlight = (highlightId: string) => {
//     const existing = highlights.find((item) => item.id === highlightId);
//     const note = window.prompt("Write a note for this passage:", existing?.note || "");
//     if (note === null) return;
//     setHighlights((previous) =>
//       previous.map((item) => item.id === highlightId ? { ...item, note: note.trim() || undefined } : item)
//     );
//   };

//   const addNoteToSelection = () => {
//     const note = window.prompt("Write a note for this passage:");
//     if (note === null || !note.trim()) return;
//     saveSelectedHighlight("yellow", note.trim());
//   };

//   const removeHighlight = (highlightId: string) => {
//     setHighlights((previous) => previous.filter((item) => item.id !== highlightId));
//   };

//   const jumpToHighlight = (item: ReaderHighlight) => {
//     goToPage(item.page);
//     setShowMarks(false);
//   };
// const renderParagraph = (paragraph: string, paragraphIndex: number): ReactNode => {
//     const matching = highlights
//       .filter(
//         (item) =>
//           item.page === currentPage &&
//           item.chapterIndex === contentIndex &&
//           item.paragraphIndex === paragraphIndex
//       )
//       .sort((a, b) => a.start - b.start);

//     const segments: ReactNode[] = [];
//     let cursor = 0;

//     matching.forEach((item) => {
//       // Ignore stale or overlapping ranges instead of highlighting incorrect text.
//       if (
//         item.start < cursor ||
//         item.start < 0 ||
//         item.end > paragraph.length ||
//         paragraph.slice(item.start, item.end) !== item.text
//       ) return;

//       if (item.start > cursor) {
//         segments.push(<span key={`${item.id}-before`}>{paragraph.slice(cursor, item.start)}</span>);
//       }
//  segments.push(
//         <mark
//           key={item.id}
//           title={item.note || "Saved highlight"}
//           className="rounded-[2px] px-0.5"
//           style={{ backgroundColor: highlightColors[item.color], color: "inherit" }}
//         >
//           {item.text}
//         </mark>
//       );
//       cursor = item.end;
//     });

//     if (cursor < paragraph.length) {
//       segments.push(<span key="remaining">{paragraph.slice(cursor)}</span>);
//     }

//     return segments.length ? segments : paragraph;
//   };
// if (!book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] px-6">
//         <div className="text-center">
//           <BookOpen size={38} className="mx-auto mb-4 text-[#315443]" />
//           <h1 className="font-serif text-3xl text-[#203B30]">Book not found</h1>
//           <p className="mt-2 text-sm text-[#899084]">This book may have been removed from your library.</p>
//           <button onClick={() => router.push("/library")} className="mt-6 rounded-full bg-[#203B30] px-6 py-3 text-sm text-white transition hover:bg-[#315443]">
//             Return to Library
//           </button>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen transition-colors duration-300" style={{ backgroundColor: colors.background, color: colors.text }}>
// {/* ===== */}
//         <div className="flex items-center justify-end gap-1 sm:gap-2">

//   <button
//     onClick={() => setShowContents(true)}
//     title="Table of Contents"
//     aria-label="Open contents"
//     className="flex h-9 items-center gap-2 rounded-full px-2.5 text-xs transition hover:bg-black/5 sm:px-3"
//   >
//     <List size={18} />
//     <span className="hidden lg:inline">Contents</span>
//   </button>

//   <button
//     onClick={() => setShowMarks(true)}
//     title="My Reading Marks"
//     aria-label="Open reading marks"
//     className="relative flex h-9 items-center gap-2 rounded-full px-2.5 text-xs transition hover:bg-black/5 sm:px-3"
//   >
//     <Highlighter size={18} />
//     <span className="hidden lg:inline">My Marks</span>

//     {highlights.length + bookmarks.length > 0 && (
//       <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A77B45] px-1 text-[9px] text-white">
//         {highlights.length + bookmarks.length}
//       </span>
//     )}
//   </button>

//   <button
//     onClick={toggleBookmark}
//     aria-label={isBookmarked ? "Remove bookmark" : "Bookmark page"}
//     className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-black/5"
//   >
//     {isBookmarked ? (
//       <BookmarkCheck size={18} />
//     ) : (
//       <Bookmark size={18} />
//     )}
//   </button>

//   <button
//     onClick={() => setShowSettings((value) => !value)}
//     aria-label="Reading settings"
//     className="flex h-9 w-9 items-center justify-center rounded-full transition hover:bg-black/5"
//   >
//     <Settings2 size={18} />
//   </button>

//   <button
//     onClick={() => setFocusMode(true)}
//     title="Focus mode"
//     aria-label="Enter focus mode"
//     className="ml-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#203B30] text-white transition hover:bg-[#315443]"
//   >
//     <Maximize2 size={16} />
//   </button>

// </div>


// {/* ====== */}
//       {/* Floating selection toolbar */}
//       {selectionPosition && selectedText && !focusMode && (
//         <div
//           className="fixed z-[120] flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-[#E8E1D5] bg-white p-2 text-[#203B30] shadow-xl"
//           style={{ left: selectionPosition.x, top: selectionPosition.y }}
//         >
//           <span className="px-2 text-[10px] font-semibold uppercase tracking-wide text-[#899084]">Mark</span>
//           {highlightColorOptions.map((option) => (
//             <button
//               key={option.id}
//               onMouseDown={(event) => event.preventDefault()}
//               onClick={() => saveSelectedHighlight(option.id)}
//               aria-label={`Highlight ${option.label}`}
//               title={`${option.label} highlight`}
//               className="h-7 w-7 rounded-full border border-black/10 transition hover:scale-110"
//               style={{ backgroundColor: option.color }}
//             />
//           ))}
//           <button onMouseDown={(event) => event.preventDefault()} onClick={addNoteToSelection} title="Add note" aria-label="Add note" className="ml-1 rounded-lg p-2 hover:bg-[#F2EFE7]">
//             <StickyNote size={16} />
//           </button>
//           <button onClick={clearSelectionToolbar} title="Close" aria-label="Close selection toolbar" className="rounded-lg p-2 text-[#899084] hover:bg-[#F2EFE7]">
//             <X size={15} />
//           </button>
//         </div>
//       )}

//       {/* Reader header */}
//       {!focusMode && (
//         <header className="sticky top-0 z-40 border-b backdrop-blur-md" style={{ backgroundColor: colors.background, borderColor: colors.border }}>
//           <div className="mx-auto grid h-[68px] max-w-6xl grid-cols-3 items-center px-4 sm:px-8">
//             <div className="flex justify-start">
//               <button onClick={() => router.push(`/books/${bookId}`)} aria-label="Back to book details" className="flex items-center gap-2 rounded-full p-2 text-sm transition-opacity hover:opacity-60">
//                 <ArrowLeft size={19} strokeWidth={1.7} />
//                 <span className="hidden sm:inline">Back to book</span>
//               </button>
//             </div>
//             <div className="min-w-0 text-center">
//               <p className="truncate font-serif text-[15px] font-semibold">{book.title}</p>
//               <p className="truncate text-[11px]" style={{ color: colors.muted }}>{book.author}</p>
//             </div>
//             <div className="flex justify-end gap-1">
//               <button onClick={() => setShowMarks(true)} aria-label="Open my reading marks" className="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 <Highlighter size={19} />
//                 {highlights.length > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#A77B45]" />}
//               </button>
//               <button onClick={toggleBookmark} aria-label={isBookmarked ? "Remove bookmark" : "Bookmark current page"} aria-pressed={isBookmarked} className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 {isBookmarked ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
//               </button>
//               <button onClick={() => setShowSettings((value) => !value)} aria-label="Reading settings" aria-expanded={showSettings} className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 <Settings2 size={19} />
//               </button>
//             </div>
//           </div>
//           <div className="h-[2px] w-full" style={{ backgroundColor: colors.control }}>
//             <div className="h-full bg-[#A77B45] transition-all duration-300" style={{ width: `${progress}%` }} />
//           </div>
//         </header>
//       )}
//       {/* Reading settings */}
//       {showSettings && !focusMode && (
//         <>
//           <button className="fixed inset-0 z-40 cursor-default" aria-label="Close settings" onClick={() => setShowSettings(false)} />
//           <div className="fixed right-4 top-20 z-50 w-[300px] max-w-[calc(100vw-2rem)] rounded-2xl border p-5 shadow-xl" style={{ backgroundColor: colors.foreground, borderColor: colors.border }}>
//             <div className="mb-5 flex items-center justify-between">
//               <h3 className="font-serif text-lg font-semibold">Reading settings</h3>
//               <button onClick={() => setShowSettings(false)} aria-label="Close settings" className="rounded-full p-2 transition hover:opacity-60"><X size={18} /></button>
//             </div>
//             <div className="mb-6">
//               <div className="mb-3 flex items-center gap-2"><Type size={15} /><span className="text-xs font-semibold uppercase tracking-wider">Font size</span></div>
//               <div className="flex items-center justify-between">
//                 <button onClick={() => setFontSize((size) => Math.max(14, size - 1))} disabled={fontSize <= 14} aria-label="Decrease font size" className="rounded-lg p-2 disabled:opacity-30" style={{ backgroundColor: colors.control }}><Minus size={17} /></button>
//                 <span className="text-sm font-medium">{fontSize}px</span>
//                 <button onClick={() => setFontSize((size) => Math.min(28, size + 1))} disabled={fontSize >= 28} aria-label="Increase font size" className="rounded-lg p-2 disabled:opacity-30" style={{ backgroundColor: colors.control }}><Plus size={17} /></button>
//               </div>
//             </div>
//             <div className="mb-6">
//               <p className="mb-3 text-xs font-semibold uppercase tracking-wider">Line spacing</p>
//               <div className="grid grid-cols-3 gap-2">
//                 {[1.6, 1.9, 2.2].map((value) => (
//                   <button key={value} onClick={() => setLineHeight(value)} className="rounded-lg border px-2 py-2 text-xs transition" style={{ borderColor: lineHeight === value ? "#A77B45" : colors.border, backgroundColor: lineHeight === value ? colors.control : "transparent" }}>
//                     {value === 1.6 ? "Compact" : value === 1.9 ? "Normal" : "Relaxed"}
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <p className="mb-3 text-xs font-semibold uppercase tracking-wider">Reading theme</p>
//               <div className="grid grid-cols-3 gap-2">
//                 {([{ id: "light", label: "Light", icon: Sun }, { id: "sepia", label: "Sepia", icon: BookOpen }, { id: "dark", label: "Dark", icon: Moon }] as const).map((item) => {
//                   const Icon = item.icon;
//                   return <button key={item.id} onClick={() => setTheme(item.id)} className="flex flex-col items-center gap-2 rounded-xl border p-3 text-xs transition" style={{ borderColor: theme === item.id ? "#A77B45" : colors.border, backgroundColor: theme === item.id ? colors.control : "transparent" }}><Icon size={18} />{item.label}</button>;
//                 })}
//               </div>
//             </div>
//             <button onClick={() => setShowSettings(false)} className="mt-6 w-full rounded-xl bg-[#203B30] py-3 text-sm font-medium text-white transition hover:bg-[#315443]">Done</button>
//           </div>
//         </>
//       )}
//         {/* Contents right-side drawer */}
//       {showContents && (
//         <div className="fixed inset-0 z-[100] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="contents-title">
//           <button className="absolute inset-0 bg-[#17231C]/35 backdrop-blur-[3px]" onClick={() => setShowContents(false)} aria-label="Close contents" />
//           <aside className="relative flex h-full w-full max-w-[420px] flex-col border-l border-[#E8E1D5] bg-[#FAF9F5] text-[#203B30] shadow-2xl animate-in slide-in-from-right duration-300">
//             <div className="border-b border-[#EAE5DC] px-7 pb-6 pt-8">
//               <div className="flex items-start justify-between">
//                 <div>
//                   <div className="mb-3 flex items-center gap-2"><span className="h-px w-6 bg-[#A77B45]" /><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A77B45]">Book navigation</p></div>
//                   <h2 id="contents-title" className="font-serif text-[27px] leading-tight">Contents</h2>
//                   <p className="mt-2 max-w-[280px] truncate text-xs text-[#899084]">{book.title}</p>
//                 </div>
//                 <button onClick={() => setShowContents(false)} className="rounded-full border border-[#E8E3D9] p-2.5 text-[#59645A] transition hover:bg-[#F0EDE5]" aria-label="Close contents"><X size={18} /></button>
//               </div>
//               <div className="mt-6 flex items-center justify-between text-[11px] text-[#899084]"><span>YOUR READING JOURNEY</span><span className="font-medium text-[#203B30]">{progress}% completed</span></div>
//               <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#EAE5DC]"><div className="h-full rounded-full bg-[#A77B45] transition-all" style={{ width: `${progress}%` }} /></div>
//             </div>
//             <div className="flex-1 overflow-y-auto px-5 py-6">
//               <p className="mb-4 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A0A096]">Chapters</p>
//               <div className="space-y-2">
//                 {readingContent.map((chapter, index) => {
//                   const chapterPage = Math.max(1, Math.floor((index / readingContent.length) * totalPages) + 1);
//                   const nextChapterPage = index === readingContent.length - 1 ? totalPages : Math.max(chapterPage, Math.floor(((index + 1) / readingContent.length) * totalPages));
//                   const isActive = contentIndex === index;
//                   return (
//                     <button key={chapter.chapter} onClick={() => { goToPage(chapterPage); setShowContents(false); }} className={`group flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${isActive ? "border-[#A77B45]/40 bg-[#F0EDE5] shadow-sm" : "border-transparent hover:border-[#EAE5DC] hover:bg-white"}`}>
//                       <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-serif text-sm ${isActive ? "bg-[#203B30] text-[#F8F5EC]" : "bg-[#EEECE5] text-[#899084]"}`}>{String(index + 1).padStart(2, "0")}</div>
//                       <div className="min-w-0 flex-1">
//                         <p className={`text-[10px] font-medium uppercase tracking-[0.12em] ${isActive ? "text-[#A77B45]" : "text-[#A0A096]"}`}>{chapter.chapter}</p>
//                         <h3 className={`mt-1 truncate font-serif text-base ${isActive ? "text-[#203B30]" : "text-[#59645A]"}`}>{chapter.title}</h3>
//                         <p className="mt-1 text-[10px] text-[#A0A096]">Pages {chapterPage}–{nextChapterPage}</p>
//                       </div>
//                       {isActive ? <span className="rounded-full bg-[#DCE7DD] px-2.5 py-1 text-[10px] font-semibold text-[#315443]">Reading</span> : <ChevronRight size={16} className="text-[#B4B3A9] transition-transform group-hover:translate-x-1" />}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//             <div className="border-t border-[#EAE5DC] px-7 py-5"><p className="text-center text-[11px] text-[#899084]">Take your time. Enjoy every page.</p></div>
//           </aside>
//         </div>
//       )}
//   {/* My Reading Marks drawer */}
//       {showMarks && (
//         <div className="fixed inset-0 z-[110] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="marks-title">
//           <button className="absolute inset-0 bg-[#17231C]/35 backdrop-blur-sm" onClick={() => setShowMarks(false)} aria-label="Close reading marks" />
//           <aside className="relative flex h-full w-full max-w-[440px] flex-col border-l border-[#E8E1D5] bg-[#FAF9F5] text-[#203B30] shadow-2xl animate-in slide-in-from-right duration-300">
//             <div className="flex items-center justify-between border-b border-[#EAE5DC] px-6 py-6">
//               <div>
//                 <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A77B45]">Your personal library</p>
//                 <h2 id="marks-title" className="mt-1 font-serif text-2xl">My Reading Marks</h2>
//                 <p className="mt-1 text-xs text-[#899084]">{highlights.length} highlights · {bookmarks.length} bookmarks</p>
//               </div>
//               <button onClick={() => setShowMarks(false)} className="rounded-full border border-[#E8E3D9] p-2.5 text-[#59645A] hover:bg-[#EEECE5]" aria-label="Close reading marks"><X size={18} /></button>
//             </div>
//             <div className="flex gap-2 border-b border-[#EAE5DC] px-6 py-3 text-[11px] text-[#899084]">
//               <span className="rounded-full bg-[#EEECE5] px-3 py-1.5">{highlights.length} Highlights & Notes</span>
//               <span className="rounded-full bg-[#EEECE5] px-3 py-1.5">{bookmarks.length} Bookmarks</span>
//             </div>
//             <div className="flex-1 space-y-4 overflow-y-auto p-5">
//               {highlights.length === 0 && bookmarks.length === 0 ? (
//                 <div className="flex h-full flex-col items-center justify-center px-6 text-center">
//                   <div className="mb-4 rounded-2xl bg-[#F0EDE5] p-4 text-[#A77B45]"><Highlighter size={28} /></div>
//                   <h3 className="font-serif text-xl text-[#203B30]">Your reading notes start here</h3>
//                   <p className="mt-2 max-w-[260px] text-xs leading-6 text-[#899084]">Select a passage while reading to save a highlight or personal note. You can also bookmark any page.</p>
//                 </div>
//               ) : (
//                 <>
//                   {bookmarks.map((page) => (
//                     <div key={`bookmark-${page}`} className="flex items-center justify-between rounded-xl border border-[#EAE5DC] bg-white p-4">
//                       <div className="flex items-center gap-3"><div className="rounded-lg bg-[#F0EDE5] p-2 text-[#A77B45]"><Bookmark size={16} /></div><div><p className="text-xs font-semibold text-[#203B30]">Bookmarked page {page}</p><p className="mt-1 text-[10px] text-[#899084]">{readingContent[Math.min(Math.floor(((page - 1) / totalPages) * readingContent.length), readingContent.length - 1)]?.title}</p></div></div>
//                       <div className="flex items-center gap-1">
//                         <button onClick={() => { goToPage(page); setShowMarks(false); }} className="rounded-lg px-3 py-2 text-xs font-semibold text-[#315443] hover:bg-[#F2EFE7]">Open</button>
//                         <button onClick={() => setBookmarks((previous) => previous.filter((item) => item !== page))} aria-label={`Remove bookmark for page ${page}`} className="rounded-lg p-2 text-[#899084] hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>
//                       </div>
//                     </div>
//                   ))}
//                   {highlights.map((item) => (
//                     <div key={item.id} className="rounded-xl border border-[#EAE5DC] bg-white p-4">
//                       <div className="mb-3 flex items-center justify-between gap-2">
//                         <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#A77B45]">{readingContent[item.chapterIndex]?.title || "Chapter"} · Page {item.page}</span>
//                         <div className="flex shrink-0 items-center gap-1">
//                           <button onClick={() => addNoteToHighlight(item.id)} aria-label="Add or edit note" className="rounded-lg p-2 text-[#899084] hover:bg-[#F2EFE7] hover:text-[#203B30]"><MessageSquareText size={15} /></button>
//                           <button onClick={() => removeHighlight(item.id)} aria-label="Delete highlight" className="rounded-lg p-2 text-[#899084] hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>
//                         </div>
//                       </div>
//                       <button onClick={() => jumpToHighlight(item)} className="block w-full text-left">
//                         <p className="rounded-md p-3 font-serif text-sm leading-7 text-[#514333]" style={{ backgroundColor: highlightColors[item.color] || highlightColors.yellow }}>“{item.text}”</p>
//                       </button>
//                       {item.note && <div className="mt-3 border-l-2 border-[#A77B45] pl-3"><p className="text-[10px] font-semibold uppercase tracking-wider text-[#A77B45]">Your note</p><p className="mt-1 whitespace-pre-wrap text-xs leading-5 text-[#59645A]">{item.note}</p></div>}
//                       <button onClick={() => jumpToHighlight(item)} className="mt-3 text-xs font-semibold text-[#315443] hover:text-[#A77B45]">Return to passage →</button>
//                     </div>
//                   ))}
//                 </>
//               )}
//             </div>
//           </aside>
//         </div>
//       )}
// {/* Reading canvas */}
//       <section className="mx-auto max-w-5xl px-4 pb-28 pt-10 sm:px-8 sm:pt-14">
//         <div className="mx-auto mb-4 flex max-w-[760px] items-center justify-between px-1 text-[10px]" style={{ color: colors.muted }}>
//           <span className="flex items-center gap-1.5"><Clock3 size={12} /> Your place is saved automatically</span>
//           <span>{pageHighlights.length} marks on this page</span>
//         </div>
//         <article className="mx-auto max-w-[760px] rounded-sm border px-6 py-12 shadow-sm sm:px-16 sm:py-16 md:px-20 md:py-20" style={{ backgroundColor: colors.foreground, borderColor: colors.border, color: colors.text }}>
//           <div className="mb-14 text-center">
//             <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em]" style={{ color: colors.muted }}>{currentContent.chapter}</p>
//             <h1 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">{currentContent.title}</h1>
//             <div className="mx-auto mt-7 h-px w-12 bg-[#A77B45]" />
//           </div>
//           <div className="space-y-8 font-serif" style={{ fontSize: `${fontSize}px`, lineHeight }}>
//             {currentContent.paragraphs.map((paragraph, index) => (
           
//             <p
//   key={`${contentIndex}-${index}`}
//   data-paragraph-index={index}
//   onMouseUp={handleTextSelection}
//   onTouchEnd={() => window.setTimeout(handleTextSelection, 120)}
//   className={
//     index === 0
//       ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-5xl first-letter:font-semibold first-letter:text-[#A77B45]"
//       : ""
//   }
// >
//   {renderParagraph(paragraph, index)}
// </p>
//             ))}
//           </div>
//           <div className="mt-20 flex items-center justify-center gap-3"><span className="h-px w-10" style={{ backgroundColor: colors.border }} /><span className="text-sm text-[#A77B45]">✦</span><span className="h-px w-10" style={{ backgroundColor: colors.border }} /></div>
//           <p className="mt-5 text-center font-serif text-xs" style={{ color: colors.muted }}>{currentPage}</p>
//         </article>
//         <div className="mx-auto mt-5 flex max-w-[760px] items-center justify-between px-1 text-[10px]" style={{ color: colors.muted }}>
//           <span>{lastSavedAt ? "Reading position saved" : "Saving your reading position"}</span>
//           <span>{progress}% completed</span>
//         </div>
//       </section>

//       {/* Bottom reader controls */}
//       {!focusMode && (
//         // <footer className="sticky bottom-0 z-30 border-t backdrop-blur-md" style={{ backgroundColor: colors.background, borderColor: colors.border }}>
//         //   <div className="mx-auto flex h-[76px] max-w-5xl items-center justify-between gap-2 px-3 sm:px-8">
//         //     <div className="flex items-center gap-2">
//         //       {/* <button onClick={() => setShowContents(true)} className="group inline-flex items-center gap-2 rounded-full border px-3 py-2.5 text-xs font-medium transition hover:shadow-sm sm:px-4 sm:text-sm" style={{ borderColor: colors.border, backgroundColor: colors.foreground, color: colors.text }}>
//         //         <List size={17} className="text-[#A77B45]" /><span>Contents</span>
//         //       </button> */}
//         //       {/* <button onClick={() => setShowMarks(true)} className="group inline-flex items-center gap-2 rounded-full border px-3 py-2.5 text-xs font-medium transition hover:shadow-sm sm:px-4 sm:text-sm" style={{ borderColor: colors.border, backgroundColor: colors.foreground, color: colors.text }}>
//         //         <Highlighter size={16} className="text-[#A77B45]" /><span className="hidden sm:inline">My Marks</span><span className="rounded-full px-1.5 py-0.5 text-[10px]" style={{ backgroundColor: colors.control }}>{highlights.length + bookmarks.length}</span>
//         //       </button> */}
//         //     </div>
//         //     <div className="flex items-center gap-2 sm:gap-5">
//         //       <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage <= 1} aria-label="Previous page" className="rounded-full p-2 transition hover:bg-black/5 disabled:opacity-25"><ChevronLeft size={21} /></button>
//         //       <div className="min-w-[75px] text-center sm:min-w-[95px]"><p className="text-xs font-semibold">{currentPage} / {totalPages}</p><p className="mt-1 text-[10px]" style={{ color: colors.muted }}>{progress}% completed</p></div>
//         //       <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage >= totalPages} aria-label="Next page" className="rounded-full p-2 transition hover:bg-black/5 disabled:opacity-25"><ChevronRight size={21} /></button>
//         //     </div>
//         //     <button onClick={() => setFocusMode(true)} aria-label="Enter focus mode" className="flex items-center gap-2 rounded-full p-2 text-xs transition hover:bg-black/5"><Maximize2 size={17} /><span className="hidden sm:inline">Focus</span></button>
//         //   </div>
//         // </footer>

//         <footer
//   className="sticky bottom-0 z-30 border-t backdrop-blur-xl"
//   style={{
//     backgroundColor: colors.background,
//     borderColor: colors.border,
//   }}
// >
//   <div className="mx-auto flex h-[68px] max-w-5xl items-center justify-center gap-5 px-4 sm:gap-8">

//     <button
//       onClick={() => goToPage(currentPage - 1)}
//       disabled={currentPage <= 1}
//       aria-label="Previous page"
//       className="rounded-full p-2.5 transition hover:bg-black/5 disabled:opacity-25"
//     >
//       <ChevronLeft size={21} />
//     </button>

//     <div className="w-32 text-center">
//       <p className="text-xs font-semibold">
//         {currentPage} <span style={{ color: colors.muted }}>/</span> {totalPages}
//       </p>

//       <div
//         className="mt-2 h-1 overflow-hidden rounded-full"
//         style={{ backgroundColor: colors.control }}
//       >
//         <div
//           className="h-full rounded-full bg-[#A77B45] transition-all duration-300"
//           style={{ width: `${progress}%` }}
//         />
//       </div>
//     </div>

//     <button
//       onClick={() => goToPage(currentPage + 1)}
//       disabled={currentPage >= totalPages}
//       aria-label="Next page"
//       className="rounded-full p-2.5 transition hover:bg-black/5 disabled:opacity-25"
//     >
//       <ChevronRight size={21} />
//     </button>

//   </div>
// </footer>
//       )}

//       {/* Focus mode exit */}
//       {focusMode && (
//         <button onClick={() => setFocusMode(false)} className="fixed right-5 top-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border shadow-sm" style={{ backgroundColor: colors.foreground, borderColor: colors.border }} aria-label="Exit focus mode"><X size={19} /></button>
//       )}
//     </main>
//   );
// }


// "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import type { ReactNode } from "react";
// import { useParams, useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   Bookmark,
//   BookmarkCheck,
//   ChevronLeft,
//   ChevronRight,
//   Settings2,
//   Sun,
//   Moon,
//   BookOpen,
//   Minus,
//   Plus,
//   List,
//   X,
//   Type,
//   Maximize2,
//   Highlighter,
//   StickyNote,
//   MessageSquareText,
//   Trash2,
//   Clock3,
// } from "lucide-react";
// import { getBookById } from "@/lib/books";
// import { getReadingRecords, saveReadingRecord } from "@/lib/reading";

// type Theme = "light" | "sepia" | "dark";
// type HighlightColor = "yellow" | "green" | "pink";
// type ReaderHighlight = {
//   id: string;
//   page: number;
//   chapterIndex: number;
//   paragraphIndex: number;
//   start: number;
//   end: number;
//   text: string;
//   color: HighlightColor;
//   note?: string;
// };

// const readingContent = [
//   {
//     chapter: "Chapter 01",
//     title: "The Beginning",
//     paragraphs: [
//       "Every meaningful journey begins with a small decision. It does not require a perfect plan, extraordinary circumstances, or an immediate transformation. Sometimes, all it takes is the willingness to begin.",
//       "We often underestimate the power of small actions because their results are not immediately visible. A single page may not change your understanding, just as one small decision may not change your life. But repeated consistently, these small actions become something much greater.",
//       "The important thing is to make progress without becoming overwhelmed by the distance ahead. Focus on what you can do today. Let tomorrow take care of itself.",
//     ],
//   },
//   {
//     chapter: "Chapter 02",
//     title: "Understanding Time",
//     paragraphs: [
//       "Time has a remarkable way of changing the value of our decisions. What appears insignificant today can become meaningful through patience and consistency.",
//       "The ability to think beyond the present moment is one of the most valuable skills a person can develop. It allows us to make choices based on where we want to go, rather than where we happen to be.",
//       "Small improvements, repeated over time, create lasting change.",
//     ],
//   },
//   {
//     chapter: "Chapter 03",
//     title: "Building Better Habits",
//     paragraphs: [
//       "The things we do repeatedly shape our everyday lives. Our habits influence how we spend our time, how we think, and what we eventually achieve.",
//       "Rather than depending entirely on motivation, build a system that makes good decisions easier. Keep your goals visible and your next action simple.",
//       "Consistency is not perfection. It is the decision to return and continue.",
//     ],
//   },
// ];
// const themes = {
//   light: {
//     background: "#FFFFFF",
//     foreground: "#FAFAF8",
//     text: "#292D29",
//     muted: "#92968F",
//     border: "#EAEAE5",
//     control: "#F2F2EE",
//   },
//   sepia: {
//     background: "#F5EDDF",
//     foreground: "#F9F3E9",
//     text: "#514333",
//     muted: "#927F67",
//     border: "#E6D9C5",
//     control: "#EDE2D0",
//   },
//   dark: {
//     background: "#202722",
//     foreground: "#252E28",
//     text: "#E8E8DF",
//     muted: "#A2AAA0",
//     border: "#39433B",
//     control: "#303A33",
//   },
// };

// const highlightColors: Record<HighlightColor, string> = {
//   yellow: "rgba(245, 204, 91, 0.52)",
//   green: "rgba(137, 183, 139, 0.48)",
//   pink: "rgba(231, 157, 173, 0.48)",
// };

// const highlightColorOptions: { id: HighlightColor; label: string; color: string }[] = [
//   { id: "yellow", label: "Yellow", color: "#F5CC5B" },
//   { id: "green", label: "Green", color: "#89B78B" },
//   { id: "pink", label: "Pink", color: "#E79DAD" },
// ];
// export default function ReaderPage() {
//   const params = useParams();
//   const router = useRouter();
//   const bookId = params.id as string;
//   const book = getBookById(bookId);
//   const totalPages = Math.max(book?.pages ?? 1, 1);

//   const [currentPage, setCurrentPage] = useState(1);
//   const [fontSize, setFontSize] = useState(19);
//   const [lineHeight, setLineHeight] = useState(1.9);
//   const [theme, setTheme] = useState<Theme>("sepia");
//   const [showSettings, setShowSettings] = useState(false);
//   const [showContents, setShowContents] = useState(false);
//   const [showMarks, setShowMarks] = useState(false);
//   const [focusMode, setFocusMode] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [bookmarks, setBookmarks] = useState<number[]>([]);
//   const [highlights, setHighlights] = useState<ReaderHighlight[]>([]);
//   const [selectedText, setSelectedText] = useState("");
//   const [selectionPosition, setSelectionPosition] = useState<{ x: number; y: number } | null>(null);
//   const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

//   const colors = themes[theme];
//   const progress = Math.min(100, Math.round((currentPage / totalPages) * 100));
//   const contentIndex = Math.min(
//     Math.floor(((currentPage - 1) / totalPages) * readingContent.length),
//     readingContent.length - 1
//   );
//   const currentContent = readingContent[contentIndex];
//   const isBookmarked = bookmarks.includes(currentPage);
//   const pageHighlights = useMemo(
//     () => highlights.filter((item) => item.page === currentPage),
//     [highlights, currentPage]
//   );

//   // Restore reading position, bookmarks and highlights for this book.
//   useEffect(() => {
//     if (!book) return;

//     const record = getReadingRecords().find((item) => item.bookId === bookId);
//     if (record) {
//       setCurrentPage(Math.min(Math.max(record.currentPage || 1, 1), totalPages));
//       setLastSavedAt(record.updatedAt || null);
//     }
//      try {
//       const savedBookmarks = localStorage.getItem(`booknest-bookmarks-${bookId}`);
//       if (savedBookmarks) {
//         const parsed: unknown = JSON.parse(savedBookmarks);
//         if (Array.isArray(parsed)) {
//           setBookmarks(
//             parsed.filter(
//               (page): page is number =>
//                 Number.isInteger(page) && page >= 1 && page <= totalPages
//             )
//           );
//         }
//       }
//     } catch {
//       setBookmarks([]);
//     }

//     try {
//       const savedHighlights = localStorage.getItem(`booknest-highlights-${bookId}`);
//       if (savedHighlights) {
//         const parsed: unknown = JSON.parse(savedHighlights);
//         if (Array.isArray(parsed)) setHighlights(parsed as ReaderHighlight[]);
//       }
//     } catch {
//       setHighlights([]);
//     }

//     setIsLoaded(true);
//   }, [bookId, book, totalPages]);

//   // Persist reading position whenever the page changes.
//   useEffect(() => {
//     if (!book || !isLoaded) return;

//     const existingRecord = getReadingRecords().find((item) => item.bookId === bookId);
//     const updatedAt = new Date().toISOString();

//     saveReadingRecord({
//       bookId,
//       status: "reading",
//       currentPage,
//       progress,
//       startedAt: existingRecord?.startedAt ?? updatedAt,
//       updatedAt,
//     });
//     setLastSavedAt(updatedAt);
//   }, [bookId, book, currentPage, isLoaded, progress]);

//   useEffect(() => {
//     if (!isLoaded) return;
//     try {
//       localStorage.setItem(`booknest-bookmarks-${bookId}`, JSON.stringify(bookmarks));
//     } catch {
//       // Browser storage may be unavailable; keep the current session state.
//     }
//   }, [bookmarks, bookId, isLoaded]);
//   useEffect(() => {
//     if (!isLoaded) return;
//     try {
//       localStorage.setItem(`booknest-highlights-${bookId}`, JSON.stringify(highlights));
//     } catch {
//       // Browser storage may be unavailable; keep the current session state.
//     }
//   }, [highlights, bookId, isLoaded]);

//   const goToPage = useCallback(
//     (page: number) => {
//       const nextPage = Math.min(Math.max(page, 1), totalPages);
//       setCurrentPage(nextPage);
//       setSelectionPosition(null);
//       setSelectedText("");
//       window.getSelection()?.removeAllRanges();
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     },
//     [totalPages]
//   );

//   const toggleBookmark = () => {
//     setBookmarks((previous) =>
//       previous.includes(currentPage)
//         ? previous.filter((page) => page !== currentPage)
//         : [...previous, currentPage].sort((a, b) => a - b)
//     );
//   };

//   const clearSelectionToolbar = () => {
//     window.getSelection()?.removeAllRanges();
//     setSelectedText("");
//     setSelectionPosition(null);
//   };

//   const getSelectionDetails = () => {
//     const selection = window.getSelection();
//     if (!selection || selection.isCollapsed || selection.rangeCount === 0) return null;

//     const range = selection.getRangeAt(0);
//     const startElement =
//       range.startContainer.nodeType === Node.ELEMENT_NODE
//         ? (range.startContainer as Element)
//         : range.startContainer.parentElement;
//     const endElement =
//       range.endContainer.nodeType === Node.ELEMENT_NODE
//         ? (range.endContainer as Element)
//         : range.endContainer.parentElement;

//     const startParagraph = startElement?.closest("[data-paragraph-index]");
//     const endParagraph = endElement?.closest("[data-paragraph-index]");

//     // Highlights are stored within one paragraph so offsets remain stable.
//     if (!startParagraph || startParagraph !== endParagraph) return null;

//     const text = selection.toString();
//     const paragraphText = startParagraph.textContent || "";
//     const offsetRange = document.createRange();
//     offsetRange.selectNodeContents(startParagraph);
//     offsetRange.setEnd(range.startContainer, range.startOffset);
//     const start = offsetRange.toString().length;
//     const end = start + text.length;
//     const paragraphIndex = Number(startParagraph.getAttribute("data-paragraph-index"));

//     if (
//       !text.trim() ||
//       !Number.isInteger(paragraphIndex) ||
//       paragraphText.slice(start, end) !== text
//     ) {
//       return null;
//     }

//     return { text, paragraphIndex, start, end, rect: range.getBoundingClientRect() };
//   };
// const handleTextSelection = () => {
//     const selected = getSelectionDetails();
//     if (!selected) {
//       setSelectedText("");
//       setSelectionPosition(null);
//       return;
//     }

//     setSelectedText(selected.text);
//     setSelectionPosition({
//       x: Math.min(Math.max(selected.rect.left + selected.rect.width / 2, 145), window.innerWidth - 145),
//       y: Math.max(selected.rect.top - 66, 12),
//     });
//   };

//   const saveSelectedHighlight = (color: HighlightColor, note?: string) => {
//     const selected = getSelectionDetails();
//     if (!selected) {
//       clearSelectionToolbar();
//       return;
//     }

//     const newHighlight: ReaderHighlight = {
//       id: typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
//         ? crypto.randomUUID()
//         : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
//       page: currentPage,
//       chapterIndex: contentIndex,
//       paragraphIndex: selected.paragraphIndex,
//       start: selected.start,
//       end: selected.end,
//       text: selected.text,
//       color,
//       note,
//     };

//     setHighlights((previous) => [...previous, newHighlight]);
//     clearSelectionToolbar();
//   };

//   const addNoteToHighlight = (highlightId: string) => {
//     const existing = highlights.find((item) => item.id === highlightId);
//     const note = window.prompt("Write a note for this passage:", existing?.note || "");
//     if (note === null) return;
//     setHighlights((previous) =>
//       previous.map((item) => item.id === highlightId ? { ...item, note: note.trim() || undefined } : item)
//     );
//   };

//   const addNoteToSelection = () => {
//     const note = window.prompt("Write a note for this passage:");
//     if (note === null || !note.trim()) return;
//     saveSelectedHighlight("yellow", note.trim());
//   };

//   const removeHighlight = (highlightId: string) => {
//     setHighlights((previous) => previous.filter((item) => item.id !== highlightId));
//   };

//   const jumpToHighlight = (item: ReaderHighlight) => {
//     goToPage(item.page);
//     setShowMarks(false);
//   };
//   const renderParagraph = (paragraph: string, paragraphIndex: number): ReactNode => {
//     const matching = highlights
//       .filter((item) => item.page === currentPage && item.chapterIndex === contentIndex && item.paragraphIndex === paragraphIndex)
//       .sort((a, b) => a.start - b.start);

//     const segments: ReactNode[] = [];
//     let cursor = 0;

//     matching.forEach((item) => {
//       // Ignore stale or overlapping ranges instead of highlighting incorrect text.
//       if (
//         item.start < cursor ||
//         item.start < 0 ||
//         item.end > paragraph.length ||
//         paragraph.slice(item.start, item.end) !== item.text
//       ) return;

//       if (item.start > cursor) {
//         segments.push(<span key={`${item.id}-before`}>{paragraph.slice(cursor, item.start)}</span>);
//       }

//       segments.push(
//         <mark
//           key={item.id}
//           title={item.note || "Saved highlight"}
//           className="rounded-[2px] px-0.5"
//           style={{ backgroundColor: highlightColors[item.color], color: "inherit" }}
//         >
//           {item.text}
//         </mark>
//       );
//       cursor = item.end;
//     });

//     if (cursor < paragraph.length) {
//       segments.push(<span key="remaining">{paragraph.slice(cursor)}</span>);
//     }

//     return segments.length ? segments : paragraph;
//   };

//   if (!book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] px-6">
//         <div className="text-center">
//           <BookOpen size={38} className="mx-auto mb-4 text-[#315443]" />
//           <h1 className="font-serif text-3xl text-[#203B30]">Book not found</h1>
//           <p className="mt-2 text-sm text-[#899084]">This book may have been removed from your library.</p>
//           <button onClick={() => router.push("/library")} className="mt-6 rounded-full bg-[#203B30] px-6 py-3 text-sm text-white transition hover:bg-[#315443]">
//             Return to Library
//           </button>
//         </div>
//       </main>
//     );
//   }
//   return (
//     <main className="min-h-screen transition-colors duration-300" style={{ backgroundColor: colors.background, color: colors.text }}>
//       {/* Floating selection toolbar */}
//       {selectionPosition && selectedText && !focusMode && (
//         <div
//           className="fixed z-[120] flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-[#E8E1D5] bg-white p-2 text-[#203B30] shadow-xl"
//           style={{ left: selectionPosition.x, top: selectionPosition.y }}
//         >
//           <span className="px-2 text-[10px] font-semibold uppercase tracking-wide text-[#899084]">Mark</span>
//           {highlightColorOptions.map((option) => (
//             <button
//               key={option.id}
//               onMouseDown={(event) => event.preventDefault()}
//               onClick={() => saveSelectedHighlight(option.id)}
//               aria-label={`Highlight ${option.label}`}
//               title={`${option.label} highlight`}
//               className="h-7 w-7 rounded-full border border-black/10 transition hover:scale-110"
//               style={{ backgroundColor: option.color }}
//             />
//           ))}
//           <button onMouseDown={(event) => event.preventDefault()} onClick={addNoteToSelection} title="Add note" aria-label="Add note" className="ml-1 rounded-lg p-2 hover:bg-[#F2EFE7]">
//             <StickyNote size={16} />
//           </button>
//           <button onClick={clearSelectionToolbar} title="Close" aria-label="Close selection toolbar" className="rounded-lg p-2 text-[#899084] hover:bg-[#F2EFE7]">
//             <X size={15} />
//           </button>
//         </div>
//       )}

//       {/* Reader header */}
//       {!focusMode && (
//         <header className="sticky top-0 z-40 border-b backdrop-blur-md" style={{ backgroundColor: colors.background, borderColor: colors.border }}>
//           <div className="mx-auto grid h-[68px] max-w-6xl grid-cols-3 items-center px-4 sm:px-8">
//             <div className="flex justify-start">
//               <button onClick={() => router.push(`/books/${bookId}`)} aria-label="Back to book details" className="flex items-center gap-2 rounded-full p-2 text-sm transition-opacity hover:opacity-60">
//                 <ArrowLeft size={19} strokeWidth={1.7} />
//                 <span className="hidden sm:inline">Back to book</span>
//               </button>
//             </div>
//             <div className="min-w-0 text-center">
//               <p className="truncate font-serif text-[15px] font-semibold">{book.title}</p>
//               <p className="truncate text-[11px]" style={{ color: colors.muted }}>{book.author}</p>
//             </div>
//             <div className="flex justify-end gap-1">
//               <button onClick={() => setShowMarks(true)} aria-label="Open my reading marks" className="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 <Highlighter size={19} />
//                 {highlights.length > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#A77B45]" />}
//               </button>
//               <button onClick={toggleBookmark} aria-label={isBookmarked ? "Remove bookmark" : "Bookmark current page"} aria-pressed={isBookmarked} className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 {isBookmarked ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
//               </button>
//               <button onClick={() => setShowSettings((value) => !value)} aria-label="Reading settings" aria-expanded={showSettings} className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 <Settings2 size={19} />
//               </button>
//             </div>
//           </div>
//           <div className="h-[2px] w-full" style={{ backgroundColor: colors.control }}>
//             <div className="h-full bg-[#A77B45] transition-all duration-300" style={{ width: `${progress}%` }} />
//           </div>
//         </header>
//       )}
//        {/* Reading settings */}
//       {showSettings && !focusMode && (
//         <>
//           <button className="fixed inset-0 z-40 cursor-default" aria-label="Close settings" onClick={() => setShowSettings(false)} />
//           <div className="fixed right-4 top-20 z-50 w-[300px] max-w-[calc(100vw-2rem)] rounded-2xl border p-5 shadow-xl" style={{ backgroundColor: colors.foreground, borderColor: colors.border }}>
//             <div className="mb-5 flex items-center justify-between">
//               <h3 className="font-serif text-lg font-semibold">Reading settings</h3>
//               <button onClick={() => setShowSettings(false)} aria-label="Close settings" className="rounded-full p-2 transition hover:opacity-60"><X size={18} /></button>
//             </div>
//             <div className="mb-6">
//               <div className="mb-3 flex items-center gap-2"><Type size={15} /><span className="text-xs font-semibold uppercase tracking-wider">Font size</span></div>
//               <div className="flex items-center justify-between">
//                 <button onClick={() => setFontSize((size) => Math.max(14, size - 1))} disabled={fontSize <= 14} aria-label="Decrease font size" className="rounded-lg p-2 disabled:opacity-30" style={{ backgroundColor: colors.control }}><Minus size={17} /></button>
//                 <span className="text-sm font-medium">{fontSize}px</span>
//                 <button onClick={() => setFontSize((size) => Math.min(28, size + 1))} disabled={fontSize >= 28} aria-label="Increase font size" className="rounded-lg p-2 disabled:opacity-30" style={{ backgroundColor: colors.control }}><Plus size={17} /></button>
//               </div>
//             </div>
//             <div className="mb-6">
//               <p className="mb-3 text-xs font-semibold uppercase tracking-wider">Line spacing</p>
//               <div className="grid grid-cols-3 gap-2">
//                 {[1.6, 1.9, 2.2].map((value) => (
//                   <button key={value} onClick={() => setLineHeight(value)} className="rounded-lg border px-2 py-2 text-xs transition" style={{ borderColor: lineHeight === value ? "#A77B45" : colors.border, backgroundColor: lineHeight === value ? colors.control : "transparent" }}>
//                     {value === 1.6 ? "Compact" : value === 1.9 ? "Normal" : "Relaxed"}
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <p className="mb-3 text-xs font-semibold uppercase tracking-wider">Reading theme</p>
//               <div className="grid grid-cols-3 gap-2">
//                 {([{ id: "light", label: "Light", icon: Sun }, { id: "sepia", label: "Sepia", icon: BookOpen }, { id: "dark", label: "Dark", icon: Moon }] as const).map((item) => {
//                   const Icon = item.icon;
//                   return <button key={item.id} onClick={() => setTheme(item.id)} className="flex flex-col items-center gap-2 rounded-xl border p-3 text-xs transition" style={{ borderColor: theme === item.id ? "#A77B45" : colors.border, backgroundColor: theme === item.id ? colors.control : "transparent" }}><Icon size={18} />{item.label}</button>;
//                 })}
//               </div>
//             </div>
//             <button onClick={() => setShowSettings(false)} className="mt-6 w-full rounded-xl bg-[#203B30] py-3 text-sm font-medium text-white transition hover:bg-[#315443]">Done</button>
//           </div>
//         </>
//       )}
//         {/* Contents right-side drawer */}
//       {showContents && (
//         <div className="fixed inset-0 z-[100] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="contents-title">
//           <button className="absolute inset-0 bg-[#17231C]/35 backdrop-blur-[3px]" onClick={() => setShowContents(false)} aria-label="Close contents" />
//           <aside className="relative flex h-full w-full max-w-[420px] flex-col border-l border-[#E8E1D5] bg-[#FAF9F5] text-[#203B30] shadow-2xl animate-in slide-in-from-right duration-300">
//             <div className="border-b border-[#EAE5DC] px-7 pb-6 pt-8">
//               <div className="flex items-start justify-between">
//                 <div>
//                   <div className="mb-3 flex items-center gap-2"><span className="h-px w-6 bg-[#A77B45]" /><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A77B45]">Book navigation</p></div>
//                   <h2 id="contents-title" className="font-serif text-[27px] leading-tight">Contents</h2>
//                   <p className="mt-2 max-w-[280px] truncate text-xs text-[#899084]">{book.title}</p>
//                 </div>
//                 <button onClick={() => setShowContents(false)} className="rounded-full border border-[#E8E3D9] p-2.5 text-[#59645A] transition hover:bg-[#F0EDE5]" aria-label="Close contents"><X size={18} /></button>
//               </div>
//               <div className="mt-6 flex items-center justify-between text-[11px] text-[#899084]"><span>YOUR READING JOURNEY</span><span className="font-medium text-[#203B30]">{progress}% completed</span></div>
//               <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#EAE5DC]"><div className="h-full rounded-full bg-[#A77B45] transition-all" style={{ width: `${progress}%` }} /></div>
//             </div>
//             <div className="flex-1 overflow-y-auto px-5 py-6">
//               <p className="mb-4 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A0A096]">Chapters</p>
//               <div className="space-y-2">
//                 {readingContent.map((chapter, index) => {
//                   const chapterPage = Math.max(1, Math.floor((index / readingContent.length) * totalPages) + 1);
//                   const nextChapterPage = index === readingContent.length - 1 ? totalPages : Math.max(chapterPage, Math.floor(((index + 1) / readingContent.length) * totalPages));
//                   const isActive = contentIndex === index;
//                   return (
//                     <button key={chapter.chapter} onClick={() => { goToPage(chapterPage); setShowContents(false); }} className={`group flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${isActive ? "border-[#A77B45]/40 bg-[#F0EDE5] shadow-sm" : "border-transparent hover:border-[#EAE5DC] hover:bg-white"}`}>
//                       <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-serif text-sm ${isActive ? "bg-[#203B30] text-[#F8F5EC]" : "bg-[#EEECE5] text-[#899084]"}`}>{String(index + 1).padStart(2, "0")}</div>
//                       <div className="min-w-0 flex-1">
//                         <p className={`text-[10px] font-medium uppercase tracking-[0.12em] ${isActive ? "text-[#A77B45]" : "text-[#A0A096]"}`}>{chapter.chapter}</p>
//                         <h3 className={`mt-1 truncate font-serif text-base ${isActive ? "text-[#203B30]" : "text-[#59645A]"}`}>{chapter.title}</h3>
//                         <p className="mt-1 text-[10px] text-[#A0A096]">Pages {chapterPage}–{nextChapterPage}</p>
//                       </div>
//                       {isActive ? <span className="rounded-full bg-[#DCE7DD] px-2.5 py-1 text-[10px] font-semibold text-[#315443]">Reading</span> : <ChevronRight size={16} className="text-[#B4B3A9] transition-transform group-hover:translate-x-1" />}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//             <div className="border-t border-[#EAE5DC] px-7 py-5"><p className="text-center text-[11px] text-[#899084]">Take your time. Enjoy every page.</p></div>
//           </aside>
//         </div>
//       )}
//  {/* My Reading Marks drawer */}
//       {showMarks && (
//         <div className="fixed inset-0 z-[110] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="marks-title">
//           <button className="absolute inset-0 bg-[#17231C]/35 backdrop-blur-sm" onClick={() => setShowMarks(false)} aria-label="Close reading marks" />
//           <aside className="relative flex h-full w-full max-w-[440px] flex-col border-l border-[#E8E1D5] bg-[#FAF9F5] text-[#203B30] shadow-2xl animate-in slide-in-from-right duration-300">
//             <div className="flex items-center justify-between border-b border-[#EAE5DC] px-6 py-6">
//               <div>
//                 <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A77B45]">Your personal library</p>
//                 <h2 id="marks-title" className="mt-1 font-serif text-2xl">My Reading Marks</h2>
//                 <p className="mt-1 text-xs text-[#899084]">{highlights.length} highlights · {bookmarks.length} bookmarks</p>
//               </div>
//               <button onClick={() => setShowMarks(false)} className="rounded-full border border-[#E8E3D9] p-2.5 text-[#59645A] hover:bg-[#EEECE5]" aria-label="Close reading marks"><X size={18} /></button>
//             </div>
//             <div className="flex gap-2 border-b border-[#EAE5DC] px-6 py-3 text-[11px] text-[#899084]">
//               <span className="rounded-full bg-[#EEECE5] px-3 py-1.5">{highlights.length} Highlights & Notes</span>
//               <span className="rounded-full bg-[#EEECE5] px-3 py-1.5">{bookmarks.length} Bookmarks</span>
//             </div>
//             <div className="flex-1 space-y-4 overflow-y-auto p-5">
//               {highlights.length === 0 && bookmarks.length === 0 ? (
//                 <div className="flex h-full flex-col items-center justify-center px-6 text-center">
//                   <div className="mb-4 rounded-2xl bg-[#F0EDE5] p-4 text-[#A77B45]"><Highlighter size={28} /></div>
//                   <h3 className="font-serif text-xl text-[#203B30]">Your reading notes start here</h3>
//                   <p className="mt-2 max-w-[260px] text-xs leading-6 text-[#899084]">Select a passage while reading to save a highlight or personal note. You can also bookmark any page.</p>
//                 </div>
//               ) : (
//                 <>
//                   {bookmarks.map((page) => (
//                     <div key={`bookmark-${page}`} className="flex items-center justify-between rounded-xl border border-[#EAE5DC] bg-white p-4">
//                       <div className="flex items-center gap-3"><div className="rounded-lg bg-[#F0EDE5] p-2 text-[#A77B45]"><Bookmark size={16} /></div><div><p className="text-xs font-semibold text-[#203B30]">Bookmarked page {page}</p><p className="mt-1 text-[10px] text-[#899084]">{readingContent[Math.min(Math.floor(((page - 1) / totalPages) * readingContent.length), readingContent.length - 1)]?.title}</p></div></div>
//                       <div className="flex items-center gap-1">
//                         <button onClick={() => { goToPage(page); setShowMarks(false); }} className="rounded-lg px-3 py-2 text-xs font-semibold text-[#315443] hover:bg-[#F2EFE7]">Open</button>
//                         <button onClick={() => setBookmarks((previous) => previous.filter((item) => item !== page))} aria-label={`Remove bookmark for page ${page}`} className="rounded-lg p-2 text-[#899084] hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>
//                       </div>
//                     </div>
//                   ))}
//                   {highlights.map((item) => (
//                     <div key={item.id} className="rounded-xl border border-[#EAE5DC] bg-white p-4">
//                       <div className="mb-3 flex items-center justify-between gap-2">
//                         <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#A77B45]">{readingContent[item.chapterIndex]?.title || "Chapter"} · Page {item.page}</span>
//                         <div className="flex shrink-0 items-center gap-1">
//                           <button onClick={() => addNoteToHighlight(item.id)} aria-label="Add or edit note" className="rounded-lg p-2 text-[#899084] hover:bg-[#F2EFE7] hover:text-[#203B30]"><MessageSquareText size={15} /></button>
//                           <button onClick={() => removeHighlight(item.id)} aria-label="Delete highlight" className="rounded-lg p-2 text-[#899084] hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>
//                         </div>
//                       </div>
//                       <button onClick={() => jumpToHighlight(item)} className="block w-full text-left">
//                         <p className="rounded-md p-3 font-serif text-sm leading-7 text-[#514333]" style={{ backgroundColor: highlightColors[item.color] || highlightColors.yellow }}>“{item.text}”</p>
//                       </button>
//                       {item.note && <div className="mt-3 border-l-2 border-[#A77B45] pl-3"><p className="text-[10px] font-semibold uppercase tracking-wider text-[#A77B45]">Your note</p><p className="mt-1 whitespace-pre-wrap text-xs leading-5 text-[#59645A]">{item.note}</p></div>}
//                       <button onClick={() => jumpToHighlight(item)} className="mt-3 text-xs font-semibold text-[#315443] hover:text-[#A77B45]">Return to passage →</button>
//                     </div>
//                   ))}
//                 </>
//               )}
//             </div>
//           </aside>
//         </div>
//       )}
//        {/* Reading canvas */}
//       <section className="mx-auto max-w-5xl px-4 pb-28 pt-10 sm:px-8 sm:pt-14">
//         <div className="mx-auto mb-4 flex max-w-[760px] items-center justify-between px-1 text-[10px]" style={{ color: colors.muted }}>
//           <span className="flex items-center gap-1.5"><Clock3 size={12} /> Your place is saved automatically</span>
//           <span>{pageHighlights.length} marks on this page</span>
//         </div>
//         <article className="mx-auto max-w-[760px] rounded-sm border px-6 py-12 shadow-sm sm:px-16 sm:py-16 md:px-20 md:py-20" style={{ backgroundColor: colors.foreground, borderColor: colors.border, color: colors.text }}>
//           <div className="mb-14 text-center">
//             <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em]" style={{ color: colors.muted }}>{currentContent.chapter}</p>
//             <h1 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">{currentContent.title}</h1>
//             <div className="mx-auto mt-7 h-px w-12 bg-[#A77B45]" />
//           </div>
//           <div className="space-y-8 font-serif" style={{ fontSize: `${fontSize}px`, lineHeight }}>
//             {currentContent.paragraphs.map((paragraph, index) => (
//               <p
//                 key={`${contentIndex}-${index}`}
//                 data-paragraph-index={index}
//                 onMouseUp={handleTextSelection}
//                 onTouchEnd={() => window.setTimeout(handleTextSelection, 120)}
//                 className={index === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-5xl first-letter:font-semibold first-letter:text-[#A77B45]" : ""}
//               >
//                 {renderParagraph(paragraph, index)}
//               </p>
//             ))}
//           </div>
//           <div className="mt-20 flex items-center justify-center gap-3"><span className="h-px w-10" style={{ backgroundColor: colors.border }} /><span className="text-sm text-[#A77B45]">✦</span><span className="h-px w-10" style={{ backgroundColor: colors.border }} /></div>
//           <p className="mt-5 text-center font-serif text-xs" style={{ color: colors.muted }}>{currentPage}</p>
//         </article>
//         <div className="mx-auto mt-5 flex max-w-[760px] items-center justify-between px-1 text-[10px]" style={{ color: colors.muted }}>
//           <span>{lastSavedAt ? "Reading position saved" : "Saving your reading position"}</span>
//           <span>{progress}% completed</span>
//         </div>
//       </section>

//       {/* Bottom reader controls: page navigation only */}
//       {!focusMode && (
//         <footer className="sticky bottom-0 z-30 border-t backdrop-blur-md" style={{ backgroundColor: colors.background, borderColor: colors.border }}>
//           <div className="mx-auto flex h-[76px] max-w-5xl items-center justify-center gap-5 px-3 sm:gap-8 sm:px-8">
//             <button
//               onClick={() => goToPage(currentPage - 1)}
//               disabled={currentPage <= 1}
//               aria-label="Previous page"
//               className="rounded-full p-2 transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-25"
//             >
//               <ChevronLeft size={21} />
//             </button>
//             <div className="w-36 text-center">
//               <p className="text-xs font-semibold">
//                 Page {currentPage} <span style={{ color: colors.muted }}>/ {totalPages}</span>
//               </p>
//               <div className="mt-2 h-1 w-full overflow-hidden rounded-full" style={{ backgroundColor: colors.border }}>
//                 <div className="h-full rounded-full transition-all duration-300" style={{ width: `${progress}%`, backgroundColor: "#A77B45" }} />
//               </div>
//             </div>
//             <button
//               onClick={() => goToPage(currentPage + 1)}
//               disabled={currentPage >= totalPages}
//               aria-label="Next page"
//               className="rounded-full p-2 transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-25"
//             >
//               <ChevronRight size={21} />
//             </button>
//           </div>
//         </footer>
//       )}
// {/* Focus mode exit */}
    
//     </main>
//   );
// }






//     "use client";

// import { useCallback, useEffect, useMemo, useState } from "react";
// import type { ReactNode } from "react";
// import { useParams, useRouter } from "next/navigation";
// import {
//   ArrowLeft,
//   Bookmark,
//   BookmarkCheck,
//   ChevronLeft,
//   ChevronRight,
//   Settings2,
//   Sun,
//   Moon,
//   BookOpen,
//   Minus,
//   Plus,
//   List,
//   X,
//   Type,
//   Maximize2,
//   Highlighter,
//   StickyNote,
//   MessageSquareText,
//   Trash2,
//   Clock3,
// } from "lucide-react";
// import { getBookById } from "@/lib/books";
// import {
//   getReadingRecords,
//   saveReadingRecord,
//   updateReadingStatus,
// } from "@/lib/reading";

// type Theme = "light" | "sepia" | "dark";
// type HighlightColor = "yellow" | "green" | "pink";
// type ReaderHighlight = {
//   id: string;
//   page: number;
//   chapterIndex: number;
//   paragraphIndex: number;
//   start: number;
//   end: number;
//   text: string;
//   color: HighlightColor;
//   note?: string;
// };

// const readingContent = [
//   {
//     chapter: "Chapter 01",
//     title: "The Beginning",
//     paragraphs: [
//       "Every meaningful journey begins with a small decision. It does not require a perfect plan, extraordinary circumstances, or an immediate transformation. Sometimes, all it takes is the willingness to begin.",
//       "We often underestimate the power of small actions because their results are not immediately visible. A single page may not change your understanding, just as one small decision may not change your life. But repeated consistently, these small actions become something much greater.",
//       "The important thing is to make progress without becoming overwhelmed by the distance ahead. Focus on what you can do today. Let tomorrow take care of itself.",
//     ],
//   },
//   {
//     chapter: "Chapter 02",
//     title: "Understanding Time",
//     paragraphs: [
//       "Time has a remarkable way of changing the value of our decisions. What appears insignificant today can become meaningful through patience and consistency.",
//       "The ability to think beyond the present moment is one of the most valuable skills a person can develop. It allows us to make choices based on where we want to go, rather than where we happen to be.",
//       "Small improvements, repeated over time, create lasting change.",
//     ],
//   },
//   {
//     chapter: "Chapter 03",
//     title: "Building Better Habits",
//     paragraphs: [
//       "The things we do repeatedly shape our everyday lives. Our habits influence how we spend our time, how we think, and what we eventually achieve.",
//       "Rather than depending entirely on motivation, build a system that makes good decisions easier. Keep your goals visible and your next action simple.",
//       "Consistency is not perfection. It is the decision to return and continue.",
//     ],
//   },
// ];
// const themes = {
//   light: {
//     background: "#FFFFFF",
//     foreground: "#FAFAF8",
//     text: "#292D29",
//     muted: "#92968F",
//     border: "#EAEAE5",
//     control: "#F2F2EE",
//   },
//   sepia: {
//     background: "#F5EDDF",
//     foreground: "#F9F3E9",
//     text: "#514333",
//     muted: "#927F67",
//     border: "#E6D9C5",
//     control: "#EDE2D0",
//   },
//   dark: {
//     background: "#202722",
//     foreground: "#252E28",
//     text: "#E8E8DF",
//     muted: "#A2AAA0",
//     border: "#39433B",
//     control: "#303A33",
//   },
// };

// const highlightColors: Record<HighlightColor, string> = {
//   yellow: "rgba(245, 204, 91, 0.52)",
//   green: "rgba(137, 183, 139, 0.48)",
//   pink: "rgba(231, 157, 173, 0.48)",
// };

// const highlightColorOptions: { id: HighlightColor; label: string; color: string }[] = [
//   { id: "yellow", label: "Yellow", color: "#F5CC5B" },
//   { id: "green", label: "Green", color: "#89B78B" },
//   { id: "pink", label: "Pink", color: "#E79DAD" },
// ];
// export default function ReaderPage() {
//   const params = useParams();
//   const router = useRouter();
//   const bookId = params.id as string;
//   const book = getBookById(bookId);
//   const totalPages = Math.max(book?.pages ?? 1, 1);

//   const [currentPage, setCurrentPage] = useState(1);
//   const [fontSize, setFontSize] = useState(19);
//   const [lineHeight, setLineHeight] = useState(1.9);
//   const [theme, setTheme] = useState<Theme>("sepia");
//   const [showSettings, setShowSettings] = useState(false);
//   const [showContents, setShowContents] = useState(false);
//   const [showMarks, setShowMarks] = useState(false);
//   const [focusMode, setFocusMode] = useState(false);
//   const [isLoaded, setIsLoaded] = useState(false);
//   const [bookmarks, setBookmarks] = useState<number[]>([]);
//   const [highlights, setHighlights] = useState<ReaderHighlight[]>([]);
//   const [selectedText, setSelectedText] = useState("");
//   const [selectionPosition, setSelectionPosition] = useState<{ x: number; y: number } | null>(null);
//   const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

//   const colors = themes[theme];
//   const progress = Math.min(100, Math.round((currentPage / totalPages) * 100));
//   const contentIndex = Math.min(
//     Math.floor(((currentPage - 1) / totalPages) * readingContent.length),
//     readingContent.length - 1
//   );
//   const currentContent = readingContent[contentIndex];
//   const isBookmarked = bookmarks.includes(currentPage);
//   const pageHighlights = useMemo(
//     () => highlights.filter((item) => item.page === currentPage),
//     [highlights, currentPage]
//   );

//   // Restore reading position, bookmarks and highlights for this book.
//   useEffect(() => {
//     if (!book) return;

//     const record = getReadingRecords().find((item) => item.bookId === bookId);
//     if (record) {
//       // A completed book reopens at its final page. Use Read Again on
//       // the book details page to deliberately restart it from page one.
//       const restoredPage =
//         record.status === "finished"
//           ? totalPages
//           : Math.min(Math.max(record.currentPage || 1, 1), totalPages);

//       setCurrentPage(restoredPage);
//       setLastSavedAt(record.updatedAt || null);
//     } else {
//       setCurrentPage(1);
//     }
//      try {
//       const savedBookmarks = localStorage.getItem(`booknest-bookmarks-${bookId}`);
//       if (savedBookmarks) {
//         const parsed: unknown = JSON.parse(savedBookmarks);
//         if (Array.isArray(parsed)) {
//           setBookmarks(
//             parsed.filter(
//               (page): page is number =>
//                 Number.isInteger(page) && page >= 1 && page <= totalPages
//             )
//           );
//         }
//       }
//     } catch {
//       setBookmarks([]);
//     }

//     try {
//       const savedHighlights = localStorage.getItem(`booknest-highlights-${bookId}`);
//       if (savedHighlights) {
//         const parsed: unknown = JSON.parse(savedHighlights);
//         if (Array.isArray(parsed)) setHighlights(parsed as ReaderHighlight[]);
//       }
//     } catch {
//       setHighlights([]);
//     }

//     setIsLoaded(true);
//   }, [bookId, book, totalPages]);

//   // Persist the page without accidentally changing a finished book back
//   // to Currently Reading. Reaching the final page completes the book.
//   useEffect(() => {
//     if (!book || !isLoaded) return;

//     const existingRecord = getReadingRecords().find(
//       (item) => item.bookId === bookId
//     );
//     const updatedAt = new Date().toISOString();

//     if (currentPage >= totalPages && existingRecord?.status !== "finished") {
//       updateReadingStatus(bookId, "finished", totalPages, totalPages);
//       setLastSavedAt(new Date().toISOString());
//       return;
//     }

//     const isAlreadyFinished = existingRecord?.status === "finished";
//     const nextStatus = isAlreadyFinished ? "finished" : "reading";

//     saveReadingRecord({
//       bookId,
//       status: nextStatus,
//       currentPage,
//       progress: isAlreadyFinished
//         ? 100
//         : Math.min(100, Math.round((currentPage / totalPages) * 100)),
//       startedAt:
//         existingRecord?.startedAt ?? updatedAt,
//       finishedAt: isAlreadyFinished ? existingRecord?.finishedAt : undefined,
//       updatedAt,
//     });

//     setLastSavedAt(updatedAt);
//   }, [bookId, book, currentPage, isLoaded, totalPages]);

//   useEffect(() => {
//     if (!isLoaded) return;
//     try {
//       localStorage.setItem(`booknest-bookmarks-${bookId}`, JSON.stringify(bookmarks));
//     } catch {
//       // Browser storage may be unavailable; keep the current session state.
//     }
//   }, [bookmarks, bookId, isLoaded]);
//   useEffect(() => {
//     if (!isLoaded) return;
//     try {
//       localStorage.setItem(`booknest-highlights-${bookId}`, JSON.stringify(highlights));
//     } catch {
//       // Browser storage may be unavailable; keep the current session state.
//     }
//   }, [highlights, bookId, isLoaded]);

//   const goToPage = useCallback(
//     (page: number) => {
//       const nextPage = Math.min(Math.max(page, 1), totalPages);
//       setCurrentPage(nextPage);
//       setSelectionPosition(null);
//       setSelectedText("");
//       window.getSelection()?.removeAllRanges();
//       window.scrollTo({ top: 0, behavior: "smooth" });
//     },
//     [totalPages]
//   );

//   const toggleBookmark = () => {
//     setBookmarks((previous) =>
//       previous.includes(currentPage)
//         ? previous.filter((page) => page !== currentPage)
//         : [...previous, currentPage].sort((a, b) => a - b)
//     );
//   };

//   const clearSelectionToolbar = () => {
//     window.getSelection()?.removeAllRanges();
//     setSelectedText("");
//     setSelectionPosition(null);
//   };

//   const getSelectionDetails = () => {
//     const selection = window.getSelection();
//     if (!selection || selection.isCollapsed || selection.rangeCount === 0) return null;

//     const range = selection.getRangeAt(0);
//     const startElement =
//       range.startContainer.nodeType === Node.ELEMENT_NODE
//         ? (range.startContainer as Element)
//         : range.startContainer.parentElement;
//     const endElement =
//       range.endContainer.nodeType === Node.ELEMENT_NODE
//         ? (range.endContainer as Element)
//         : range.endContainer.parentElement;

//     const startParagraph = startElement?.closest("[data-paragraph-index]");
//     const endParagraph = endElement?.closest("[data-paragraph-index]");

//     // Highlights are stored within one paragraph so offsets remain stable.
//     if (!startParagraph || startParagraph !== endParagraph) return null;

//     const text = selection.toString();
//     const paragraphText = startParagraph.textContent || "";
//     const offsetRange = document.createRange();
//     offsetRange.selectNodeContents(startParagraph);
//     offsetRange.setEnd(range.startContainer, range.startOffset);
//     const start = offsetRange.toString().length;
//     const end = start + text.length;
//     const paragraphIndex = Number(startParagraph.getAttribute("data-paragraph-index"));

//     if (
//       !text.trim() ||
//       !Number.isInteger(paragraphIndex) ||
//       paragraphText.slice(start, end) !== text
//     ) {
//       return null;
//     }

//     return { text, paragraphIndex, start, end, rect: range.getBoundingClientRect() };
//   };
// const handleTextSelection = () => {
//     const selected = getSelectionDetails();
//     if (!selected) {
//       setSelectedText("");
//       setSelectionPosition(null);
//       return;
//     }

//     setSelectedText(selected.text);
//     setSelectionPosition({
//       x: Math.min(Math.max(selected.rect.left + selected.rect.width / 2, 145), window.innerWidth - 145),
//       y: Math.max(selected.rect.top - 66, 12),
//     });
//   };

//   const saveSelectedHighlight = (color: HighlightColor, note?: string) => {
//     const selected = getSelectionDetails();
//     if (!selected) {
//       clearSelectionToolbar();
//       return;
//     }

//     const newHighlight: ReaderHighlight = {
//       id: typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
//         ? crypto.randomUUID()
//         : `${Date.now()}-${Math.random().toString(36).slice(2)}`,
//       page: currentPage,
//       chapterIndex: contentIndex,
//       paragraphIndex: selected.paragraphIndex,
//       start: selected.start,
//       end: selected.end,
//       text: selected.text,
//       color,
//       note,
//     };

//     setHighlights((previous) => [...previous, newHighlight]);
//     clearSelectionToolbar();
//   };

//   const addNoteToHighlight = (highlightId: string) => {
//     const existing = highlights.find((item) => item.id === highlightId);
//     const note = window.prompt("Write a note for this passage:", existing?.note || "");
//     if (note === null) return;
//     setHighlights((previous) =>
//       previous.map((item) => item.id === highlightId ? { ...item, note: note.trim() || undefined } : item)
//     );
//   };

//   const addNoteToSelection = () => {
//     const note = window.prompt("Write a note for this passage:");
//     if (note === null || !note.trim()) return;
//     saveSelectedHighlight("yellow", note.trim());
//   };

//   const removeHighlight = (highlightId: string) => {
//     setHighlights((previous) => previous.filter((item) => item.id !== highlightId));
//   };

//   const jumpToHighlight = (item: ReaderHighlight) => {
//     goToPage(item.page);
//     setShowMarks(false);
//   };
//   const renderParagraph = (paragraph: string, paragraphIndex: number): ReactNode => {
//     const matching = highlights
//       .filter((item) => item.page === currentPage && item.chapterIndex === contentIndex && item.paragraphIndex === paragraphIndex)
//       .sort((a, b) => a.start - b.start);

//     const segments: ReactNode[] = [];
//     let cursor = 0;

//     matching.forEach((item) => {
//       // Ignore stale or overlapping ranges instead of highlighting incorrect text.
//       if (
//         item.start < cursor ||
//         item.start < 0 ||
//         item.end > paragraph.length ||
//         paragraph.slice(item.start, item.end) !== item.text
//       ) return;

//       if (item.start > cursor) {
//         segments.push(<span key={`${item.id}-before`}>{paragraph.slice(cursor, item.start)}</span>);
//       }

//       segments.push(
//         <mark
//           key={item.id}
//           title={item.note || "Saved highlight"}
//           className="rounded-[2px] px-0.5"
//           style={{ backgroundColor: highlightColors[item.color], color: "inherit" }}
//         >
//           {item.text}
//         </mark>
//       );
//       cursor = item.end;
//     });

//     if (cursor < paragraph.length) {
//       segments.push(<span key="remaining">{paragraph.slice(cursor)}</span>);
//     }

//     return segments.length ? segments : paragraph;
//   };

//   if (!book) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] px-6">
//         <div className="text-center">
//           <BookOpen size={38} className="mx-auto mb-4 text-[#315443]" />
//           <h1 className="font-serif text-3xl text-[#203B30]">Book not found</h1>
//           <p className="mt-2 text-sm text-[#899084]">This book may have been removed from your library.</p>
//           <button onClick={() => router.push("/library")} className="mt-6 rounded-full bg-[#203B30] px-6 py-3 text-sm text-white transition hover:bg-[#315443]">
//             Return to Library
//           </button>
//         </div>
//       </main>
//     );
//   }
//   return (
//     <main className="min-h-screen transition-colors duration-300" style={{ backgroundColor: colors.background, color: colors.text }}>
//       {/* Floating selection toolbar */}
//       {selectionPosition && selectedText && !focusMode && (
//         <div
//           className="fixed z-[120] flex -translate-x-1/2 items-center gap-1 rounded-2xl border border-[#E8E1D5] bg-white p-2 text-[#203B30] shadow-xl"
//           style={{ left: selectionPosition.x, top: selectionPosition.y }}
//         >
//           <span className="px-2 text-[10px] font-semibold uppercase tracking-wide text-[#899084]">Mark</span>
//           {highlightColorOptions.map((option) => (
//             <button
//               key={option.id}
//               onMouseDown={(event) => event.preventDefault()}
//               onClick={() => saveSelectedHighlight(option.id)}
//               aria-label={`Highlight ${option.label}`}
//               title={`${option.label} highlight`}
//               className="h-7 w-7 rounded-full border border-black/10 transition hover:scale-110"
//               style={{ backgroundColor: option.color }}
//             />
//           ))}
//           <button onMouseDown={(event) => event.preventDefault()} onClick={addNoteToSelection} title="Add note" aria-label="Add note" className="ml-1 rounded-lg p-2 hover:bg-[#F2EFE7]">
//             <StickyNote size={16} />
//           </button>
//           <button onClick={clearSelectionToolbar} title="Close" aria-label="Close selection toolbar" className="rounded-lg p-2 text-[#899084] hover:bg-[#F2EFE7]">
//             <X size={15} />
//           </button>
//         </div>
//       )}

//       {/* Reader header */}
//       {!focusMode && (
//         <header className="sticky top-0 z-40 border-b backdrop-blur-md" style={{ backgroundColor: colors.background, borderColor: colors.border }}>
//           <div className="mx-auto grid h-[68px] max-w-6xl grid-cols-3 items-center px-4 sm:px-8">
//             <div className="flex justify-start">
//               <button onClick={() => router.push(`/books/${bookId}`)} aria-label="Back to book details" className="flex items-center gap-2 rounded-full p-2 text-sm transition-opacity hover:opacity-60">
//                 <ArrowLeft size={19} strokeWidth={1.7} />
//                 <span className="hidden sm:inline">Back to book</span>
//               </button>
//             </div>
//             <div className="min-w-0 text-center">
//               <p className="truncate font-serif text-[15px] font-semibold">{book.title}</p>
//               <p className="truncate text-[11px]" style={{ color: colors.muted }}>{book.author}</p>
//             </div>
//             <div className="flex justify-end gap-1">
//               <button onClick={() => setShowMarks(true)} aria-label="Open my reading marks" className="relative flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 <Highlighter size={19} />
//                 {highlights.length > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#A77B45]" />}
//               </button>
//               <button
//                 onClick={() => setShowContents(true)}
//                 aria-label="Open table of contents"
//                 aria-expanded={showContents}
//                 className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
//               >
//                 <List size={19} />
//               </button>
//               <button
//                 onClick={() => setFocusMode(true)}
//                 aria-label="Enter focus mode"
//                 className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5"
//               >
//                 <Maximize2 size={18} />
//               </button>
//               <button onClick={toggleBookmark} aria-label={isBookmarked ? "Remove bookmark" : "Bookmark current page"} aria-pressed={isBookmarked} className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 {isBookmarked ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}
//               </button>
//               <button onClick={() => setShowSettings((value) => !value)} aria-label="Reading settings" aria-expanded={showSettings} className="flex h-10 w-10 items-center justify-center rounded-full transition hover:bg-black/5">
//                 <Settings2 size={19} />
//               </button>
//             </div>
//           </div>
//           <div className="h-[2px] w-full" style={{ backgroundColor: colors.control }}>
//             <div className="h-full bg-[#A77B45] transition-all duration-300" style={{ width: `${progress}%` }} />
//           </div>
//         </header>
//       )}
//       {/* Focus mode exit control */}
//       {focusMode && (
//         <button
//           onClick={() => setFocusMode(false)}
//           className="fixed right-4 top-4 z-[130] inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold shadow-lg transition hover:opacity-80"
//           style={{
//             backgroundColor: colors.foreground,
//             borderColor: colors.border,
//             color: colors.text,
//           }}
//           aria-label="Exit focus mode"
//         >
//           <Maximize2 size={15} />
//           Exit focus
//         </button>
//       )}

//       {/* Reading settings */}
//       {showSettings && !focusMode && (
//         <>
//           <button className="fixed inset-0 z-40 cursor-default" aria-label="Close settings" onClick={() => setShowSettings(false)} />
//           <div className="fixed right-4 top-20 z-50 w-[300px] max-w-[calc(100vw-2rem)] rounded-2xl border p-5 shadow-xl" style={{ backgroundColor: colors.foreground, borderColor: colors.border }}>
//             <div className="mb-5 flex items-center justify-between">
//               <h3 className="font-serif text-lg font-semibold">Reading settings</h3>
//               <button onClick={() => setShowSettings(false)} aria-label="Close settings" className="rounded-full p-2 transition hover:opacity-60"><X size={18} /></button>
//             </div>
//             <div className="mb-6">
//               <div className="mb-3 flex items-center gap-2"><Type size={15} /><span className="text-xs font-semibold uppercase tracking-wider">Font size</span></div>
//               <div className="flex items-center justify-between">
//                 <button onClick={() => setFontSize((size) => Math.max(14, size - 1))} disabled={fontSize <= 14} aria-label="Decrease font size" className="rounded-lg p-2 disabled:opacity-30" style={{ backgroundColor: colors.control }}><Minus size={17} /></button>
//                 <span className="text-sm font-medium">{fontSize}px</span>
//                 <button onClick={() => setFontSize((size) => Math.min(28, size + 1))} disabled={fontSize >= 28} aria-label="Increase font size" className="rounded-lg p-2 disabled:opacity-30" style={{ backgroundColor: colors.control }}><Plus size={17} /></button>
//               </div>
//             </div>
//             <div className="mb-6">
//               <p className="mb-3 text-xs font-semibold uppercase tracking-wider">Line spacing</p>
//               <div className="grid grid-cols-3 gap-2">
//                 {[1.6, 1.9, 2.2].map((value) => (
//                   <button key={value} onClick={() => setLineHeight(value)} className="rounded-lg border px-2 py-2 text-xs transition" style={{ borderColor: lineHeight === value ? "#A77B45" : colors.border, backgroundColor: lineHeight === value ? colors.control : "transparent" }}>
//                     {value === 1.6 ? "Compact" : value === 1.9 ? "Normal" : "Relaxed"}
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <p className="mb-3 text-xs font-semibold uppercase tracking-wider">Reading theme</p>
//               <div className="grid grid-cols-3 gap-2">
//                 {([{ id: "light", label: "Light", icon: Sun }, { id: "sepia", label: "Sepia", icon: BookOpen }, { id: "dark", label: "Dark", icon: Moon }] as const).map((item) => {
//                   const Icon = item.icon;
//                   return <button key={item.id} onClick={() => setTheme(item.id)} className="flex flex-col items-center gap-2 rounded-xl border p-3 text-xs transition" style={{ borderColor: theme === item.id ? "#A77B45" : colors.border, backgroundColor: theme === item.id ? colors.control : "transparent" }}><Icon size={18} />{item.label}</button>;
//                 })}
//               </div>
//             </div>
//             <button onClick={() => setShowSettings(false)} className="mt-6 w-full rounded-xl bg-[#203B30] py-3 text-sm font-medium text-white transition hover:bg-[#315443]">Done</button>
//           </div>
//         </>
//       )}
//         {/* Contents right-side drawer */}
//       {showContents && (
//         <div className="fixed inset-0 z-[100] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="contents-title">
//           <button className="absolute inset-0 bg-[#17231C]/35 backdrop-blur-[3px]" onClick={() => setShowContents(false)} aria-label="Close contents" />
//           <aside className="relative flex h-full w-full max-w-[420px] flex-col border-l border-[#E8E1D5] bg-[#FAF9F5] text-[#203B30] shadow-2xl animate-in slide-in-from-right duration-300">
//             <div className="border-b border-[#EAE5DC] px-7 pb-6 pt-8">
//               <div className="flex items-start justify-between">
//                 <div>
//                   <div className="mb-3 flex items-center gap-2"><span className="h-px w-6 bg-[#A77B45]" /><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A77B45]">Book navigation</p></div>
//                   <h2 id="contents-title" className="font-serif text-[27px] leading-tight">Contents</h2>
//                   <p className="mt-2 max-w-[280px] truncate text-xs text-[#899084]">{book.title}</p>
//                 </div>
//                 <button onClick={() => setShowContents(false)} className="rounded-full border border-[#E8E3D9] p-2.5 text-[#59645A] transition hover:bg-[#F0EDE5]" aria-label="Close contents"><X size={18} /></button>
//               </div>
//               <div className="mt-6 flex items-center justify-between text-[11px] text-[#899084]"><span>YOUR READING JOURNEY</span><span className="font-medium text-[#203B30]">{progress}% completed</span></div>
//               <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#EAE5DC]"><div className="h-full rounded-full bg-[#A77B45] transition-all" style={{ width: `${progress}%` }} /></div>
//             </div>
//             <div className="flex-1 overflow-y-auto px-5 py-6">
//               <p className="mb-4 px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A0A096]">Chapters</p>
//               <div className="space-y-2">
//                 {readingContent.map((chapter, index) => {
//                   const chapterPage = Math.max(1, Math.floor((index / readingContent.length) * totalPages) + 1);
//                   const nextChapterPage = index === readingContent.length - 1 ? totalPages : Math.max(chapterPage, Math.floor(((index + 1) / readingContent.length) * totalPages));
//                   const isActive = contentIndex === index;
//                   return (
//                     <button key={chapter.chapter} onClick={() => { goToPage(chapterPage); setShowContents(false); }} className={`group flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${isActive ? "border-[#A77B45]/40 bg-[#F0EDE5] shadow-sm" : "border-transparent hover:border-[#EAE5DC] hover:bg-white"}`}>
//                       <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-serif text-sm ${isActive ? "bg-[#203B30] text-[#F8F5EC]" : "bg-[#EEECE5] text-[#899084]"}`}>{String(index + 1).padStart(2, "0")}</div>
//                       <div className="min-w-0 flex-1">
//                         <p className={`text-[10px] font-medium uppercase tracking-[0.12em] ${isActive ? "text-[#A77B45]" : "text-[#A0A096]"}`}>{chapter.chapter}</p>
//                         <h3 className={`mt-1 truncate font-serif text-base ${isActive ? "text-[#203B30]" : "text-[#59645A]"}`}>{chapter.title}</h3>
//                         <p className="mt-1 text-[10px] text-[#A0A096]">Pages {chapterPage}–{nextChapterPage}</p>
//                       </div>
//                       {isActive ? <span className="rounded-full bg-[#DCE7DD] px-2.5 py-1 text-[10px] font-semibold text-[#315443]">Reading</span> : <ChevronRight size={16} className="text-[#B4B3A9] transition-transform group-hover:translate-x-1" />}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//             <div className="border-t border-[#EAE5DC] px-7 py-5"><p className="text-center text-[11px] text-[#899084]">Take your time. Enjoy every page.</p></div>
//           </aside>
//         </div>
//       )}
//  {/* My Reading Marks drawer */}
//       {showMarks && (
//         <div className="fixed inset-0 z-[110] flex justify-end" role="dialog" aria-modal="true" aria-labelledby="marks-title">
//           <button className="absolute inset-0 bg-[#17231C]/35 backdrop-blur-sm" onClick={() => setShowMarks(false)} aria-label="Close reading marks" />
//           <aside className="relative flex h-full w-full max-w-[440px] flex-col border-l border-[#E8E1D5] bg-[#FAF9F5] text-[#203B30] shadow-2xl animate-in slide-in-from-right duration-300">
//             <div className="flex items-center justify-between border-b border-[#EAE5DC] px-6 py-6">
//               <div>
//                 <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A77B45]">Your personal library</p>
//                 <h2 id="marks-title" className="mt-1 font-serif text-2xl">My Reading Marks</h2>
//                 <p className="mt-1 text-xs text-[#899084]">{highlights.length} highlights · {bookmarks.length} bookmarks</p>
//               </div>
//               <button onClick={() => setShowMarks(false)} className="rounded-full border border-[#E8E3D9] p-2.5 text-[#59645A] hover:bg-[#EEECE5]" aria-label="Close reading marks"><X size={18} /></button>
//             </div>
//             <div className="flex gap-2 border-b border-[#EAE5DC] px-6 py-3 text-[11px] text-[#899084]">
//               <span className="rounded-full bg-[#EEECE5] px-3 py-1.5">{highlights.length} Highlights & Notes</span>
//               <span className="rounded-full bg-[#EEECE5] px-3 py-1.5">{bookmarks.length} Bookmarks</span>
//             </div>
//             <div className="flex-1 space-y-4 overflow-y-auto p-5">
//               {highlights.length === 0 && bookmarks.length === 0 ? (
//                 <div className="flex h-full flex-col items-center justify-center px-6 text-center">
//                   <div className="mb-4 rounded-2xl bg-[#F0EDE5] p-4 text-[#A77B45]"><Highlighter size={28} /></div>
//                   <h3 className="font-serif text-xl text-[#203B30]">Your reading notes start here</h3>
//                   <p className="mt-2 max-w-[260px] text-xs leading-6 text-[#899084]">Select a passage while reading to save a highlight or personal note. You can also bookmark any page.</p>
//                 </div>
//               ) : (
//                 <>
//                   {bookmarks.map((page) => (
//                     <div key={`bookmark-${page}`} className="flex items-center justify-between rounded-xl border border-[#EAE5DC] bg-white p-4">
//                       <div className="flex items-center gap-3"><div className="rounded-lg bg-[#F0EDE5] p-2 text-[#A77B45]"><Bookmark size={16} /></div><div><p className="text-xs font-semibold text-[#203B30]">Bookmarked page {page}</p><p className="mt-1 text-[10px] text-[#899084]">{readingContent[Math.min(Math.floor(((page - 1) / totalPages) * readingContent.length), readingContent.length - 1)]?.title}</p></div></div>
//                       <div className="flex items-center gap-1">
//                         <button onClick={() => { goToPage(page); setShowMarks(false); }} className="rounded-lg px-3 py-2 text-xs font-semibold text-[#315443] hover:bg-[#F2EFE7]">Open</button>
//                         <button onClick={() => setBookmarks((previous) => previous.filter((item) => item !== page))} aria-label={`Remove bookmark for page ${page}`} className="rounded-lg p-2 text-[#899084] hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>
//                       </div>
//                     </div>
//                   ))}
//                   {highlights.map((item) => (
//                     <div key={item.id} className="rounded-xl border border-[#EAE5DC] bg-white p-4">
//                       <div className="mb-3 flex items-center justify-between gap-2">
//                         <span className="truncate text-[10px] font-semibold uppercase tracking-wider text-[#A77B45]">{readingContent[item.chapterIndex]?.title || "Chapter"} · Page {item.page}</span>
//                         <div className="flex shrink-0 items-center gap-1">
//                           <button onClick={() => addNoteToHighlight(item.id)} aria-label="Add or edit note" className="rounded-lg p-2 text-[#899084] hover:bg-[#F2EFE7] hover:text-[#203B30]"><MessageSquareText size={15} /></button>
//                           <button onClick={() => removeHighlight(item.id)} aria-label="Delete highlight" className="rounded-lg p-2 text-[#899084] hover:bg-red-50 hover:text-red-600"><Trash2 size={15} /></button>
//                         </div>
//                       </div>
//                       <button onClick={() => jumpToHighlight(item)} className="block w-full text-left">
//                         <p className="rounded-md p-3 font-serif text-sm leading-7 text-[#514333]" style={{ backgroundColor: highlightColors[item.color] || highlightColors.yellow }}>“{item.text}”</p>
//                       </button>
//                       {item.note && <div className="mt-3 border-l-2 border-[#A77B45] pl-3"><p className="text-[10px] font-semibold uppercase tracking-wider text-[#A77B45]">Your note</p><p className="mt-1 whitespace-pre-wrap text-xs leading-5 text-[#59645A]">{item.note}</p></div>}
//                       <button onClick={() => jumpToHighlight(item)} className="mt-3 text-xs font-semibold text-[#315443] hover:text-[#A77B45]">Return to passage →</button>
//                     </div>
//                   ))}
//                 </>
//               )}
//             </div>
//           </aside>
//         </div>
//       )}
//        {/* Reading canvas */}
//       <section className="mx-auto max-w-5xl px-4 pb-28 pt-10 sm:px-8 sm:pt-14">
//         <div className="mx-auto mb-4 flex max-w-[760px] items-center justify-between px-1 text-[10px]" style={{ color: colors.muted }}>
//           <span className="flex items-center gap-1.5"><Clock3 size={12} /> Your place is saved automatically</span>
//           <span>{pageHighlights.length} marks on this page</span>
//         </div>
//         <article className="mx-auto max-w-[760px] rounded-sm border px-6 py-12 shadow-sm sm:px-16 sm:py-16 md:px-20 md:py-20" style={{ backgroundColor: colors.foreground, borderColor: colors.border, color: colors.text }}>
//           <div className="mb-14 text-center">
//             <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.25em]" style={{ color: colors.muted }}>{currentContent.chapter}</p>
//             <h1 className="font-serif text-3xl font-medium leading-tight sm:text-4xl">{currentContent.title}</h1>
//             <div className="mx-auto mt-7 h-px w-12 bg-[#A77B45]" />
//           </div>
//           <div className="space-y-8 font-serif" style={{ fontSize: `${fontSize}px`, lineHeight }}>
//             {currentContent.paragraphs.map((paragraph, index) => (
//               <p
//                 key={`${contentIndex}-${index}`}
//                 data-paragraph-index={index}
//                 onMouseUp={handleTextSelection}
//                 onTouchEnd={() => window.setTimeout(handleTextSelection, 120)}
//                 className={index === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:mt-1 first-letter:text-5xl first-letter:font-semibold first-letter:text-[#A77B45]" : ""}
//               >
//                 {renderParagraph(paragraph, index)}
//               </p>
//             ))}
//           </div>
//           <div className="mt-20 flex items-center justify-center gap-3"><span className="h-px w-10" style={{ backgroundColor: colors.border }} /><span className="text-sm text-[#A77B45]">✦</span><span className="h-px w-10" style={{ backgroundColor: colors.border }} /></div>
//           <p className="mt-5 text-center font-serif text-xs" style={{ color: colors.muted }}>{currentPage}</p>
//         </article>
//         <div className="mx-auto mt-5 flex max-w-[760px] items-center justify-between px-1 text-[10px]" style={{ color: colors.muted }}>
//           <span>{lastSavedAt ? "Reading position saved" : "Saving your reading position"}</span>
//           <span>{currentPage >= totalPages ? "Book completed · 100%" : `${progress}% completed`}</span>
//         </div>
//       </section>

//       {/* Bottom reader controls: page navigation only */}
//       {!focusMode && (
//         <footer className="sticky bottom-0 z-30 border-t backdrop-blur-md" style={{ backgroundColor: colors.background, borderColor: colors.border }}>
//           <div className="mx-auto flex h-[76px] max-w-5xl items-center justify-center gap-5 px-3 sm:gap-8 sm:px-8">
//             <button
//               onClick={() => goToPage(currentPage - 1)}
//               disabled={currentPage <= 1}
//               aria-label="Previous page"
//               className="rounded-full p-2 transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-25"
//             >
//               <ChevronLeft size={21} />
//             </button>
//             <div className="w-36 text-center">
//               <p className="text-xs font-semibold">
//                 Page {currentPage} <span style={{ color: colors.muted }}>/ {totalPages}</span>
//               </p>
//               <div className="mt-2 h-1 w-full overflow-hidden rounded-full" style={{ backgroundColor: colors.border }}>
//                 <div className="h-full rounded-full transition-all duration-300" style={{ width: `${progress}%`, backgroundColor: "#A77B45" }} />
//               </div>
//             </div>
//             <button
//               onClick={() => goToPage(currentPage + 1)}
//               disabled={currentPage >= totalPages}
//               aria-label="Next page"
//               className="rounded-full p-2 transition hover:bg-black/5 disabled:cursor-not-allowed disabled:opacity-25"
//             >
//               <ChevronRight size={21} />
//             </button>
//           </div>
//         </footer>
//       )}
//     </main>
//   );
// }





// currect code




// "use client";

// import { useEffect, useRef, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { Suspense } from "react";
// import {
//   ArrowLeft,
//   ChevronLeft,
//   ChevronRight,
//   Loader2,
//   Check,
// } from "lucide-react";

// type Book = {
//   bookId: string;
//   title: string;
//   author?: string;
//   format: "PDF" | "EPUB";
// };

// type ReadingProgress = {
//   format?: "PDF" | "EPUB";
//   currentPage?: number;
//   totalPages?: number;
//   progress?: number;
//   cfi?: string;
// };

// type Bookmark = {
//   _id: string;
//   bookId: string;
//   format: "PDF" | "EPUB";
//   currentPage?: number;
//   cfi?: string;
//   label: string;
//   createdAt: string;
// };

// type BookNote = {
//   _id: string;
//   format: "PDF" | "EPUB";
//   currentPage?: number;
//   cfi?: string;
//   selectedText: string;
//   note: string;
//   color: "yellow" | "green" | "blue" | "pink";
//   createdAt: string;
// };

// // const USER_ID = "test-user-001"; // Temporary until authentication

// // export default function ReaderPage() {
// //   const params = useParams();
// function ReaderPageContent() {
//   const params = useParams();
//   const router = useRouter();

//   const id = String(params.id);

//   // Book state
//   const [book, setBook] = useState<Book | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Reading state
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(0);
//   const [savedProgress, setSavedProgress] = useState(false);

//   // Refs
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const pdfRef = useRef<any>(null);
//   const pdfLoadingTaskRef = useRef<any>(null);

//   const epubRef = useRef<any>(null);
//   const epubRenditionRef = useRef<any>(null);
//   const epubElementRef = useRef<HTMLDivElement>(null);

//   const fileUrl = `/api/books/${encodeURIComponent(id)}/file`;

//   const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
// const [showBookmarks, setShowBookmarks] = useState(false);
// const [bookmarkLoading, setBookmarkLoading] = useState(false);

// const [notes, setNotes] = useState<BookNote[]>([]);
// const [showNotes, setShowNotes] = useState(false);
// const [selectedText, setSelectedText] = useState("");
// const [selectedCFI, setSelectedCFI] = useState("");
// const [noteText, setNoteText] = useState("");
// const [highlightColor, setHighlightColor] =
//   useState<"yellow" | "green" | "blue" | "pink">("yellow");
// const [notesLoading, setNotesLoading] = useState(false);

// // async function loadNotes() {
// //   try {
// //     setNotesLoading(true);

// //     const query = new URLSearchParams({
// //       userId: USER_ID,
// //       bookId: id,
// //     });

// //     const response = await fetch(`/api/notes?${query}`);

// //     const data = await response.json();

// //     if (!response.ok) {
// //       throw new Error(data.message || "Unable to load notes");
// //     }

// //     setNotes(data.notes || []);
// //   } catch (error) {
// //     console.error("Notes loading error:", error);
// //   } finally {
// //     setNotesLoading(false);
// //   }
// // }

// async function loadNotes() {
//   try {
//     setNotesLoading(true);

//     const response = await fetch(
//       `/api/notes?bookId=${encodeURIComponent(id)}`
//     );

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Unable to load notes");
//     }

//     setNotes(data.notes || []);
//   } catch (error) {
//     console.error("Notes loading error:", error);
//   } finally {
//     setNotesLoading(false);
//   }
// }



// async function saveNote() {
//   if (!book || !selectedText.trim()) return;

//   // const payload = {
//   //   userId: USER_ID,
//   //   bookId: id,
//   //   format: book.format,
//   //   ...(book.format === "PDF"
//   //     ? { currentPage: page }
//   //     : { cfi: selectedCFI }),
//   //   selectedText,
//   //   note: noteText,
//   //   color: highlightColor,
//   // };

// const payload = {
//   bookId: id,
//   format: book.format,
//   ...(book.format === "PDF"
//     ? { currentPage: page }
//     : { cfi: selectedCFI }),
//   selectedText,
//   note: noteText,
//   color: highlightColor,
// };

//   try {
//     const response = await fetch("/api/notes", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(payload),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Unable to save note");
//     }

//     setSelectedText("");
//     setSelectedCFI("");
//     setNoteText("");

//     await loadNotes();
//   } catch (error) {
//     console.error("Save note error:", error);
//     alert("Unable to save note");
//   }
// }

// async function deleteNote(noteId: string) {
//   try {
//     // const query = new URLSearchParams({
//     //   userId: USER_ID,
//     //   noteId,
//     // });

//     // const response = await fetch(`/api/notes?${query}`, {
//     //   method: "DELETE",
//     // });



//     const query = new URLSearchParams({
//   noteId,
// });

// const response = await fetch(`/api/notes?${query}`, {
//   method: "DELETE",
// });

//     if (!response.ok) {
//       throw new Error("Unable to delete note");
//     }

//     setNotes((previous) =>
//       previous.filter((item) => item._id !== noteId)
//     );
//   } catch (error) {
//     console.error("Delete note error:", error);
//   }
// }


// // async function loadBookmarks() {
// //   try {
// //     setBookmarkLoading(true);

// //     const query = new URLSearchParams({
// //       userId: USER_ID,
// //       bookId: id,
// //     });

// //     const response = await fetch(
// //       `/api/bookmarks?${query.toString()}`
// //     );

// //     const data = await response.json();

// //     if (!response.ok) {
// //       throw new Error(data.message || "Unable to load bookmarks");
// //     }

// //     setBookmarks(data.bookmarks || []);
// //   } catch (error) {
// //     console.error("Bookmark loading error:", error);
// //   } finally {
// //     setBookmarkLoading(false);
// //   }
// // }




// async function loadBookmarks() {
//   try {
//     setBookmarkLoading(true);

//     const response = await fetch(
//       `/api/bookmarks?bookId=${encodeURIComponent(id)}`
//     );

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Unable to load bookmarks");
//     }

//     setBookmarks(data.bookmarks || []);
//   } catch (error) {
//     console.error("Bookmark loading error:", error);
//   } finally {
//     setBookmarkLoading(false);
//   }
// }

// async function addBookmark() {
//   if (!book) return;

//   try {
//     let bookmarkData: Record<string, unknown>;

//     if (book.format === "PDF") {
//       // bookmarkData = {
//       //   userId: USER_ID,
//       //   bookId: id,
//       //   format: "PDF",
//       //   currentPage: page,
//       //   label: `Page ${page}`,
//       // };

//       bookmarkData = {
//   bookId: id,
//   format: "PDF",
//   currentPage: page,
//   label: `Page ${page}`,
// };
//     } else {
//       const location = epubRenditionRef.current?.currentLocation();

//       const cfi = location?.start?.cfi;

//       if (!cfi) {
//         alert("Unable to get current EPUB location");
//         return;
//       }

//       // bookmarkData = {
//       //   userId: USER_ID,
//       //   bookId: id,
//       //   format: "EPUB",
//       //   cfi,
//       //   label: `Reading position ${Math.round(
//       //     (location.start.percentage || 0) * 100
//       //   )}%`,
//       // };


//       bookmarkData = {
//   bookId: id,
//   format: "EPUB",
//   cfi,
//   label: `Reading position ${Math.round(
//     (location.start.percentage || 0) * 100
//   )}%`,
// };
//     }

//     const response = await fetch("/api/bookmarks", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify(bookmarkData),
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Bookmark creation failed");
//     }

//     await loadBookmarks();
//   } catch (error) {
//     console.error("Bookmark creation error:", error);
//     alert("Unable to save bookmark");
//   }
// }

// async function openBookmark(bookmark: Bookmark) {
//   if (bookmark.format === "PDF" && bookmark.currentPage) {
//     setPage(bookmark.currentPage);
//   }

//   if (bookmark.format === "EPUB" && bookmark.cfi) {
//     const rendition = epubRenditionRef.current;

//     if (!rendition) return;

//     await rendition.display(bookmark.cfi);
//   }

//   setShowBookmarks(false);
// }

// async function deleteBookmark(bookmarkId: string) {
//   try {
//     // const query = new URLSearchParams({
//     //   userId: USER_ID,
//     //   bookmarkId,
//     // });

//     // const response = await fetch(
//     //   `/api/bookmarks?${query.toString()}`,
//     //   {
//     //     method: "DELETE",
//     //   }
//     // );


//     const query = new URLSearchParams({
//   bookmarkId,
// });

// const response = await fetch(`/api/bookmarks?${query}`, {
//   method: "DELETE",
// });

//     const data = await response.json();

//     if (!response.ok) {
//       throw new Error(data.message || "Unable to delete bookmark");
//     }

//     setBookmarks((previous) =>
//       previous.filter((item) => item._id !== bookmarkId)
//     );
//   } catch (error) {
//     console.error("Bookmark deletion error:", error);
//   }
// }

//   // Load saved reading progress
//   // async function loadReadingProgress(): Promise<ReadingProgress | null> {
//   //   try {
//   //     const query = new URLSearchParams({
//   //       userId: USER_ID,
//   //       bookId: id,
//   //     });

//   //     const response = await fetch(
//   //       `/api/reading-progress?${query.toString()}`
//   //     );

//   //     if (!response.ok) {
//   //       throw new Error("Unable to load reading progress");
//   //     }

//   //     const data = await response.json();

//   //     return data.success && data.progress
//   //       ? data.progress
//   //       : null;
//   //   } catch (err) {
//   //     console.error("Progress loading error:", err);
//   //     return null;
//   //   }
//   // }



//   async function loadReadingProgress(): Promise<ReadingProgress | null> {
//   try {
//     const response = await fetch(
//       `/api/reading-progress?bookId=${encodeURIComponent(id)}`
//     );

//     if (!response.ok) {
//       throw new Error("Unable to load reading progress");
//     }

//     const data = await response.json();

//     return data.success && data.progress
//       ? data.progress
//       : null;
//   } catch (error) {
//     console.error("Progress loading error:", error);
//     return null;
//   }
// }

//   // Save PDF progress
//   // async function saveReadingProgress(
//   //   currentPage: number,
//   //   total: number
//   // ) {
//   //   if (!id || !total || currentPage < 1) return;

//   //   try {
//   //     const response = await fetch("/api/reading-progress", {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //       },
//   //       body: JSON.stringify({
//   //         userId: USER_ID,
//   //         bookId: id,
//   //         format: "PDF",
//   //         currentPage,
//   //         totalPages: total,
//   //       }),
//   //     });

//   //     if (!response.ok) {
//   //       throw new Error("Unable to save PDF progress");
//   //     }

//   //     const data = await response.json();

//   //     if (data.success) {
//   //       setSavedProgress(true);
//   //     }
//   //   } catch (err) {
//   //     console.error("PDF progress save error:", err);
//   //     setSavedProgress(false);
//   //   }
//   // }


//   async function saveReadingProgress(
//   currentPage: number,
//   total: number
// ) {
//   if (!id || !total || currentPage < 1) return;

//   try {
//     const response = await fetch("/api/reading-progress", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         bookId: id,
//         format: "PDF",
//         currentPage,
//         totalPages: total,
//       }),
//     });

//     if (!response.ok) {
//       throw new Error("Unable to save PDF progress");
//     }

//     const data = await response.json();
//     setSavedProgress(Boolean(data.success));
//   } catch (error) {
//     console.error("PDF progress save error:", error);
//     setSavedProgress(false);
//   }
// }

//   // Save EPUB progress using CFI
//   // async function saveEPUBProgress(
//   //   cfi: string,
//   //   percentage: number
//   // ) {
//   //   if (!id || !cfi) return;

//   //   try {
//   //     const response = await fetch("/api/reading-progress", {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //       },
//   //       body: JSON.stringify({
//   //         userId: USER_ID,
//   //         bookId: id,
//   //         format: "EPUB",
//   //         cfi,
//   //         percentage: Math.min(
//   //           Math.max(percentage, 0),
//   //           100
//   //         ),
//   //       }),
//   //     });

//   //     if (!response.ok) {
//   //       throw new Error("Unable to save EPUB progress");
//   //     }

//   //     const data = await response.json();

//   //     if (data.success) {
//   //       setSavedProgress(true);
//   //     }
//   //   } catch (err) {
//   //     console.error("EPUB progress save error:", err);
//   //     setSavedProgress(false);
//   //   }
//   // }

//   async function saveEPUBProgress(
//   cfi: string,
//   percentage: number
// ) {
//   if (!id || !cfi) return;

//   try {
//     const response = await fetch("/api/reading-progress", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       body: JSON.stringify({
//         bookId: id,
//         format: "EPUB",
//         cfi,
//         percentage: Math.min(Math.max(percentage, 0), 100),
//       }),
//     });

//     if (!response.ok) {
//       throw new Error("Unable to save EPUB progress");
//     }

//     const data = await response.json();
//     setSavedProgress(Boolean(data.success));
//   } catch (error) {
//     console.error("EPUB progress save error:", error);
//     setSavedProgress(false);
//   }
// }

//   // Load book metadata
//   useEffect(() => {
//     let active = true;

//     async function loadBook() {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch(
//           `/api/books/${encodeURIComponent(id)}`
//         );

//         if (!response.ok) {
//           throw new Error("Unable to load book details");
//         }

//         const data = await response.json();
//         const loadedBook = data.book || data;

//         if (
//           !loadedBook?.bookId ||
//           !["PDF", "EPUB"].includes(loadedBook?.format)
//         ) {
//           throw new Error("Invalid book details received");
//         }

//         if (active) {
//           setBook(loadedBook);
//         }
//       } catch (err) {
//         if (active) {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "Book loading failed"
//           );
//         }
//       } finally {
//         if (active) {
//           setLoading(false);
//         }
//       }
//     }

//     loadBook();

//     return () => {
//       active = false;
//     };
//   }, [id]);

//   // Load PDF and restore saved page
//   useEffect(() => {
//     if (!book || book.format !== "PDF") return;

//     let active = true;
//     let loadingTask: any = null;

//     async function loadPDF() {
//       try {
//         setError("");
//         setSavedProgress(false);

//         const pdfjs = await import("pdfjs-dist");

//         pdfjs.GlobalWorkerOptions.workerSrc =
//           "/pdf.worker.min.mjs";

//         loadingTask = pdfjs.getDocument({
//           url: fileUrl,
//         });

//         pdfLoadingTaskRef.current = loadingTask;

//         const pdf = await loadingTask.promise;

//         if (!active) {
//           await loadingTask.destroy();
//           return;
//         }

//         pdfRef.current = pdf;

//         const saved = await loadReadingProgress();

//         if (!active) return;

//         const initialPage = Math.min(
//           Math.max(saved?.currentPage || 1, 1),
//           pdf.numPages
//         );

//         setTotalPages(pdf.numPages);
//         setPage(initialPage);
//       } catch (err) {
//         if (active) {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "Unable to open PDF"
//           );
//         }
//       }
//     }

//     loadPDF();

//     return () => {
//       active = false;

//       if (loadingTask) {
//         void loadingTask.destroy().catch((err: unknown) => {
//           console.error("PDF cleanup error:", err);
//         });
//       }

//       pdfRef.current = null;
//       pdfLoadingTaskRef.current = null;
//     };
//   }, [book, fileUrl]);

// //   useEffect(() => {
// //   if (id) {
// //     loadNotes();
// //   }
// // }, [id]);



// useEffect(() => {
//   if (!id) return;

//   loadNotes();
//   loadBookmarks();
// }, [id]);


//   // Render selected PDF page
//   useEffect(() => {
//     if (
//       !pdfRef.current ||
//       !canvasRef.current ||
//       book?.format !== "PDF"
//     ) {
//       return;
//     }

//     let active = true;
//     let renderTask: any = null;

//     async function renderPDFPage() {
//       try {
//         const pdf = pdfRef.current;
//         const pdfPage = await pdf.getPage(page);

//         if (!active) return;

//         const viewport = pdfPage.getViewport({
//           scale: 1.3,
//         });

//         const canvas = canvasRef.current;
//         if (!canvas) return;

//         const context = canvas.getContext("2d");
//         if (!context) return;

//         canvas.width = viewport.width;
//         canvas.height = viewport.height;

//         renderTask = pdfPage.render({
//           canvasContext: context,
//           viewport,
//         });

//         await renderTask.promise;

//         if (active) {
//           await saveReadingProgress(page, totalPages);
//         }
//       } catch (err: any) {
//         if (err?.name === "RenderingCancelledException") {
//           return;
//         }

//         if (active) {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "PDF rendering failed"
//           );
//         }
//       }
//     }

//     renderPDFPage();

//     return () => {
//       active = false;

//       if (renderTask) {
//         try {
//           renderTask.cancel();
//         } catch {
//           // Render task may already be complete.
//         }
//       }
//     };
//   }, [page, totalPages, book]);

//   // Load EPUB and restore saved CFI position
//   useEffect(() => {
//     if (
//       !book ||
//       book.format !== "EPUB" ||
//       !epubElementRef.current
//     ) {
//       return;
//     }

//     let active = true;
//     let publication: any = null;
//     let rendition: any = null;
//     let locationHandler: any = null;

//     async function loadEPUB() {
//       try {
//         setError("");
//         setSavedProgress(false);

//         const ePub = (await import("epubjs")).default;

//         publication = ePub(fileUrl);
//         epubRef.current = publication;

//         rendition = publication.renderTo(
//           epubElementRef.current!,
//           {
//             width: "100%",
//             height: "100%",
//             flow: "paginated",
//           }
//         );

//         epubRenditionRef.current = rendition;

//         // Generate locations to calculate reading percentage.
//         await publication.ready;

//         if (!active) return;

//         await publication.locations.generate(1000);

//         if (!active) return;

//         // Get previously saved position
//         const saved = await loadReadingProgress();

//         if (!active) return;

//         // Register location listener
//         locationHandler = (location: any) => {
//           if (!active || !location?.start?.cfi) return;

//           const cfi = location.start.cfi;

//           const rawPercentage =
//             location.start.percentage;

//           const percentage =
//             typeof rawPercentage === "number" &&
//             Number.isFinite(rawPercentage)
//               ? Math.round(rawPercentage * 100)
//               : 0;

//           setSavedProgress(false);

//           void saveEPUBProgress(cfi, percentage);
//         };

//         rendition.on("relocated", locationHandler);

//         // Restore saved EPUB CFI
//         if (saved?.cfi) {
//           await rendition.display(saved.cfi);
//         } else {
//           await rendition.display();
//         }
//       } catch (err) {
//         if (active) {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "Unable to open EPUB"
//           );
//         }
//       }
//     }

//     loadEPUB();

//     return () => {
//       active = false;

//       if (locationHandler && rendition) {
//         rendition.off("relocated", locationHandler);
//       }

//       rendition?.destroy();
//       publication?.destroy();

//       epubRef.current = null;
//       epubRenditionRef.current = null;
//     };
//   }, [book, fileUrl]);

//   // PDF page navigation
//   function changePDFPage(nextPage: number) {
//     if (nextPage < 1 || nextPage > totalPages) return;

//     setSavedProgress(false);
//     setPage(nextPage);
//   }

//   // EPUB navigation
//   function changeEPUBPage(direction: "next" | "prev") {
//     const rendition = epubRenditionRef.current;

//     if (!rendition) return;

//     setSavedProgress(false);

//     if (direction === "next") {
//       void rendition.next();
//     } else {
//       void rendition.prev();
//     }
//   }

  

//   // Loading state
//   if (loading) {
//     return (
//       <main className="min-h-screen flex items-center justify-center bg-neutral-950 text-white">
//         <Loader2 className="animate-spin" />
//         <span className="ml-2">Loading book...</span>
//       </main>
//     );
//   }

//   // Error state
//   if (error || !book) {
//     return (
//       <main className="min-h-screen flex flex-col items-center justify-center gap-4 bg-neutral-950 text-white p-6">
//         <p>{error || "Book not found"}</p>

//         <button
//           onClick={() => router.back()}
//           className="px-5 py-2 rounded-lg bg-white/10 hover:bg-white/20"
//         >
//           Go Back
//         </button>
//       </main>
//     );
//   }

//   // Reader UI
//   return (
//     <main className="min-h-screen bg-neutral-950 text-white flex flex-col">
//       <header className="h-16 border-b border-white/10 flex items-center px-4 gap-4">

//       <button
//   onClick={addBookmark}
//   className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm"
// >
//   + Bookmark
// </button>

// <button
//   onClick={() => setShowBookmarks(!showBookmarks)}
//   className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm"
// >
//   Bookmarks ({bookmarks.length})
// </button>
//         <button
//           onClick={() => router.back()}
//           aria-label="Go back"
//         >
//           <ArrowLeft />
//         </button>

//         <div className="min-w-0 flex-1">
//           <h1 className="font-semibold truncate">
//             {book.title}
//           </h1>

//           <p className="text-sm text-neutral-400">
//             {book.author}
//           </p>
//         </div>

//         {savedProgress && (
//           <span className="flex items-center gap-1 text-xs text-green-400">
//             <Check size={14} />
//             Saved
//           </span>
//         )}

//         <button
//   onClick={() => setShowNotes(!showNotes)}
//   className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm"
// >
//   Notes ({notes.length})
// </button>
//       </header>

//       {showNotes && (
//   <aside className="border-b border-white/10 bg-neutral-900 p-4 space-y-4">
//     <div className="flex justify-between items-center">
//       <h2 className="font-semibold">Notes & Highlights</h2>

//       <button onClick={() => setShowNotes(false)}>
//         Close
//       </button>
//     </div>

//     {selectedText && (
//       <div className="bg-white/5 rounded-lg p-3 space-y-3">
//         <p className="text-xs text-neutral-400">
//           Selected passage
//         </p>

//         <p className="text-sm">{selectedText}</p>

//         <div className="flex gap-2 flex-wrap">
//           {(["yellow", "green", "blue", "pink"] as const).map(
//             (color) => (
//               <button
//                 key={color}
//                 onClick={() => setHighlightColor(color)}
//                 className={`px-3 py-1 rounded-full text-xs ${
//                   highlightColor === color
//                     ? "ring-2 ring-white"
//                     : ""
//                 }`}
//                 style={{
//                   backgroundColor: color,
//                   color: "#111",
//                 }}
//               >
//                 {color}
//               </button>
//             )
//           )}
//         </div>

//         <textarea
//           value={noteText}
//           onChange={(event) => setNoteText(event.target.value)}
//           placeholder="Write your personal note..."
//           className="w-full rounded-lg bg-neutral-800 border border-white/10 p-3 text-sm"
//           rows={3}
//         />

//         <button
//           onClick={saveNote}
//           className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-500 text-white text-sm"
//         >
//           Save Highlight & Note
//         </button>
//       </div>
//     )}

//     <div className="space-y-2">
//       <h3 className="text-sm font-medium">
//         Saved Notes ({notes.length})
//       </h3>

//       {notesLoading ? (
//         <Loader2 className="animate-spin" />
//       ) : notes.length === 0 ? (
//         <p className="text-sm text-neutral-400">
//           No notes saved yet.
//         </p>
//       ) : (
//         notes.map((item) => (
//           <div
//             key={item._id}
//             className="rounded-lg bg-white/5 p-3 space-y-2"
//           >
//             <div className="flex justify-between gap-3">
//               <span className="text-xs text-neutral-400">
//                 {item.format === "PDF"
//                   ? `Page ${item.currentPage}`
//                   : "EPUB passage"}
//               </span>

//               <button
//                 onClick={() => deleteNote(item._id)}
//                 className="text-xs text-red-400"
//               >
//                 Delete
//               </button>
//             </div>

//             <p
//               className="text-sm rounded p-2 text-neutral-950"
//               style={{ backgroundColor: item.color }}
//             >
//               {item.selectedText}
//             </p>

//             {item.note && (
//               <p className="text-sm text-neutral-300">
//                 {item.note}
//               </p>
//             )}
//           </div>
//         ))
//       )}
//     </div>
//   </aside>
// )}

//       {showBookmarks && (
//   <aside className="border-b border-white/10 bg-neutral-900 p-4">
//     <div className="flex items-center justify-between mb-4">
//       <h2 className="font-semibold">My Bookmarks</h2>

//       <button
//         onClick={() => setShowBookmarks(false)}
//         className="text-sm text-neutral-400"
//       >
//         Close
//       </button>
//     </div>

//     {bookmarkLoading ? (
//       <Loader2 className="animate-spin" />
//     ) : bookmarks.length === 0 ? (
//       <p className="text-sm text-neutral-400">
//         No bookmarks saved yet.
//       </p>
//     ) : (
//       <div className="space-y-2 max-h-60 overflow-y-auto">
//         {bookmarks.map((bookmark) => (
//           <div
//             key={bookmark._id}
//             className="flex items-center gap-3 p-3 rounded-lg bg-white/5"
//           >
//             <button
//               onClick={() => openBookmark(bookmark)}
//               className="flex-1 text-left min-w-0"
//             >
//               <p className="text-sm font-medium truncate">
//                 {bookmark.label}
//               </p>

//               <p className="text-xs text-neutral-400">
//                 {bookmark.format} ·{" "}
//                 {new Date(bookmark.createdAt).toLocaleDateString()}
//               </p>
//             </button>

//             <button
//               onClick={() => deleteBookmark(bookmark._id)}
//               className="text-red-400 text-sm hover:text-red-300"
//             >
//               Delete
//             </button>
//           </div>
//         ))}
//       </div>
//     )}
//   </aside>
// )}

//       <section className="flex-1 flex justify-center overflow-auto p-4">
//         {book.format === "PDF" ? (
//           <canvas
//             ref={canvasRef}
//             className="max-w-full h-fit bg-white shadow-xl"
//           />
//         ) : (
//           <div
//             ref={epubElementRef}
//             className="w-full max-w-4xl h-[75vh] bg-white text-black"
//           />
//         )}
//       </section>

//       <footer className="h-16 border-t border-white/10 flex items-center justify-center gap-6">
//         {book.format === "PDF" ? (
//           <>
//             <button
//               disabled={page <= 1}
//               onClick={() => changePDFPage(page - 1)}
//               aria-label="Previous page"
//               className="disabled:opacity-30"
//             >
//               <ChevronLeft />
//             </button>

//             <span className="text-sm">
//               {page} / {totalPages}
//             </span>

//             <button
//               disabled={page >= totalPages}
//               onClick={() => changePDFPage(page + 1)}
//               aria-label="Next page"
//               className="disabled:opacity-30"
//             >
//               <ChevronRight />
//             </button>
//           </>
//         ) : (
//           <>
//             <button
//               onClick={() => changeEPUBPage("prev")}
//               aria-label="Previous section"
//             >
//               <ChevronLeft />
//             </button>

//             <span className="text-sm">EPUB Reader</span>

//             <button
//               onClick={() => changeEPUBPage("next")}
//               aria-label="Next section"
//             >
//               <ChevronRight />
//             </button>
//           </>
//         )}
//       </footer>
//     </main>
//   );
// }


// export default function ReaderPage() {
//   return (
//     <Suspense
//       fallback={
//         <div className="min-h-screen flex items-center justify-center bg-[#FAF9F5]">
//           <div className="text-center">
//             <div className="w-8 h-8 border-2 border-[#244B3A] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
//             <p className="text-sm text-[#777C73]">
//               Opening your book...
//             </p>
//           </div>
//         </div>
//       }
//     >
//       <ReaderPageContent />
//     </Suspense>
//   );
// }





// "use client";

// import {
//   Suspense,
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from "react";
// import { useParams, useRouter } from "next/navigation";
// import "pdfjs-dist/web/pdf_viewer.css";
// import {
//   ArrowLeft,
//   Bookmark,
//   BookOpen,
//   Check,
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   Download,
//   Headphones,
//   List,
//   Loader2,
//   Minus,
//   Moon,
//   MoreHorizontal,
//   Pause,
//   Play,
//   Plus,
//   Search,
//   Settings2,
//   Sun,
//   Trash2,
//   Volume2,
//   X,
//   Maximize2,
//   RotateCcw,
// } from "lucide-react";


// type Book = {
//   bookId: string;
//   title: string;
//   author?: string;
//   description?: string;
//   format: "PDF" | "EPUB";
// };

// type Progress = {
//   format?: "PDF" | "EPUB";
//   currentPage?: number;
//   totalPages?: number;
//   percentage?: number;
//   progress?: number;
//   cfi?: string;
// };

// type BookmarkItem = {
//   _id: string;
//   bookId: string;
//   format: "PDF" | "EPUB";
//   currentPage?: number;
//   cfi?: string;
//   label: string;
//   createdAt: string;
// };

// type NoteItem = {
//   _id: string;
//   format: "PDF" | "EPUB";
//   currentPage?: number;
//   cfi?: string;
//   selectedText: string;
//   note: string;
//   color: "yellow" | "green" | "blue" | "pink";
//   createdAt: string;
// };

// type TocItem = {
//   label: string;
//   href?: string;
//   page?: number;
//   items?: TocItem[];
// };

// type Theme = "light" | "dark" | "sepia";

// const COLORS = {
//   light: {
//     page: "#FAF9F5",
//     panel: "#FFFFFF",
//     text: "#25352D",
//     muted: "#777C73",
//     border: "#E8E6DE",
//     accent: "#244B3A",
//     reader: "#FFFFFF",
//   },
//   dark: {
//     page: "#171B19",
//     panel: "#202724",
//     text: "#F1F2ED",
//     muted: "#A2AAA3",
//     border: "#343D37",
//     accent: "#8DB69A",
//     reader: "#202724",
//   },
//   sepia: {
//     page: "#F2E8D5",
//     panel: "#F8F0E1",
//     text: "#493B2B",
//     muted: "#8B7862",
//     border: "#E0D1B8",
//     accent: "#725334",
//     reader: "#F8F0E1",
//   },
// };

// function ReaderPageContent() {
//   const params = useParams();
//   const router = useRouter();
//   const id = String(params.id || "");

//   // Book and reader state
//   const [book, setBook] = useState<Book | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(0);
//   const [percentage, setPercentage] = useState(0);
//   const [savedProgress, setSavedProgress] = useState(false);

//   // Reader settings
//   // const [theme, setTheme] = useState<Theme>("light");
//   const [fontSize, setFontSize] = useState(18);
//   const [lineHeight, setLineHeight] = useState(1.7);
//   const [fontFamily, setFontFamily] = useState("Georgia");
//   // const [zoom, setZoom] = useState(1.25);
//   const [showSettings, setShowSettings] = useState(false);

//   // Panels
//   const [activePanel, setActivePanel] = useState<
//     "toc" | "bookmarks" | "notes" | null
//   >(null);

//   const [toc, setToc] = useState<TocItem[]>([]);
//   const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
//   const [notes, setNotes] = useState<NoteItem[]>([]);
//   const [bookmarkLoading, setBookmarkLoading] = useState(false);
//   const [notesLoading, setNotesLoading] = useState(false);

//   // Selection and notes
//   const [selectedText, setSelectedText] = useState("");
//   const [selectedCFI, setSelectedCFI] = useState("");
//   const [noteText, setNoteText] = useState("");
//   const [highlightColor, setHighlightColor] =
//     useState<NoteItem["color"]>("yellow");

//   // Audio
//   const [speaking, setSpeaking] = useState(false);
//   const [speechPaused, setSpeechPaused] = useState(false);
//   const [speechRate, setSpeechRate] = useState(1);
//   const [audioText, setAudioText] = useState("");
//   const [audioPosition, setAudioPosition] = useState(0);

//   // Search
//   const [searchText, setSearchText] = useState("");
//   const [showSearch, setShowSearch] = useState(false);

//   // Refs
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const textLayerRef = useRef<HTMLDivElement | null>(null);
//   const pdfRef = useRef<any>(null);
//   const pdfTaskRef = useRef<any>(null);
//   const epubRef = useRef<any>(null);
//   const renditionRef = useRef<any>(null);
//   const epubElementRef = useRef<HTMLDivElement>(null);
//   const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
//   const speechChunksRef = useRef<string[]>([]);
//   const speechIndexRef = useRef(0);
//   const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

//   const [zoom, setZoom] = useState(1);
// const [theme, setTheme] = useState<"light" | "sepia" | "dark">("light");
// const [zoomMode, setZoomMode] = useState<"custom" | "width" | "page">("width");

// const readerContainerRef = useRef<HTMLDivElement | null>(null);
// const readerFullscreenRef = useRef<HTMLDivElement | null>(null);
  

//   const fileUrl = `/api/books/${encodeURIComponent(id)}/file`;
//   const colors = COLORS[theme];


// // reader setting updated

//   const changeZoom = (value: number) => {
//   const nextZoom = Math.min(2, Math.max(0.5, value));

//   setZoom(nextZoom);
//   setZoomMode("custom");
// };

// const fitWidth = async () => {
//   const pdf = pdfRef.current;
//   const container = readerContainerRef.current;

//   if (!pdf || !container) return;

//   const pdfPage = await pdf.getPage(page);
//   const viewport = pdfPage.getViewport({ scale: 1 });

//   const availableWidth = container.clientWidth - 40;
//   const nextZoom = Math.min(
//     2,
//     Math.max(0.5, availableWidth / viewport.width)
//   );

//   setZoom(nextZoom);
//   setZoomMode("width");
// };

// const fitPage = async () => {
//   const pdf = pdfRef.current;
//   const container = readerContainerRef.current;

//   if (!pdf || !container) return;

//   const pdfPage = await pdf.getPage(page);
//   const viewport = pdfPage.getViewport({ scale: 1 });

//   const availableWidth = container.clientWidth - 40;
//   const availableHeight = container.clientHeight - 40;

//   const nextZoom = Math.min(
//     2,
//     Math.max(
//       0.5,
//       Math.min(
//         availableWidth / viewport.width,
//         availableHeight / viewport.height
//       )
//     )
//   );

//   setZoom(nextZoom);
//   setZoomMode("page");
// };

// const toggleFullscreen = async () => {
//   const element = readerFullscreenRef.current;

//   if (!element) return;

//   if (!document.fullscreenElement) {
//     await element.requestFullscreen();
//   } else {
//     await document.exitFullscreen();
//   }
// };

// const resetReaderSettings = async () => {
//   setTheme("light");
//   setZoom(1);
//   setZoomMode("width");

//   localStorage.removeItem("booknest-reader-settings");

//   await fitWidth();
// };



// useEffect(() => {
//   const saved = localStorage.getItem("booknest-reader-settings");

//   if (!saved) return;

//   try {
//     const settings = JSON.parse(saved);

//     if (["light", "sepia", "dark"].includes(settings.theme)) {
//       setTheme(settings.theme);
//     }

//     if (
//       typeof settings.zoom === "number" &&
//       settings.zoom >= 0.5 &&
//       settings.zoom <= 2
//     ) {
//       setZoom(settings.zoom);
//     }
//   } catch {
//     localStorage.removeItem("booknest-reader-settings");
//   }
// }, []);

// useEffect(() => {
//   localStorage.setItem(
//     "booknest-reader-settings",
//     JSON.stringify({ theme, zoom })
//   );
// }, [theme, zoom]);



//   // Load user preferences
//   useEffect(() => {
//     try {
//       const saved = localStorage.getItem("booknest-reader-settings");
//       if (!saved) return;

//       const settings = JSON.parse(saved);

//       if (["light", "dark", "sepia"].includes(settings.theme)) {
//         setTheme(settings.theme);
//       }
//       if (Number.isFinite(settings.fontSize)) {
//         setFontSize(Math.min(30, Math.max(12, settings.fontSize)));
//       }
//       if (Number.isFinite(settings.lineHeight)) {
//         setLineHeight(Math.min(2.2, Math.max(1.2, settings.lineHeight)));
//       }
//       if (["Georgia", "Arial", "Verdana", "Times New Roman"].includes(settings.fontFamily)) {
//         setFontFamily(settings.fontFamily);
//       }
//       if (Number.isFinite(settings.zoom)) {
//         setZoom(Math.min(2.5, Math.max(0.75, settings.zoom)));
//       }
//     } catch {
//       // Ignore invalid local preferences.
//     }
//   }, []);

//   useEffect(() => {
//     localStorage.setItem(
//       "booknest-reader-settings",
//       JSON.stringify({ theme, fontSize, lineHeight, fontFamily, zoom })
//     );
//   }, [theme, fontSize, lineHeight, fontFamily, zoom]);

//   // Load book details
//   useEffect(() => {
//     if (!id) return;

//     let active = true;

//     async function loadBook() {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch(
//           `/api/books/${encodeURIComponent(id)}`
//         );

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(data.message || "Unable to load book");
//         }

//         const loadedBook = data.book || data;

//         if (
//           !loadedBook?.bookId ||
//           !["PDF", "EPUB"].includes(loadedBook.format)
//         ) {
//           throw new Error("Invalid book information");
//         }

//         if (active) setBook(loadedBook);
//       } catch (err) {
//         if (active) {
//           setError(
//             err instanceof Error ? err.message : "Unable to open book"
//           );
//         }
//       } finally {
//         if (active) setLoading(false);
//       }
//     }

//     loadBook();

//     return () => {
//       active = false;
//     };
//   }, [id]);

//   // Load bookmarks
//   const loadBookmarks = useCallback(async () => {
//     try {
//       setBookmarkLoading(true);

//       const response = await fetch(
//         `/api/bookmarks?bookId=${encodeURIComponent(id)}`
//       );
//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Unable to load bookmarks");
//       }

//       setBookmarks(data.bookmarks || []);
//     } catch (err) {
//       console.error("Bookmark loading error:", err);
//     } finally {
//       setBookmarkLoading(false);
//     }
//   }, [id]);

//   // Load notes
//   const loadNotes = useCallback(async () => {
//     try {
//       setNotesLoading(true);

//       const response = await fetch(
//         `/api/notes?bookId=${encodeURIComponent(id)}`
//       );
//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Unable to load notes");
//       }

//       setNotes(data.notes || []);
//     } catch (err) {
//       console.error("Notes loading error:", err);
//     } finally {
//       setNotesLoading(false);
//     }
//   }, [id]);

//   // Load saved progress
//   const loadProgress = useCallback(async () => {
//     try {
//       const response = await fetch(
//         `/api/reading-progress?bookId=${encodeURIComponent(id)}`
//       );

//       if (!response.ok) {
//         throw new Error("Unable to load reading progress");
//       }

//       const data = await response.json();
//       return data.success ? data.progress : null;
//     } catch (err) {
//       console.error("Progress loading error:", err);
//       return null;
//     }
//   }, [id]);

//   useEffect(() => {
//     if (!id) return;
//     loadBookmarks();
//     loadNotes();
//   }, [id, loadBookmarks, loadNotes]);

//   // Save progress
//   const saveProgress = useCallback(
//     async (payload: Record<string, unknown>) => {
//       try {
//         const response = await fetch("/api/reading-progress", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ bookId: id, ...payload }),
//         });

//         if (!response.ok) {
//           throw new Error("Unable to save reading progress");
//         }

//         const data = await response.json();
//         setSavedProgress(Boolean(data.success));
//       } catch (err) {
//         console.error("Progress save error:", err);
//         setSavedProgress(false);
//       }
//     },
//     [id]
//   );

//   // Debounce progress writes
//   const queueProgressSave = useCallback(
//     (payload: Record<string, unknown>) => {
//       if (saveTimerRef.current) clearTimeout(saveTimerRef.current);

//       saveTimerRef.current = setTimeout(() => {
//         void saveProgress(payload);
//       }, 700);
//     },
//     [saveProgress]
//   );

//   // PDF loading
//   useEffect(() => {
//     if (!book || book.format !== "PDF") return;

//     let active = true;
//     let task: any = null;

//     async function loadPDF() {
//       try {
//         setError("");

//         const pdfjs = await import("pdfjs-dist");
//         pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

//         task = pdfjs.getDocument({ url: fileUrl });
//         pdfTaskRef.current = task;

//         const pdf = await task.promise;

//         if (!active) {
//           await task.destroy();
//           return;
//         }

//         pdfRef.current = pdf;
//         setTotalPages(pdf.numPages);

//         const saved: Progress | null = await loadProgress();

//         if (!active) return;

//         const initialPage = Math.min(
//           Math.max(saved?.currentPage || 1, 1),
//           pdf.numPages
//         );

//         setPage(initialPage);
//         setPercentage(
//           Math.round(
//             ((initialPage - 1) / Math.max(pdf.numPages, 1)) * 100
//           )
//         );

//         try {
//           const outline = await pdf.getOutline();

//           if (outline?.length) {
//             const items: TocItem[] = [];

//             async function parseOutline(entries: any[]): Promise<TocItem[]> {
//               const result: TocItem[] = [];

//               for (const entry of entries) {
//                 let targetPage: number | undefined;

//                 try {
//                   if (entry.dest) {
//                     const destination =
//                       typeof entry.dest === "string"
//                         ? await pdf.getDestination(entry.dest)
//                         : entry.dest;

//                     if (destination) {
//                       const pageIndex = await pdf.getPageIndex(
//                         destination[0]
//                       );
//                       targetPage = pageIndex + 1;
//                     }
//                   }
//                 } catch {
//                   targetPage = undefined;
//                 }

//                 result.push({
//                   label: entry.title || "Untitled section",
//                   page: targetPage,
//                   items: entry.items?.length
//                     ? await parseOutline(entry.items)
//                     : [],
//                 });
//               }

//               return result;
//             }

//             items.push(...(await parseOutline(outline)));
//             setToc(items);
//           }
//         } catch (err) {
//           console.warn("PDF outline unavailable:", err);
//         }
//       } catch (err) {
//         if (active) {
//           setError(
//             err instanceof Error ? err.message : "Unable to open PDF"
//           );
//         }
//       }
//     }

//     loadPDF();

//     return () => {
//       active = false;

//       if (task) {
//         void task.destroy().catch(() => {});
//       }

//       pdfRef.current = null;
//       pdfTaskRef.current = null;
//     };
//   }, [book, fileUrl, loadProgress]);

//   // Render PDF page and extract text for audio
//   // useEffect(() => {
//   //   if (!pdfRef.current || !canvasRef.current || book?.format !== "PDF") {
//   //     return;
//   //   }

//   //   let active = true;
//   //   let renderTask: any = null;

//   //   async function renderPage() {
//   //     try {
//   //       const pdf = pdfRef.current;
//   //       const pdfPage = await pdf.getPage(page);

//   //       if (!active) return;

//   //       const viewport = pdfPage.getViewport({ scale: zoom });
//   //       const canvas = canvasRef.current;
//   //       const context = canvas?.getContext("2d");

//   //       if (!canvas || !context) return;

//   //       canvas.width = viewport.width;
//   //       canvas.height = viewport.height;

//   //       renderTask = pdfPage.render({
//   //         canvasContext: context,
//   //         viewport,
//   //       });

//   //       await renderTask.promise;

//   //       if (!active) return;

//   //       const textContent = await pdfPage.getTextContent();
//   //       const text = textContent.items
//   //         .map((item: any) => item.str || "")
//   //         .join(" ")
//   //         .trim();

//   //       setAudioText(text);
//   //       setPercentage(
//   //         Math.round((page / Math.max(totalPages, 1)) * 100)
//   //       );

//   //       queueProgressSave({
//   //         format: "PDF",
//   //         currentPage: page,
//   //         totalPages,
//   //       });
//   //     } catch (err: any) {
//   //       if (err?.name === "RenderingCancelledException") return;

//   //       if (active) {
//   //         setError(
//   //           err instanceof Error ? err.message : "PDF rendering failed"
//   //         );
//   //       }
//   //     }
//   //   }

//   //   renderPage();

//   //   return () => {
//   //     active = false;
//   //     if (renderTask) {
//   //       try {
//   //         renderTask.cancel();
//   //       } catch {}
//   //     }
//   //   };
//   // }, [page, totalPages, zoom, book, queueProgressSave]);




// // Render PDF page, text layer and extract text for audio
// useEffect(() => {
//   if (
//     !pdfRef.current ||
//     !canvasRef.current ||
//     !textLayerRef.current ||
//     book?.format !== "PDF"
//   ) {
//     return;
//   }

//   let active = true;
//   let renderTask: any = null;

//   async function renderPage() {
//     try {
//       const pdf = pdfRef.current;
//       const pdfPage = await pdf.getPage(page);

//       if (!active) return;

//       const viewport = pdfPage.getViewport({ scale: zoom });
//       const canvas = canvasRef.current;
//       const textLayerDiv = textLayerRef.current;
//       const context = canvas?.getContext("2d");

//       if (!canvas || !context || !textLayerDiv) return;

//       // Render PDF canvas
//       canvas.width = Math.ceil(viewport.width);
//       canvas.height = Math.ceil(viewport.height);
//       canvas.style.width = `${viewport.width}px`;
//       canvas.style.height = `${viewport.height}px`;

//       renderTask = pdfPage.render({
//         canvasContext: context,
//         viewport,
//       });

//       await renderTask.promise;

//       if (!active) return;

//       // Create selectable PDF text layer
//       const textContent = await pdfPage.getTextContent();

//       textLayerDiv.innerHTML = "";
//       textLayerDiv.style.width = `${viewport.width}px`;
//       textLayerDiv.style.height = `${viewport.height}px`;

//       const { TextLayer } = await import("pdfjs-dist");

//       const textLayer = new TextLayer({
//         textContentSource: textContent,
//         container: textLayerDiv,
//         viewport,
//       });

//       await textLayer.render();

//       if (!active) return;

//       const text = textContent.items
//         .map((item: any) => item.str || "")
//         .join(" ")
//         .trim();

//       setAudioText(text);

//       setPercentage(
//         Math.round((page / Math.max(totalPages, 1)) * 100)
//       );

//       queueProgressSave({
//         format: "PDF",
//         currentPage: page,
//         totalPages,
//       });
//     } catch (err: any) {
//       if (err?.name === "RenderingCancelledException") return;

//       if (active) {
//         setError(
//           err instanceof Error ? err.message : "PDF rendering failed"
//         );
//       }
//     }
//   }

//   renderPage();

//   return () => {
//     active = false;

//     if (renderTask) {
//       try {
//         renderTask.cancel();
//       } catch {}
//     }

//     if (textLayerRef.current) {
//       textLayerRef.current.innerHTML = "";
//     }
//   };
// }, [page, totalPages, zoom, book, queueProgressSave]);


//   // EPUB loading
//   useEffect(() => {
//     if (
//       !book ||
//       book.format !== "EPUB" ||
//       !epubElementRef.current
//     ) {
//       return;
//     }

//     let active = true;
//     let publication: any = null;
//     let rendition: any = null;
//     let locationHandler: any = null;

//     async function loadEPUB() {
//       try {
//         setError("");

//         const ePub = (await import("epubjs")).default;

//         publication = ePub(fileUrl);
//         epubRef.current = publication;

//         rendition = publication.renderTo(epubElementRef.current!, {
//           width: "100%",
//           height: "100%",
//           flow: "paginated",
//           spread: "auto",
//         });



//         rendition.on("selected", (cfiRange: string, contents: any) => {
//   const selection = contents?.window?.getSelection();
//   const text = selection?.toString().trim();

//   if (!text || !cfiRange) return;

//   setSelectedText(text.slice(0, 10000));
//   setSelectedCFI(cfiRange);
//   setActivePanel("notes");
// });

//         renditionRef.current = rendition;

//         await publication.ready;

//         if (!active) return;

//         try {
//           const navigation = await publication.loaded.navigation;

//           function mapToc(items: any[]): TocItem[] {
//             return (items || []).map((item: any) => ({
//               label: item.label || "Untitled chapter",
//               href: item.href,
//               items: mapToc(item.subitems || []),
//             }));
//           }

//           setToc(mapToc(navigation.toc));
//         } catch (err) {
//           console.warn("EPUB navigation unavailable:", err);
//         }

//         await publication.locations.generate(1000);

//         if (!active) return;

//         const saved: Progress | null = await loadProgress();

//         if (!active) return;

//         locationHandler = (location: any) => {
//           if (!active || !location?.start?.cfi) return;

//           const cfi = location.start.cfi;
//           const raw = location.start.percentage || 0;
//           const nextPercentage = Math.round(raw * 100);

//           setPercentage(nextPercentage);

//           queueProgressSave({
//             format: "EPUB",
//             cfi,
//             percentage: nextPercentage,
//           });

//           try {
//             const contents = rendition.getContents();
//             const text = contents
//               .map((content: any) =>
//                 content.document?.body?.innerText || ""
//               )
//               .join(" ")
//               .trim();

//             if (text) setAudioText(text);
//           } catch {}
//         };

//         rendition.on("relocated", locationHandler);

//         if (saved?.cfi) {
//           await rendition.display(saved.cfi);
//         } else {
//           await rendition.display();
//         }
//       } catch (err) {
//         if (active) {
//           setError(
//             err instanceof Error ? err.message : "Unable to open EPUB"
//           );
//         }
//       }
//     }

//     loadEPUB();

//     return () => {
//       active = false;

//       if (locationHandler && rendition) {
//         rendition.off("relocated", locationHandler);
//       }

//       rendition?.destroy();
//       publication?.destroy();

//       epubRef.current = null;
//       renditionRef.current = null;
//     };
//   }, [book, fileUrl, loadProgress, queueProgressSave]);

//   // Apply theme and typography to EPUB content
//   useEffect(() => {
//     const rendition = renditionRef.current;
//     if (!rendition) return;

//     try {
//       rendition.themes.default({
//         body: {
//           color: colors.text,
//           background: colors.reader,
//           "font-family": fontFamily,
//           "font-size": `${fontSize}px`,
//           "line-height": String(lineHeight),
//         },
//         p: {
//           "line-height": String(lineHeight),
//         },
//       });

//       rendition.themes.select("default");
//     } catch (err) {
//       console.warn("Unable to apply EPUB theme:", err);
//     }
//   }, [theme, fontFamily, fontSize, lineHeight, book]);

//   // Page navigation
//   function changePDFPage(nextPage: number) {
//     if (nextPage < 1 || nextPage > totalPages) return;
//     setSavedProgress(false);
//     setPage(nextPage);
//   }

//   function changeEPUBPage(direction: "next" | "prev") {
//     const rendition = renditionRef.current;
//     if (!rendition) return;

//     setSavedProgress(false);

//     if (direction === "next") {
//       void rendition.next();
//     } else {
//       void rendition.prev();
//     }
//   }

//   // Add bookmark
//   async function addBookmark() {
//     if (!book) return;

//     try {
//       let payload: Record<string, unknown>;

//       if (book.format === "PDF") {
//         payload = {
//           bookId: id,
//           format: "PDF",
//           currentPage: page,
//           label: `Page ${page}`,
//         };
//       } else {
//         const location = renditionRef.current?.currentLocation();
//         const cfi = location?.start?.cfi;

//         if (!cfi) {
//           alert("Unable to determine EPUB location");
//           return;
//         }

//         payload = {
//           bookId: id,
//           format: "EPUB",
//           cfi,
//           label: `Reading position ${Math.round(
//             (location.start.percentage || 0) * 100
//           )}%`,
//         };
//       }

//       const response = await fetch("/api/bookmarks", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Unable to save bookmark");
//       }

//       await loadBookmarks();
//     } catch (err) {
//       console.error("Bookmark save error:", err);
//       alert(err instanceof Error ? err.message : "Unable to save bookmark");
//     }
//   }

//   // Open bookmark
//   async function openBookmark(item: BookmarkItem) {
//     if (item.format === "PDF" && item.currentPage) {
//       setPage(item.currentPage);
//     }

//     if (item.format === "EPUB" && item.cfi) {
//       await renditionRef.current?.display(item.cfi);
//     }

//     setActivePanel(null);
//   }

//   // Delete bookmark
//   async function deleteBookmark(bookmarkId: string) {
//     try {
//       const response = await fetch(
//         `/api/bookmarks?bookmarkId=${encodeURIComponent(bookmarkId)}`,
//         { method: "DELETE" }
//       );

//       if (!response.ok) throw new Error("Unable to delete bookmark");

//       setBookmarks((items) =>
//         items.filter((item) => item._id !== bookmarkId)
//       );
//     } catch (err) {
//       console.error(err);
//       alert("Unable to delete bookmark");
//     }
//   }

//   // Capture text selection for notes/highlights
//   function captureSelection() {
//     const selection = window.getSelection();
//     const text = selection?.toString().trim() || "";

//     if (!text) return;

//     setSelectedText(text.slice(0, 10000));

//     if (book?.format === "EPUB") {
//       try {
//         const range = selection?.getRangeAt(0);
//         if (range) {
//           const cfi = renditionRef.current?.getRange(range);
//           if (cfi) setSelectedCFI(cfi);
//         }
//       } catch (err) {
//         console.warn("Unable to get selected EPUB location:", err);
//       }
//     } else {
//       setSelectedCFI("");
//     }

//     setActivePanel("notes");
//   }

//   // Save note/highlight
//   async function saveNote() {
//     if (!book || !selectedText.trim()) return;

//     if (book.format === "EPUB" && !selectedCFI) {
//       alert("Please select text inside the EPUB reader.");
//       return;
//     }

//     try {
//       const payload = {
//         bookId: id,
//         format: book.format,
//         ...(book.format === "PDF"
//           ? { currentPage: page }
//           : { cfi: selectedCFI }),
//         selectedText,
//         note: noteText,
//         color: highlightColor,
//       };

//       const response = await fetch("/api/notes", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Unable to save note");
//       }

//       setSelectedText("");
//       setSelectedCFI("");
//       setNoteText("");

//       window.getSelection()?.removeAllRanges();

//       await loadNotes();
//     } catch (err) {
//       console.error("Note save error:", err);
//       alert(err instanceof Error ? err.message : "Unable to save note");
//     }
//   }

//   // Delete note
//   async function deleteNote(noteId: string) {
//     try {
//       const response = await fetch(
//         `/api/notes?noteId=${encodeURIComponent(noteId)}`,
//         { method: "DELETE" }
//       );

//       if (!response.ok) throw new Error("Unable to delete note");

//       setNotes((items) => items.filter((item) => item._id !== noteId));
//     } catch (err) {
//       console.error(err);
//       alert("Unable to delete note");
//     }
//   }

//   // Navigate to TOC entry
//   async function openTocItem(item: TocItem) {
//     if (book?.format === "PDF" && item.page) {
//       setPage(item.page);
//     } else if (book?.format === "EPUB" && item.href) {
//       await renditionRef.current?.display(item.href);
//     }

//     setActivePanel(null);
//   }

//   // Text-to-speech
//   function stopSpeech() {
//     if (typeof window !== "undefined" && "speechSynthesis" in window) {
//       window.speechSynthesis.cancel();
//     }

//     setSpeaking(false);
//     setSpeechPaused(false);
//     speechChunksRef.current = [];
//     speechIndexRef.current = 0;
//   }

//   function speakChunk(index: number) {
//     if (!("speechSynthesis" in window)) return;

//     const chunks = speechChunksRef.current;

//     if (index >= chunks.length) {
//       setSpeaking(false);
//       setSpeechPaused(false);
//       return;
//     }

//     speechIndexRef.current = index;

//     const utterance = new SpeechSynthesisUtterance(chunks[index]);
//     utterance.rate = speechRate;
//     utterance.onend = () => {
//       if (speechIndexRef.current === index) {
//         speakChunk(index + 1);
//       }
//     };
//     utterance.onerror = () => {
//       setSpeaking(false);
//       setSpeechPaused(false);
//     };

//     speechRef.current = utterance;
//     window.speechSynthesis.speak(utterance);
//     setSpeaking(true);
//     setSpeechPaused(false);
//   }

//   function startSpeech() {
//     if (!("speechSynthesis" in window)) {
//       alert("Text-to-speech is not supported in this browser.");
//       return;
//     }

//     const text = audioText.trim();

//     if (!text) {
//       alert("No readable text is available on this page yet.");
//       return;
//     }

//     stopSpeech();

//     const sentences =
//       text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];

//     speechChunksRef.current = sentences
//       .map((sentence) => sentence.trim())
//       .filter(Boolean);

//     speakChunk(0);
//   }

//   function pauseSpeech() {
//     if (!("speechSynthesis" in window)) return;

//     if (window.speechSynthesis.paused) {
//       window.speechSynthesis.resume();
//       setSpeechPaused(false);
//     } else {
//       window.speechSynthesis.pause();
//       setSpeechPaused(true);
//     }
//   }

//   useEffect(() => {
//     return () => {
//       if (typeof window !== "undefined" && "speechSynthesis" in window) {
//         window.speechSynthesis.cancel();
//       }

//       if (saveTimerRef.current) {
//         clearTimeout(saveTimerRef.current);
//       }
//     };
//   }, []);

//   // Keyboard shortcuts
//   useEffect(() => {
//     function handleKeyDown(event: KeyboardEvent) {
//       const target = event.target as HTMLElement | null;

//       if (
//         target?.tagName === "INPUT" ||
//         target?.tagName === "TEXTAREA" ||
//         target?.isContentEditable
//       ) {
//         return;
//       }

//       if (event.key === "ArrowRight") {
//         if (book?.format === "PDF") changePDFPage(page + 1);
//         else changeEPUBPage("next");
//       }

//       if (event.key === "ArrowLeft") {
//         if (book?.format === "PDF") changePDFPage(page - 1);
//         else changeEPUBPage("prev");
//       }

//       if (event.key.toLowerCase() === "b") {
//         void addBookmark();
//       }

//       if (event.key === "Escape") {
//         setActivePanel(null);
//         setShowSettings(false);
//         setShowSearch(false);
//       }
//     }

//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   });

//   const downloadUrl = `/api/books/${encodeURIComponent(id)}/download`;

//   if (loading) {
//     return (
//       <main className="min-h-screen flex items-center justify-center bg-[#FAF9F5] text-[#244B3A]">
//         <Loader2 className="animate-spin mr-3" />
//         Opening your book...
//       </main>
//     );
//   }

//   if (error || !book) {
//     return (
//       <main className="min-h-screen flex flex-col items-center justify-center gap-4 bg-[#FAF9F5] text-[#244B3A] p-6">
//         <BookOpen size={36} />
//         <p className="text-center">{error || "Book not found"}</p>
//         <button
//           onClick={() => router.back()}
//           className="rounded-xl bg-[#244B3A] px-5 py-3 text-white"
//         >
//           Go back
//         </button>
//       </main>
//     );
//   }

//   return (
//     <main
//       className="min-h-screen flex flex-col"
//       style={{
//         background: colors.page,
//         color: colors.text,
//       }}
//       onMouseUp={captureSelection}
//       onTouchEnd={captureSelection}
//     >
//       {/* Top navigation */}
//       <header
//         className="sticky top-0 z-40 flex min-h-16 items-center gap-3 border-b px-3 sm:px-6"
//         style={{
//           background: colors.panel,
//           borderColor: colors.border,
//         }}
//       >
//         <button
//           onClick={() => router.back()}
//           className="rounded-lg p-2 hover:bg-black/5"
//           aria-label="Go back"
//         >
//           <ArrowLeft size={20} />
//         </button>

//         <div className="min-w-0 flex-1">
//           <h1 className="truncate text-sm font-semibold sm:text-base">
//             {book.title}
//           </h1>
//           <p className="truncate text-xs" style={{ color: colors.muted }}>
//             {book.author || "BookNest Reader"} · {book.format}
//           </p>
//         </div>

//         {savedProgress && (
//           <span
//             className="hidden items-center gap-1 text-xs sm:flex"
//             style={{ color: colors.accent }}
//           >
//             <Check size={14} /> Saved
//           </span>
//         )}

//         <button
//           onClick={() => setActivePanel("toc")}
//           className="rounded-lg p-2 hover:bg-black/5"
//           title="Table of contents"
//         >
//           <List size={19} />
//         </button>

//         <button
//           onClick={() => setActivePanel("bookmarks")}
//           className="rounded-lg p-2 hover:bg-black/5"
//           title="Bookmarks"
//         >
//           <Bookmark size={19} />
//         </button>

//         <button
//           onClick={() => setShowSettings(!showSettings)}
//           className="rounded-lg p-2 hover:bg-black/5"
//           title="Reader settings"
//         >
//           <Settings2 size={19} />
//         </button>

//         <a
//           href={downloadUrl}
//           className="hidden rounded-lg p-2 hover:bg-black/5 sm:inline-flex"
//           title="Download book"
//           aria-label="Download book"
//         >
//           <Download size={19} />
//         </a>

//         <button
//           onClick={() => setActivePanel("notes")}
//           className="rounded-lg p-2 hover:bg-black/5"
//           title="Notes and highlights"
//         >
//           <MoreHorizontal size={20} />
//         </button>
//       </header>

//       {/* Progress bar */}
//       <div className="h-1 w-full" style={{ background: colors.border }}>
//         <div
//           className="h-full transition-all"
//           style={{
//             width: `${Math.min(100, Math.max(0, percentage))}%`,
//             background: colors.accent,
//           }}
//         />
//       </div>

//       {/* Settings panel */}
//       {/* {showSettings && (
//         <section
//           className="sticky top-16 z-30 border-b p-4 shadow-sm"
//           style={{
//             background: colors.panel,
//             borderColor: colors.border,
//           }}
//         >
//           <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
//             <div>
//               <p className="mb-2 text-xs font-semibold">Appearance</p>
//               <div className="flex gap-2">
//                 {(["light", "sepia", "dark"] as Theme[]).map((item) => (
//                   <button
//                     key={item}
//                     onClick={() => setTheme(item)}
//                     className="rounded-lg border px-3 py-2 text-xs capitalize"
//                     style={{
//                       borderColor:
//                         theme === item ? colors.accent : colors.border,
//                       background:
//                         theme === item ? colors.page : "transparent",
//                     }}
//                   >
//                     {item === "light" ? (
//                       <Sun size={15} className="inline mr-1" />
//                     ) : item === "dark" ? (
//                       <Moon size={15} className="inline mr-1" />
//                     ) : null}
//                     {item}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <p className="mb-2 text-xs font-semibold">Font size</p>
//               <div className="flex items-center gap-3">
//                 <button
//                   onClick={() => setFontSize((v) => Math.max(12, v - 1))}
//                   className="rounded-lg border p-2"
//                   style={{ borderColor: colors.border }}
//                 >
//                   <Minus size={15} />
//                 </button>
//                 <span className="text-sm">{fontSize}px</span>
//                 <button
//                   onClick={() => setFontSize((v) => Math.min(30, v + 1))}
//                   className="rounded-lg border p-2"
//                   style={{ borderColor: colors.border }}
//                 >
//                   <Plus size={15} />
//                 </button>
//               </div>
//             </div>

//             <div>
//               <p className="mb-2 text-xs font-semibold">Font family</p>
//               <select
//                 value={fontFamily}
//                 onChange={(e) => setFontFamily(e.target.value)}
//                 className="w-full rounded-lg border bg-transparent p-2 text-sm"
//                 style={{ borderColor: colors.border }}
//               >
//                 <option value="Georgia">Georgia</option>
//                 <option value="Arial">Arial</option>
//                 <option value="Verdana">Verdana</option>
//                 <option value="Times New Roman">Times New Roman</option>
//               </select>
//             </div>

//             <div>
//               <p className="mb-2 text-xs font-semibold">Line spacing</p>
//               <select
//                 value={lineHeight}
//                 onChange={(e) => setLineHeight(Number(e.target.value))}
//                 className="w-full rounded-lg border bg-transparent p-2 text-sm"
//                 style={{ borderColor: colors.border }}
//               >
//                 <option value={1.3}>Compact</option>
//                 <option value={1.5}>Normal</option>
//                 <option value={1.7}>Relaxed</option>
//                 <option value={2}>Wide</option>
//               </select>
//             </div>
//           </div>

//           {book.format === "PDF" && (
//             <div className="mx-auto mt-4 flex max-w-5xl items-center gap-3">
//               <span className="text-xs font-semibold">PDF zoom</span>
//               <button
//                 onClick={() => setZoom((v) => Math.max(0.75, v - 0.1))}
//                 className="rounded-lg border p-2"
//                 style={{ borderColor: colors.border }}
//               >
//                 <Minus size={14} />
//               </button>
//               <span className="text-xs">{Math.round(zoom * 100)}%</span>
//               <button
//                 onClick={() => setZoom((v) => Math.min(2.5, v + 0.1))}
//                 className="rounded-lg border p-2"
//                 style={{ borderColor: colors.border }}
//               >
//                 <Plus size={14} />
//               </button>
//             </div>
//           )}
//         </section>
//       )} */}





// <div className="w-full max-w-sm rounded-2xl border border-[#E8E6DF] bg-white p-5 shadow-xl">

//   <div className="mb-5 flex items-center justify-between">
//     <div>
//       <h3 className="text-lg font-semibold text-[#244B3A]">
//         Reader Settings
//       </h3>
//       <p className="text-xs text-gray-500">
//         Customize your reading experience
//       </p>
//     </div>
//     <Settings2 className="h-5 w-5 text-gray-500" />
//   </div>

//   {/* Zoom */}
//   <div className="mb-6">
//     <div className="mb-3 flex items-center justify-between">
//       <h4 className="text-sm font-semibold text-gray-800">Zoom</h4>
//       <span className="text-sm font-semibold text-[#244B3A]">
//         {Math.round(zoom * 100)}%
//       </span>
//     </div>

//     <div className="flex items-center gap-3">
//       <button
//         onClick={() => changeZoom(zoom - 0.1)}
//         disabled={zoom <= 0.5}
//         className="rounded-lg border p-2 hover:bg-gray-50 disabled:opacity-40"
//       >
//         <Minus className="h-4 w-4" />
//       </button>

//       <input
//         type="range"
//         min="0.5"
//         max="2"
//         step="0.05"
//         value={zoom}
//         onChange={(e) => changeZoom(Number(e.target.value))}
//         className="flex-1 accent-[#244B3A]"
//       />

//       <button
//         onClick={() => changeZoom(zoom + 0.1)}
//         disabled={zoom >= 2}
//         className="rounded-lg border p-2 hover:bg-gray-50 disabled:opacity-40"
//       >
//         <Plus className="h-4 w-4" />
//       </button>
//     </div>

//     <div className="mt-3 grid grid-cols-3 gap-2">
//       <button
//         onClick={fitWidth}
//         className={`rounded-lg border px-2 py-2 text-xs font-medium ${
//           zoomMode === "width"
//             ? "border-[#244B3A] bg-[#244B3A] text-white"
//             : "border-gray-200 text-gray-600 hover:bg-gray-50"
//         }`}
//       >
//         Fit Width
//       </button>

//       <button
//         onClick={fitPage}
//         className={`rounded-lg border px-2 py-2 text-xs font-medium ${
//           zoomMode === "page"
//             ? "border-[#244B3A] bg-[#244B3A] text-white"
//             : "border-gray-200 text-gray-600 hover:bg-gray-50"
//         }`}
//       >
//         Fit Page
//       </button>

//       <button
//         onClick={() => changeZoom(1)}
//         className="rounded-lg border border-gray-200 px-2 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
//       >
//         100%
//       </button>
//     </div>
//   </div>

//   <div className="mb-6 border-t border-gray-100 pt-5">
//     <h4 className="mb-3 text-sm font-semibold text-gray-800">
//       Appearance
//     </h4>

//     <div className="grid grid-cols-3 gap-3">
//       {[
//         { id: "light", label: "Light", color: "#FFFFFF", text: "#333333" },
//         { id: "sepia", label: "Sepia", color: "#F0E6D2", text: "#604D35" },
//         { id: "dark", label: "Dark", color: "#202421", text: "#FFFFFF" },
//       ].map((item) => (
//         <button
//           key={item.id}
//           onClick={() => setTheme(item.id as typeof theme)}
//           className={`rounded-xl border-2 p-3 transition ${
//             theme === item.id
//               ? "border-[#66876B] ring-2 ring-[#66876B]/20"
//               : "border-gray-200 hover:border-gray-300"
//           }`}
//         >
//           <div
//             className="mb-2 flex h-9 items-center justify-center rounded-lg"
//             style={{ backgroundColor: item.color, color: item.text }}
//           >
//             {item.id === "light" ? (
//               <Sun className="h-5 w-5" />
//             ) : item.id === "sepia" ? (
//               <BookOpen className="h-5 w-5" />
//             ) : (
//               <Moon className="h-5 w-5" />
//             )}
//           </div>

//           <span className="text-xs font-medium text-gray-700">
//             {item.label}
//           </span>
//         </button>
//       ))}
//     </div>
//   </div>

//   <div className="space-y-3 border-t border-gray-100 pt-4">
//     <button
//       onClick={toggleFullscreen}
//       className="flex w-full items-center gap-3 rounded-lg p-2 text-sm text-gray-700 hover:bg-gray-50"
//     >
//       <Maximize2 className="h-4 w-4" />
//       Full Screen
//     </button>

//     <button
//       onClick={resetReaderSettings}
//       className="flex w-full items-center gap-3 rounded-lg p-2 text-sm text-gray-700 hover:bg-gray-50"
//     >
//       <RotateCcw className="h-4 w-4" />
//       Reset Settings
//     </button>
//   </div>
// </div>


//       {/* Search bar */}
//       {showSearch && (
//         <div
//           className="flex gap-2 border-b p-3"
//           style={{
//             background: colors.panel,
//             borderColor: colors.border,
//           }}
//         >
//           <Search size={18} className="mt-2" />
//           <input
//             value={searchText}
//             onChange={(e) => setSearchText(e.target.value)}
//             placeholder="Search in this book..."
//             className="min-w-0 flex-1 bg-transparent text-sm outline-none"
//           />
//           <button onClick={() => setShowSearch(false)}>
//             <X size={18} />
//           </button>
//           <p className="text-xs" style={{ color: colors.muted }}>
//             Search UI ready; document search is not connected yet.
//           </p>
//         </div>
//       )}

//       {/* Main reader */}
//       <div className="flex min-h-0 flex-1">
//         <section className="flex min-w-0 flex-1 flex-col">
//           <div
//             className="flex flex-1 justify-center overflow-auto p-3 sm:p-6 lg:p-10"
//             style={{ background: colors.page }}
//           >
//             {book.format === "PDF" ? (
//               <div className="my-auto max-w-full">
//                 {/* <canvas
//                   ref={canvasRef}
//                   className="max-w-full bg-white shadow-xl"
//                   style={{ height: "auto" }}
//                 /> */}

//                 <div className="relative mx-auto inline-block">
//   <canvas
//     ref={canvasRef}
//     className="block"
//   />

//   <div
//     ref={textLayerRef}
//     className="textLayer absolute inset-0 overflow-hidden"
//   />
// </div>

//        </div>
//             ) : (
//               <div
//                 ref={epubElementRef}
//                 className="h-[calc(100vh-190px)] w-full max-w-5xl overflow-hidden rounded-xl shadow-sm"
//                 style={{ background: colors.reader }}
//               />
//             )}
//           </div>

//           {/* Bottom reader controls */}
//           <footer
//             className="sticky bottom-0 z-20 border-t px-3 py-3 sm:px-6"
//             style={{
//               background: colors.panel,
//               borderColor: colors.border,
//             }}
//           >
//             <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
//               <button
//                 onClick={() =>
//                   book.format === "PDF"
//                     ? changePDFPage(page - 1)
//                     : changeEPUBPage("prev")
//                 }
//                 disabled={book.format === "PDF" && page <= 1}
//                 className="rounded-xl border p-3 disabled:opacity-30"
//                 style={{ borderColor: colors.border }}
//                 aria-label="Previous page"
//               >
//                 <ChevronLeft size={20} />
//               </button>

//               <div className="min-w-0 flex-1 text-center">
//                 {book.format === "PDF" ? (
//                   <>
//                     <div className="text-sm font-medium">
//                       Page {page} of {totalPages || "—"}
//                     </div>
//                     <div className="mt-1 text-xs" style={{ color: colors.muted }}>
//                       {percentage}% completed
//                     </div>
//                   </>
//                 ) : (
//                   <>
//                     <div className="text-sm font-medium">EPUB Reader</div>
//                     <div className="mt-1 text-xs" style={{ color: colors.muted }}>
//                       {percentage}% completed
//                     </div>
//                   </>
//                 )}
//               </div>

//               <button
//                 onClick={() =>
//                   book.format === "PDF"
//                     ? changePDFPage(page + 1)
//                     : changeEPUBPage("next")
//                 }
//                 disabled={
//                   book.format === "PDF" &&
//                   totalPages > 0 &&
//                   page >= totalPages
//                 }
//                 className="rounded-xl border p-3 disabled:opacity-30"
//                 style={{ borderColor: colors.border }}
//                 aria-label="Next page"
//               >
//                 <ChevronRight size={20} />
//               </button>
//             </div>
//           </footer>
//         </section>

//         {/* Side panel */}
//         {activePanel && (
//           <aside
//             className="fixed inset-0 z-50 flex flex-col sm:static sm:z-10 sm:w-80 sm:shrink-0 sm:border-l"
//             style={{
//               background: colors.panel,
//               borderColor: colors.border,
//             }}
//           >
//             <div
//               className="flex h-16 items-center justify-between border-b px-4"
//               style={{ borderColor: colors.border }}
//             >
//               <h2 className="font-semibold capitalize">
//                 {activePanel === "toc"
//                   ? "Contents"
//                   : activePanel === "bookmarks"
//                     ? "Bookmarks"
//                     : "Notes & Highlights"}
//               </h2>

//               <button
//                 onClick={() => setActivePanel(null)}
//                 className="rounded-lg p-2 hover:bg-black/5"
//               >
//                 <X size={19} />
//               </button>
//             </div>

//             <div className="flex-1 space-y-3 overflow-y-auto p-4">
//               {activePanel === "toc" && (
//                 <>
//                   {toc.length === 0 ? (
//                     <p className="text-sm" style={{ color: colors.muted }}>
//                       No table of contents is available for this book.
//                     </p>
//                   ) : (
//                     <TocList
//                       items={toc}
//                       onSelect={openTocItem}
//                       color={colors.text}
//                     />
//                   )}
//                 </>
//               )}

//               {activePanel === "bookmarks" && (
//                 <>
//                   {bookmarkLoading ? (
//                     <Loader2 className="animate-spin" />
//                   ) : bookmarks.length === 0 ? (
//                     <p className="text-sm" style={{ color: colors.muted }}>
//                       No bookmarks yet. Use the bookmark button to save your
//                       reading position.
//                     </p>
//                   ) : (
//                     bookmarks.map((item) => (
//                       <div
//                         key={item._id}
//                         className="flex items-center gap-2 rounded-xl border p-3"
//                         style={{ borderColor: colors.border }}
//                       >
//                         <button
//                           onClick={() => openBookmark(item)}
//                           className="min-w-0 flex-1 text-left"
//                         >
//                           <p className="truncate text-sm font-medium">
//                             {item.label}
//                           </p>
//                           <p className="mt-1 text-xs" style={{ color: colors.muted }}>
//                             {new Date(item.createdAt).toLocaleDateString()}
//                           </p>
//                         </button>

//                         <button
//                           onClick={() => deleteBookmark(item._id)}
//                           className="p-2 text-red-500"
//                           aria-label="Delete bookmark"
//                         >
//                           <Trash2 size={16} />
//                         </button>
//                       </div>
//                     ))
//                   )}
//                 </>
//               )}

//               {activePanel === "notes" && (
//                 <>
//                   {selectedText && (
//                     <div
//                       className="space-y-3 rounded-xl border p-3"
//                       style={{ borderColor: colors.border }}
//                     >
//                       <p className="text-xs font-semibold">Selected passage</p>
//                       <p className="text-sm leading-relaxed">
//                         {selectedText}
//                       </p>

//                       <div className="flex gap-2">
//                         {(["yellow", "green", "blue", "pink"] as const).map(
//                           (color) => (
//                             <button
//                               key={color}
//                               onClick={() => setHighlightColor(color)}
//                               className="h-7 w-7 rounded-full border-2"
//                               style={{
//                                 background: color,
//                                 borderColor:
//                                   highlightColor === color
//                                     ? colors.text
//                                     : "transparent",
//                               }}
//                               aria-label={`${color} highlight`}
//                             />
//                           )
//                         )}
//                       </div>

//                       <textarea
//                         value={noteText}
//                         onChange={(e) => setNoteText(e.target.value)}
//                         placeholder="Write a note about this passage..."
//                         rows={3}
//                         className="w-full rounded-lg border bg-transparent p-3 text-sm outline-none"
//                         style={{ borderColor: colors.border }}
//                       />

//                       <button
//                         onClick={saveNote}
//                         className="w-full rounded-lg px-4 py-2 text-sm font-medium text-white"
//                         style={{ background: colors.accent }}
//                       >
//                         Save highlight and note
//                       </button>
//                     </div>
//                   )}

//                   <div className="flex items-center justify-between">
//                     <h3 className="text-sm font-semibold">
//                       Saved notes ({notes.length})
//                     </h3>
//                     {notesLoading && <Loader2 size={16} className="animate-spin" />}
//                   </div>

//                   {notes.map((item) => (
//                     <div
//                       key={item._id}
//                       className="space-y-2 rounded-xl border p-3"
//                       style={{ borderColor: colors.border }}
//                     >
//                       <div className="flex items-center justify-between">
//                         <span className="text-xs" style={{ color: colors.muted }}>
//                           {item.format === "PDF"
//                             ? `Page ${item.currentPage}`
//                             : "EPUB passage"}
//                         </span>
//                         <button
//                           onClick={() => deleteNote(item._id)}
//                           className="text-red-500"
//                           aria-label="Delete note"
//                         >
//                           <Trash2 size={15} />
//                         </button>
//                       </div>

//                       <p
//                         className="rounded-md p-2 text-sm text-neutral-900"
//                         style={{ background: item.color }}
//                       >
//                         {item.selectedText}
//                       </p>

//                       {item.note && (
//                         <p className="text-sm">{item.note}</p>
//                       )}
//                     </div>
//                   ))}
//                 </>
//               )}
//             </div>
//           </aside>
//         )}
//       </div>

//       {/* Audio controls */}
//       <div
//         className="border-t px-3 py-3 sm:px-6"
//         style={{
//           background: colors.panel,
//           borderColor: colors.border,
//         }}
//       >
//         <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3">
//           <Headphones size={18} style={{ color: colors.accent }} />

//           <span className="text-sm font-medium">Listen to this page</span>

//           {!speaking ? (
//             <button
//               onClick={startSpeech}
//               className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-white"
//               style={{ background: colors.accent }}
//             >
//               <Play size={15} /> Play
//             </button>
//           ) : (
//             <button
//               onClick={pauseSpeech}
//               className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs"
//               style={{ borderColor: colors.border }}
//             >
//               {speechPaused ? <Play size={15} /> : <Pause size={15} />}
//               {speechPaused ? "Resume" : "Pause"}
//             </button>
//           )}

//           <button
//             onClick={stopSpeech}
//             className="rounded-lg border px-3 py-2 text-xs"
//             style={{ borderColor: colors.border }}
//           >
//             Stop
//           </button>

//           <div className="ml-auto flex items-center gap-2">
//             <Volume2 size={16} />
//             <select
//               value={speechRate}
//               onChange={(e) => setSpeechRate(Number(e.target.value))}
//               className="rounded-lg border bg-transparent px-2 py-2 text-xs"
//               style={{ borderColor: colors.border }}
//             >
//               <option value={0.75}>0.75x</option>
//               <option value={1}>1x</option>
//               <option value={1.25}>1.25x</option>
//               <option value={1.5}>1.5x</option>
//               <option value={2}>2x</option>
//             </select>
//           </div>
//         </div>
//       </div>

//       {/* Quick actions */}
//       <div
//         className="flex flex-wrap justify-center gap-3 border-t px-3 py-3"
//         style={{ borderColor: colors.border }}
//       >
//         <button
//           onClick={addBookmark}
//           className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs"
//           style={{ borderColor: colors.border }}
//         >
//           <Bookmark size={15} /> Add bookmark
//         </button>

//         <button
//           onClick={() => setActivePanel("notes")}
//           className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs"
//           style={{ borderColor: colors.border }}
//         >
//           <BookOpen size={15} /> Notes
//         </button>

//         <button
//           onClick={() => setShowSearch(!showSearch)}
//           className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs"
//           style={{ borderColor: colors.border }}
//         >
//           <Search size={15} /> Search
//         </button>

//         <a
//           href={downloadUrl}
//           className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs"
//           style={{ borderColor: colors.border }}
//         >
//           <Download size={15} /> Download
//         </a>
//       </div>
//     </main>
//   );
// }

// function TocList({
//   items,
//   onSelect,
//   color,
//   depth = 0,
// }: {
//   items: TocItem[];
//   onSelect: (item: TocItem) => void;
//   color: string;
//   depth?: number;
// }) {
//   return (
//     <div className="space-y-1">
//       {items.map((item, index) => (
//         <div key={`${item.href || item.page || item.label}-${index}`}>
//           <button
//             onClick={() => onSelect(item)}
//             className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-black/5"
//             style={{
//               color,
//               paddingLeft: `${12 + depth * 14}px`,
//             }}
//           >
//             {item.label}
//           </button>

//           {item.items && item.items.length > 0 && (
//             <TocList
//               items={item.items}
//               onSelect={onSelect}
//               color={color}
//               depth={depth + 1}
//             />
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default function ReaderPage() {
//   return (
//     <Suspense
//       fallback={
//         <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] text-[#244B3A]">
//           <Loader2 className="mr-3 animate-spin" />
//           Opening your book...
//         </main>
//       }
//     >
//       <ReaderPageContent />
//     </Suspense>
//   );
// }


// "use client";

// import {
//   Suspense,
//   useCallback,
//   useEffect,
//   useRef,
//   useState,
// } from "react";
// import { useParams, useRouter } from "next/navigation";
// import "pdfjs-dist/web/pdf_viewer.css";
// import {
//   ArrowLeft,
//   Bookmark,
//   BookOpen,
//   Check,
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   Download,
//   Headphones,
//   List,
//   Loader2,
//   Minus,
//   MoreHorizontal,
//   Pause,
//   Play,
//   Plus,
//   Search,
//   Settings2,
//   Trash2,
//   Volume2,
//   X,
//   Maximize2,
//   RotateCcw,
// } from "lucide-react";


// type Book = {
//   bookId: string;
//   title: string;
//   author?: string;
//   description?: string;
//   format: "PDF" | "EPUB";
// };

// type Progress = {
//   format?: "PDF" | "EPUB";
//   currentPage?: number;
//   totalPages?: number;
//   percentage?: number;
//   progress?: number;
//   cfi?: string;
// };

// type BookmarkItem = {
//   _id: string;
//   bookId: string;
//   format: "PDF" | "EPUB";
//   currentPage?: number;
//   cfi?: string;
//   label: string;
//   createdAt: string;
// };

// type NoteItem = {
//   _id: string;
//   format: "PDF" | "EPUB";
//   currentPage?: number;
//   cfi?: string;
//   selectedText: string;
//   note: string;
//   color: "yellow" | "green" | "blue" | "pink";
//   createdAt: string;
// };

// type TocItem = {
//   label: string;
//   href?: string;
//   page?: number;
//   items?: TocItem[];
// };

// type Theme = "light" | "dark";

// const COLORS = {
//   light: {
//     page: "#FAF9F5",
//     panel: "#FFFFFF",
//     text: "#25352D",
//     muted: "#777C73",
//     border: "#E8E6DE",
//     accent: "#244B3A",
//     reader: "#FFFFFF",
//   },
//   dark: {
//     page: "#171B19",
//     panel: "#202724",
//     text: "#F1F2ED",
//     muted: "#A2AAA3",
//     border: "#343D37",
//     accent: "#8DB69A",
//     reader: "#202724",
//   },
// };

// function ReaderPageContent() {
//   const params = useParams();
//   const router = useRouter();
//   const id = String(params.id || "");

//   // Book and reader state
//   const [book, setBook] = useState<Book | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [page, setPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(0);
//   const [percentage, setPercentage] = useState(0);
//   const [savedProgress, setSavedProgress] = useState(false);
//   const [isReaderFullscreen, setIsReaderFullscreen] = useState(false);

//   // Reader settings
//   // const [siteTheme, setSiteTheme] = useState<Theme>("light");
//   const [fontSize, setFontSize] = useState(18);
//   const [lineHeight, setLineHeight] = useState(1.7);
//   const [fontFamily, setFontFamily] = useState("Georgia");
//   // const [zoom, setZoom] = useState(1.25);
//   const [showSettings, setShowSettings] = useState(false);
//   const [showMoreMenu, setShowMoreMenu] = useState(false);

//   // Panels
//   const [activePanel, setActivePanel] = useState<
//     "toc" | "bookmarks" | "notes" | "audio" | "settings" | null
//   >(null);

//   const [toc, setToc] = useState<TocItem[]>([]);
//   const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
//   const [notes, setNotes] = useState<NoteItem[]>([]);
//   const [bookmarkLoading, setBookmarkLoading] = useState(false);
//   const [notesLoading, setNotesLoading] = useState(false);

//   // Selection and notes
//   const [selectedText, setSelectedText] = useState("");
//   const [selectedCFI, setSelectedCFI] = useState("");
//   const [noteText, setNoteText] = useState("");
//   const [highlightColor, setHighlightColor] =
//     useState<NoteItem["color"]>("yellow");

//   // Audio
//   const [speaking, setSpeaking] = useState(false);
//   const [speechPaused, setSpeechPaused] = useState(false);
//   const [speechRate, setSpeechRate] = useState(1);
//   const [audioText, setAudioText] = useState("");
//   const [audioPosition, setAudioPosition] = useState(0);

//   // Search
//   const [searchText, setSearchText] = useState("");
//   const [showSearch, setShowSearch] = useState(false);

//   // Refs
//   const canvasRef = useRef<HTMLCanvasElement>(null);
//   const textLayerRef = useRef<HTMLDivElement | null>(null);
//   const pdfRef = useRef<any>(null);
//   const pdfTaskRef = useRef<any>(null);
//   const epubRef = useRef<any>(null);
//   const renditionRef = useRef<any>(null);
//   const epubElementRef = useRef<HTMLDivElement>(null);
//   const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
//   const speechChunksRef = useRef<string[]>([]);
//   const speechIndexRef = useRef(0);
//   const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

//   const [zoom, setZoom] = useState(1);
// const [siteTheme, setSiteTheme] = useState<Theme>("light");
// const [siteColors, setSiteColors] = useState(COLORS.light);
// const [zoomMode, setZoomMode] = useState<"custom" | "width" | "page">("width");

// const readerContainerRef = useRef<HTMLDivElement | null>(null);
// const readerFullscreenRef = useRef<HTMLDivElement | null>(null);
  

//   const fileUrl = `/api/books/${encodeURIComponent(id)}/file`;
//   const colors = siteColors;

// // reader setting updated
//   const changeZoom = (value: number) => {
//   const nextZoom = Math.min(2, Math.max(0.5, value));

//   setZoom(nextZoom);
//   setZoomMode("custom");
// };

// const fitWidth = async () => {
//   const pdf = pdfRef.current;
//   const container = readerContainerRef.current;

//   if (!pdf || !container) return;

//   const pdfPage = await pdf.getPage(page);
//   const viewport = pdfPage.getViewport({ scale: 1 });

//   const availableWidth = container.clientWidth - 40;
//   const nextZoom = Math.min(
//     2,
//     Math.max(0.5, availableWidth / viewport.width)
//   );

//   setZoom(nextZoom);
//   setZoomMode("width");
// };

// const fitPage = async () => {
//   const pdf = pdfRef.current;
//   const container = readerContainerRef.current;

//   if (!pdf || !container) return;

//   const pdfPage = await pdf.getPage(page);
//   const viewport = pdfPage.getViewport({ scale: 1 });

//   const availableWidth = container.clientWidth - 40;
//   const availableHeight = container.clientHeight - 40;

//   const nextZoom = Math.min(
//     2,
//     Math.max(
//       0.5,
//       Math.min(
//         availableWidth / viewport.width,
//         availableHeight / viewport.height
//       )
//     )
//   );

//   setZoom(nextZoom);
//   setZoomMode("page");
// };

// const toggleFullscreen = async () => {
//   const element = readerFullscreenRef.current;

//   if (!element) return;

//   if (!document.fullscreenElement) {
//     await element.requestFullscreen();
//   } else {
//     await document.exitFullscreen();
//   }
// };

// useEffect(() => {
//   const syncFullscreen = () => {
//     setIsReaderFullscreen(document.fullscreenElement === readerFullscreenRef.current);
//   };

//   document.addEventListener("fullscreenchange", syncFullscreen);
//   syncFullscreen();

//   return () => document.removeEventListener("fullscreenchange", syncFullscreen);
// }, []);

// const resetReaderSettings = async () => {
//   setZoom(1);
//   setZoomMode("width");
//   setFontSize(18);
//   setLineHeight(1.7);
//   setFontFamily("Georgia");

//   localStorage.removeItem("booknest-reader-settings");

//   await fitWidth();
// };
//   // Load user preferences
//   useEffect(() => {
//     try {
//       const saved = localStorage.getItem("booknest-reader-settings");
//       if (!saved) return;

//       const settings = JSON.parse(saved);

//       if (Number.isFinite(settings.fontSize)) {
//         setFontSize(Math.min(30, Math.max(12, settings.fontSize)));
//       }
//       if (Number.isFinite(settings.lineHeight)) {
//         setLineHeight(Math.min(2.2, Math.max(1.2, settings.lineHeight)));
//       }
//       if (["Georgia", "Arial", "Verdana", "Times New Roman"].includes(settings.fontFamily)) {
//         setFontFamily(settings.fontFamily);
//       }
//       if (Number.isFinite(settings.zoom)) {
//         setZoom(Math.min(2.5, Math.max(0.75, settings.zoom)));
//       }
//     } catch {
//       // Ignore invalid local preferences.
//     }
//   }, []);

//   useEffect(() => {
//     const root = document.documentElement;

//     const syncSiteTheme = () => {
//       const currentTheme: Theme =
//         root.getAttribute("data-theme") === "dark" ? "dark" : "light";
//       const css = window.getComputedStyle(root);

//       setSiteTheme(currentTheme);
//       setSiteColors({
//         page: css.getPropertyValue("--background").trim() || COLORS[currentTheme].page,
//         panel: css.getPropertyValue("--surface").trim() || COLORS[currentTheme].panel,
//         text: css.getPropertyValue("--foreground").trim() || COLORS[currentTheme].text,
//         muted: css.getPropertyValue("--muted").trim() || COLORS[currentTheme].muted,
//         border: css.getPropertyValue("--border").trim() || COLORS[currentTheme].border,
//         accent: css.getPropertyValue("--primary").trim() || COLORS[currentTheme].accent,
//         reader: css.getPropertyValue("--surface").trim() || COLORS[currentTheme].reader,
//       });
//     };

//     syncSiteTheme();

//     const observer = new MutationObserver(syncSiteTheme);
//     observer.observe(root, {
//       attributes: true,
//       attributeFilter: ["data-theme"],
//     });

//     return () => observer.disconnect();
//   }, []);

//   useEffect(() => {
//     localStorage.setItem(
//       "booknest-reader-settings",
//       JSON.stringify({ fontSize, lineHeight, fontFamily, zoom })
//     );
//   }, [fontSize, lineHeight, fontFamily, zoom]);

//   // Load book details
//   useEffect(() => {
//     if (!id) return;

//     let active = true;

//     async function loadBook() {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch(
//           `/api/books/${encodeURIComponent(id)}`
//         );

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(data.message || "Unable to load book");
//         }

//         const loadedBook = data.book || data;

//         if (
//           !loadedBook?.bookId ||
//           !["PDF", "EPUB"].includes(loadedBook.format)
//         ) {
//           throw new Error("Invalid book information");
//         }

//         if (active) setBook(loadedBook);
//       } catch (err) {
//         if (active) {
//           setError(
//             err instanceof Error ? err.message : "Unable to open book"
//           );
//         }
//       } finally {
//         if (active) setLoading(false);
//       }
//     }

//     loadBook();

//     return () => {
//       active = false;
//     };
//   }, [id]);

//   // Load bookmarks
//   const loadBookmarks = useCallback(async () => {
//     try {
//       setBookmarkLoading(true);

//       const response = await fetch(
//         `/api/bookmarks?bookId=${encodeURIComponent(id)}`
//       );
//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Unable to load bookmarks");
//       }

//       setBookmarks(data.bookmarks || []);
//     } catch (err) {
//       console.error("Bookmark loading error:", err);
//     } finally {
//       setBookmarkLoading(false);
//     }
//   }, [id]);

//   // Load notes
//   const loadNotes = useCallback(async () => {
//     try {
//       setNotesLoading(true);

//       const response = await fetch(
//         `/api/notes?bookId=${encodeURIComponent(id)}`
//       );
//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Unable to load notes");
//       }

//       setNotes(data.notes || []);
//     } catch (err) {
//       console.error("Notes loading error:", err);
//     } finally {
//       setNotesLoading(false);
//     }
//   }, [id]);

//   // Load saved progress
//   const loadProgress = useCallback(async () => {
//     try {
//       const response = await fetch(
//         `/api/reading-progress?bookId=${encodeURIComponent(id)}`
//       );

//       if (!response.ok) {
//         throw new Error("Unable to load reading progress");
//       }

//       const data = await response.json();
//       return data.success ? data.progress : null;
//     } catch (err) {
//       console.error("Progress loading error:", err);
//       return null;
//     }
//   }, [id]);

//   useEffect(() => {
//     if (!id) return;
//     loadBookmarks();
//     loadNotes();
//   }, [id, loadBookmarks, loadNotes]);

//   // Save progress
//   const saveProgress = useCallback(
//     async (payload: Record<string, unknown>) => {
//       try {
//         const response = await fetch("/api/reading-progress", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ bookId: id, ...payload }),
//         });

//         if (!response.ok) {
//           throw new Error("Unable to save reading progress");
//         }

//         const data = await response.json();
//         setSavedProgress(Boolean(data.success));
//       } catch (err) {
//         console.error("Progress save error:", err);
//         setSavedProgress(false);
//       }
//     },
//     [id]
//   );

//   // Debounce progress writes
//   const queueProgressSave = useCallback(
//     (payload: Record<string, unknown>) => {
//       if (saveTimerRef.current) clearTimeout(saveTimerRef.current);

//       saveTimerRef.current = setTimeout(() => {
//         void saveProgress(payload);
//       }, 700);
//     },
//     [saveProgress]
//   );

//   // PDF loading
//   useEffect(() => {
//     if (!book || book.format !== "PDF") return;

//     let active = true;
//     let task: any = null;

//     async function loadPDF() {
//       try {
//         setError("");

//         const pdfjs = await import("pdfjs-dist");
//         pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

//         task = pdfjs.getDocument({ url: fileUrl });
//         pdfTaskRef.current = task;

//         const pdf = await task.promise;

//         if (!active) {
//           await task.destroy();
//           return;
//         }

//         pdfRef.current = pdf;
//         setTotalPages(pdf.numPages);

//         const saved: Progress | null = await loadProgress();

//         if (!active) return;

//         const initialPage = Math.min(
//           Math.max(saved?.currentPage || 1, 1),
//           pdf.numPages
//         );

//         setPage(initialPage);
//         setPercentage(
//           Math.round(
//             ((initialPage - 1) / Math.max(pdf.numPages, 1)) * 100
//           )
//         );

//         try {
//           const outline = await pdf.getOutline();

//           if (outline?.length) {
//             const items: TocItem[] = [];

//             async function parseOutline(entries: any[]): Promise<TocItem[]> {
//               const result: TocItem[] = [];

//               for (const entry of entries) {
//                 let targetPage: number | undefined;

//                 try {
//                   if (entry.dest) {
//                     const destination =
//                       typeof entry.dest === "string"
//                         ? await pdf.getDestination(entry.dest)
//                         : entry.dest;

//                     if (destination) {
//                       const pageIndex = await pdf.getPageIndex(
//                         destination[0]
//                       );
//                       targetPage = pageIndex + 1;
//                     }
//                   }
//                 } catch {
//                   targetPage = undefined;
//                 }

//                 result.push({
//                   label: entry.title || "Untitled section",
//                   page: targetPage,
//                   items: entry.items?.length
//                     ? await parseOutline(entry.items)
//                     : [],
//                 });
//               }

//               return result;
//             }

//             items.push(...(await parseOutline(outline)));
//             setToc(items);
//           }
//         } catch (err) {
//           console.warn("PDF outline unavailable:", err);
//         }
//       } catch (err) {
//         if (active) {
//           setError(
//             err instanceof Error ? err.message : "Unable to open PDF"
//           );
//         }
//       }
//     }

//     loadPDF();

//     return () => {
//       active = false;

//       if (task) {
//         void task.destroy().catch(() => {});
//       }

//       pdfRef.current = null;
//       pdfTaskRef.current = null;
//     };
//   }, [book, fileUrl, loadProgress]);

// // Render PDF page, text layer and extract text for audio
// useEffect(() => {
//   if (
//     !pdfRef.current ||
//     !canvasRef.current ||
//     !textLayerRef.current ||
//     book?.format !== "PDF"
//   ) {
//     return;
//   }

//   let active = true;
//   let renderTask: any = null;

//   async function renderPage() {
//     try {
//       const pdf = pdfRef.current;
//       const pdfPage = await pdf.getPage(page);

//       if (!active) return;

//       const viewport = pdfPage.getViewport({ scale: zoom });
//       const canvas = canvasRef.current;
//       const textLayerDiv = textLayerRef.current;
//       const context = canvas?.getContext("2d");

//       if (!canvas || !context || !textLayerDiv) return;

//       // Render PDF canvas
//       canvas.width = Math.ceil(viewport.width);
//       canvas.height = Math.ceil(viewport.height);
//       canvas.style.width = `${viewport.width}px`;
//       canvas.style.height = `${viewport.height}px`;

//       renderTask = pdfPage.render({
//         canvasContext: context,
//         viewport,
//       });

//       await renderTask.promise;

//       if (!active) return;

//       // Create selectable PDF text layer
//       const textContent = await pdfPage.getTextContent();

//       textLayerDiv.innerHTML = "";
//       textLayerDiv.style.width = `${viewport.width}px`;
//       textLayerDiv.style.height = `${viewport.height}px`;

//       const { TextLayer } = await import("pdfjs-dist");

//       const textLayer = new TextLayer({
//         textContentSource: textContent,
//         container: textLayerDiv,
//         viewport,
//       });

//       await textLayer.render();

//       if (!active) return;

//       const text = textContent.items
//         .map((item: any) => item.str || "")
//         .join(" ")
//         .trim();

//       setAudioText(text);

//       setPercentage(
//         Math.round((page / Math.max(totalPages, 1)) * 100)
//       );

//       queueProgressSave({
//         format: "PDF",
//         currentPage: page,
//         totalPages,
//       });
//     } catch (err: any) {
//       if (err?.name === "RenderingCancelledException") return;

//       if (active) {
//         setError(
//           err instanceof Error ? err.message : "PDF rendering failed"
//         );
//       }
//     }
//   }

//   renderPage();

//   return () => {
//     active = false;

//     if (renderTask) {
//       try {
//         renderTask.cancel();
//       } catch {}
//     }

//     if (textLayerRef.current) {
//       textLayerRef.current.innerHTML = "";
//     }
//   };
// }, [page, totalPages, zoom, book, queueProgressSave]);


//   // EPUB loading
//   useEffect(() => {
//     if (
//       !book ||
//       book.format !== "EPUB" ||
//       !epubElementRef.current
//     ) {
//       return;
//     }

//     let active = true;
//     let publication: any = null;
//     let rendition: any = null;
//     let locationHandler: any = null;

//     async function loadEPUB() {
//       try {
//         setError("");

//         const ePub = (await import("epubjs")).default;

//         publication = ePub(fileUrl);
//         epubRef.current = publication;

//         rendition = publication.renderTo(epubElementRef.current!, {
//           width: "100%",
//           height: "100%",
//           flow: "paginated",
//           spread: "auto",
//         });



//         rendition.on("selected", (cfiRange: string, contents: any) => {
//   const selection = contents?.window?.getSelection();
//   const text = selection?.toString().trim();

//   if (!text || !cfiRange) return;

//   setSelectedText(text.slice(0, 10000));
//   setSelectedCFI(cfiRange);
//   setActivePanel("notes");
// });

//         renditionRef.current = rendition;

//         await publication.ready;

//         if (!active) return;

//         try {
//           const navigation = await publication.loaded.navigation;

//           function mapToc(items: any[]): TocItem[] {
//             return (items || []).map((item: any) => ({
//               label: item.label || "Untitled chapter",
//               href: item.href,
//               items: mapToc(item.subitems || []),
//             }));
//           }

//           setToc(mapToc(navigation.toc));
//         } catch (err) {
//           console.warn("EPUB navigation unavailable:", err);
//         }

//         await publication.locations.generate(1000);

//         if (!active) return;

//         const saved: Progress | null = await loadProgress();

//         if (!active) return;

//         locationHandler = (location: any) => {
//           if (!active || !location?.start?.cfi) return;

//           const cfi = location.start.cfi;
//           const raw = location.start.percentage || 0;
//           const nextPercentage = Math.round(raw * 100);

//           setPercentage(nextPercentage);

//           queueProgressSave({
//             format: "EPUB",
//             cfi,
//             percentage: nextPercentage,
//           });

//           try {
//             const contents = rendition.getContents();
//             const text = contents
//               .map((content: any) =>
//                 content.document?.body?.innerText || ""
//               )
//               .join(" ")
//               .trim();

//             if (text) setAudioText(text);
//           } catch {}
//         };

//         rendition.on("relocated", locationHandler);

//         if (saved?.cfi) {
//           await rendition.display(saved.cfi);
//         } else {
//           await rendition.display();
//         }
//       } catch (err) {
//         if (active) {
//           setError(
//             err instanceof Error ? err.message : "Unable to open EPUB"
//           );
//         }
//       }
//     }

//     loadEPUB();

//     return () => {
//       active = false;

//       if (locationHandler && rendition) {
//         rendition.off("relocated", locationHandler);
//       }

//       rendition?.destroy();
//       publication?.destroy();

//       epubRef.current = null;
//       renditionRef.current = null;
//     };
//   }, [book, fileUrl, loadProgress, queueProgressSave]);

//   // Apply theme and typography to EPUB content
//   useEffect(() => {
//     const rendition = renditionRef.current;
//     if (!rendition) return;

//     try {
//       rendition.themes.default({
//         body: {
//           color: colors.text,
//           background: colors.reader,
//           "font-family": fontFamily,
//           "font-size": `${fontSize}px`,
//           "line-height": String(lineHeight),
//         },
//         p: {
//           "line-height": String(lineHeight),
//         },
//       });

//       rendition.themes.select("default");
//     } catch (err) {
//       console.warn("Unable to apply EPUB theme:", err);
//     }
//   }, [siteTheme, fontFamily, fontSize, lineHeight, book]);

//   // Page navigation
//   function changePDFPage(nextPage: number) {
//     if (nextPage < 1 || nextPage > totalPages) return;
//     setSavedProgress(false);
//     setPage(nextPage);
//   }

//   function changeEPUBPage(direction: "next" | "prev") {
//     const rendition = renditionRef.current;
//     if (!rendition) return;

//     setSavedProgress(false);

//     if (direction === "next") {
//       void rendition.next();
//     } else {
//       void rendition.prev();
//     }
//   }

//   // Add bookmark
//   async function addBookmark() {
//     if (!book) return;

//     try {
//       let payload: Record<string, unknown>;

//       if (book.format === "PDF") {
//         payload = {
//           bookId: id,
//           format: "PDF",
//           currentPage: page,
//           label: `Page ${page}`,
//         };
//       } else {
//         const location = renditionRef.current?.currentLocation();
//         const cfi = location?.start?.cfi;

//         if (!cfi) {
//           alert("Unable to determine EPUB location");
//           return;
//         }

//         payload = {
//           bookId: id,
//           format: "EPUB",
//           cfi,
//           label: `Reading position ${Math.round(
//             (location.start.percentage || 0) * 100
//           )}%`,
//         };
//       }

//       const response = await fetch("/api/bookmarks", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Unable to save bookmark");
//       }

//       await loadBookmarks();
//     } catch (err) {
//       console.error("Bookmark save error:", err);
//       alert(err instanceof Error ? err.message : "Unable to save bookmark");
//     }
//   }

//   // Open bookmark
//   async function openBookmark(item: BookmarkItem) {
//     if (item.format === "PDF" && item.currentPage) {
//       setPage(item.currentPage);
//     }

//     if (item.format === "EPUB" && item.cfi) {
//       await renditionRef.current?.display(item.cfi);
//     }

//     setActivePanel(null);
//   }

//   // Delete bookmark
//   async function deleteBookmark(bookmarkId: string) {
//     try {
//       const response = await fetch(
//         `/api/bookmarks?bookmarkId=${encodeURIComponent(bookmarkId)}`,
//         { method: "DELETE" }
//       );

//       if (!response.ok) throw new Error("Unable to delete bookmark");

//       setBookmarks((items) =>
//         items.filter((item) => item._id !== bookmarkId)
//       );
//     } catch (err) {
//       console.error(err);
//       alert("Unable to delete bookmark");
//     }
//   }

//   // Capture text selection for notes/highlights
//   function captureSelection() {
//     const selection = window.getSelection();
//     const text = selection?.toString().trim() || "";

//     if (!text) return;

//     setSelectedText(text.slice(0, 10000));

//     if (book?.format === "EPUB") {
//       try {
//         const range = selection?.getRangeAt(0);
//         if (range) {
//           const cfi = renditionRef.current?.getRange(range);
//           if (cfi) setSelectedCFI(cfi);
//         }
//       } catch (err) {
//         console.warn("Unable to get selected EPUB location:", err);
//       }
//     } else {
//       setSelectedCFI("");
//     }

//     setActivePanel("notes");
//   }

//   // Save note/highlight
//   async function saveNote() {
//     if (!book || !selectedText.trim()) return;

//     if (book.format === "EPUB" && !selectedCFI) {
//       alert("Please select text inside the EPUB reader.");
//       return;
//     }

//     try {
//       const payload = {
//         bookId: id,
//         format: book.format,
//         ...(book.format === "PDF"
//           ? { currentPage: page }
//           : { cfi: selectedCFI }),
//         selectedText,
//         note: noteText,
//         color: highlightColor,
//       };

//       const response = await fetch("/api/notes", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Unable to save note");
//       }

//       setSelectedText("");
//       setSelectedCFI("");
//       setNoteText("");

//       window.getSelection()?.removeAllRanges();

//       await loadNotes();
//     } catch (err) {
//       console.error("Note save error:", err);
//       alert(err instanceof Error ? err.message : "Unable to save note");
//     }
//   }

//   // Delete note
//   async function deleteNote(noteId: string) {
//     try {
//       const response = await fetch(
//         `/api/notes?noteId=${encodeURIComponent(noteId)}`,
//         { method: "DELETE" }
//       );

//       if (!response.ok) throw new Error("Unable to delete note");

//       setNotes((items) => items.filter((item) => item._id !== noteId));
//     } catch (err) {
//       console.error(err);
//       alert("Unable to delete note");
//     }
//   }

//   // Navigate to TOC entry
//   async function openTocItem(item: TocItem) {
//     if (book?.format === "PDF" && item.page) {
//       setPage(item.page);
//     } else if (book?.format === "EPUB" && item.href) {
//       await renditionRef.current?.display(item.href);
//     }

//     setActivePanel(null);
//   }

//   // Text-to-speech
//   function stopSpeech() {
//     if (typeof window !== "undefined" && "speechSynthesis" in window) {
//       window.speechSynthesis.cancel();
//     }

//     setSpeaking(false);
//     setSpeechPaused(false);
//     speechChunksRef.current = [];
//     speechIndexRef.current = 0;
//   }

//   function speakChunk(index: number) {
//     if (!("speechSynthesis" in window)) return;

//     const chunks = speechChunksRef.current;

//     if (index >= chunks.length) {
//       setSpeaking(false);
//       setSpeechPaused(false);
//       return;
//     }

//     speechIndexRef.current = index;

//     const utterance = new SpeechSynthesisUtterance(chunks[index]);
//     utterance.rate = speechRate;
//     utterance.onend = () => {
//       if (speechIndexRef.current === index) {
//         speakChunk(index + 1);
//       }
//     };
//     utterance.onerror = () => {
//       setSpeaking(false);
//       setSpeechPaused(false);
//     };

//     speechRef.current = utterance;
//     window.speechSynthesis.speak(utterance);
//     setSpeaking(true);
//     setSpeechPaused(false);
//   }

//   function startSpeech() {
//     if (!("speechSynthesis" in window)) {
//       alert("Text-to-speech is not supported in this browser.");
//       return;
//     }

//     const text = audioText.trim();

//     if (!text) {
//       alert("No readable text is available on this page yet.");
//       return;
//     }

//     stopSpeech();

//     const sentences =
//       text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];

//     speechChunksRef.current = sentences
//       .map((sentence) => sentence.trim())
//       .filter(Boolean);

//     speakChunk(0);
//   }

//   function pauseSpeech() {
//     if (!("speechSynthesis" in window)) return;

//     if (window.speechSynthesis.paused) {
//       window.speechSynthesis.resume();
//       setSpeechPaused(false);
//     } else {
//       window.speechSynthesis.pause();
//       setSpeechPaused(true);
//     }
//   }

//   useEffect(() => {
//     return () => {
//       if (typeof window !== "undefined" && "speechSynthesis" in window) {
//         window.speechSynthesis.cancel();
//       }

//       if (saveTimerRef.current) {
//         clearTimeout(saveTimerRef.current);
//       }
//     };
//   }, []);

//   // Keyboard shortcuts
//   useEffect(() => {
//     function handleKeyDown(event: KeyboardEvent) {
//       const target = event.target as HTMLElement | null;

//       if (
//         target?.tagName === "INPUT" ||
//         target?.tagName === "TEXTAREA" ||
//         target?.isContentEditable
//       ) {
//         return;
//       }

//       if (event.key === "ArrowRight") {
//         if (book?.format === "PDF") changePDFPage(page + 1);
//         else changeEPUBPage("next");
//       }

//       if (event.key === "ArrowLeft") {
//         if (book?.format === "PDF") changePDFPage(page - 1);
//         else changeEPUBPage("prev");
//       }

//       if (event.key.toLowerCase() === "b") {
//         void addBookmark();
//       }

//       if (event.key === "Escape") {
//         setActivePanel(null);
//         setShowSettings(false);
//         setShowSearch(false);
//       }
//     }

//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   });

//   // const downloadUrl = `/api/books/${encodeURIComponent(id)}/download`;
//   const downloadUrl = `/api/books/${encodeURIComponent(id)}/file`;

// const handleDownload = async () => {
//   try {
//     const response = await fetch(fileUrl, {
//       method: "GET",
//       credentials: "same-origin",
//     });

//     if (!response.ok) {
//       throw new Error("Unable to download book");
//     }

//     const blob = await response.blob();
//     const objectUrl = URL.createObjectURL(blob);

//     const extension = book?.format === "EPUB" ? "epub" : "pdf";
//     const safeTitle = (book?.title || "book")
//       .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
//       .trim();

//     const link = document.createElement("a");
//     link.href = objectUrl;
//     link.download = `${safeTitle || "book"}.${extension}`;

//     document.body.appendChild(link);
//     link.click();
//     link.remove();

//     URL.revokeObjectURL(objectUrl);
//   } catch (error) {
//     console.error("Book download failed:", error);
//     alert("Download failed. Please try again.");
//   }
// };



//   if (loading) {
//     return (
//       <main
//   className="flex min-h-screen items-center justify-center"
//   style={{
//     background: COLORS.light.page,
//     color: COLORS.light.accent,
//   }}
// >
//         <Loader2 className="animate-spin mr-3" />
//         Opening your book...
//       </main>
//     );
//   }

//   if (error || !book) {
//     return (
//       <main
//   className="flex min-h-screen flex-col items-center justify-center gap-4 p-6"
//   style={{
//     background: colors.page,
//     color: colors.text,
//   }}
// > 
//       <BookOpen size={36} />
//         <p className="text-center">{error || "Book not found"}</p>
//         <button
//           onClick={() => router.back()}
//           // className="rounded-xl bg-[#244B3A] px-5 py-3 text-white"
//            className="rounded-xl px-5 py-3 text-white"
//     style={{ background: colors.accent }}
//         >
//           Go back
//         </button>
//       </main>
//     );
//   }

//   return (
//     <main
//       ref={readerFullscreenRef}
//       className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden"
//       style={{
//         background: colors.page,
//         color: colors.text,
//       }}
//       onMouseUp={captureSelection}
//       onTouchEnd={captureSelection}
//     >
//       {/* Top navigation */}
//       <header
//   className="relative z-40 flex min-h-14 shrink-0 items-center gap-2 border-b px-2.5 sm:min-h-16 sm:gap-3 sm:px-5 lg:px-8"
//   style={{
//     background: colors.panel,
//     borderColor: colors.border,
//   }}
// >
//   <button
//     onClick={() => router.back()}
//     className="shrink-0 rounded-lg p-2 transition hover:bg-black/5"
//     aria-label="Go back"
//   >
//     <ArrowLeft size={20} />
//   </button>

//   <div className="min-w-0 flex-1">
//     <h1 className="truncate text-sm font-semibold sm:text-base">
//       {book.title}
//     </h1>
//     <p className="truncate text-[11px] sm:text-xs" style={{ color: colors.muted }}>
//       {book.author || "BookNest Reader"} · {book.format}
//     </p>
//   </div>

//   <button
//     type="button"
//     onClick={() => void handleDownload()}
//     className="flex shrink-0 items-center gap-2 rounded-lg border p-2 sm:px-3 sm:py-2 text-xs"
//     style={{ borderColor: colors.border }}
//     aria-label="Download book"
//   >
//     <Download size={17} />
//     <span className="hidden sm:inline">Download</span>
//   </button>

//   <div className="relative shrink-0">
//     <button
//       type="button"
//       onClick={() => setShowMoreMenu((value) => !value)}
//       className="rounded-lg p-2 hover:bg-black/5"
//       aria-label="More reader options"
//       aria-expanded={showMoreMenu}
//     >
//       <MoreHorizontal size={20} />
//     </button>

//     {showMoreMenu && (
//       <>
//         <button
//           className="fixed inset-0 z-40 cursor-default"
//           aria-label="Close menu"
//           onClick={() => setShowMoreMenu(false)}
//         />

//         <div
//           className="absolute right-0 top-full z-50 mt-2 w-[min(240px,calc(100vw-24px))] overflow-hidden rounded-xl border p-2 shadow-xl"
//           style={{
//             background: colors.panel,
//             borderColor: colors.border,
//           }}
//         >
//           {([
//             ["settings", "Reader settings", Settings2],
//             ["toc", "Table of contents", List],
//             ["bookmarks", "Bookmarks", Bookmark],
//             ["notes", "Notes & highlights", BookOpen],
//             ["audio", "Audio reader", Headphones],
//           ] as const).map(([panel, label, Icon]) => (
//             <button
//               key={panel}
//               onClick={() => {
//                 setActivePanel(panel);
//                 setShowMoreMenu(false);
//               }}
//               className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm hover:bg-black/5"
//             >
//               <Icon size={17} />
//               {label}
//             </button>
//           ))}

//           <button
//             onClick={() => {
//               void toggleFullscreen();
//               setShowMoreMenu(false);
//             }}
//             className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm hover:bg-black/5"
//           >
//             <Maximize2 size={17} />
//             Full screen
//           </button>
//         </div>
//       </>
//     )}
//   </div>
// </header>

//       {/* Progress bar */}
//       <div className="h-1 w-full shrink-0" style={{ background: colors.border }}>
//         <div
//           className="h-full transition-all"
//           style={{
//             width: `${Math.min(100, Math.max(0, percentage))}%`,
//             background: colors.accent,
//           }}
//         />
//       </div>

//       {/* Main reader */}
//      <div className="relative flex min-h-0 flex-1 overflow-hidden">
//   <section className="flex min-h-0 min-w-0 flex-1 flex-col">
//     <div
//       ref={readerContainerRef}
//       className="flex min-h-0 flex-1 justify-center overflow-auto overscroll-contain p-2 pb-28 sm:p-5 sm:pb-5 lg:p-8"
//       style={{ background: colors.page }}
//     >
//       {book.format === "PDF" ? (
//         <div className="my-auto flex w-full max-w-full justify-center">
//           <div className="relative mx-auto inline-block max-w-full shadow-xl">
//             <canvas
//               ref={canvasRef}
//               className="block h-auto max-w-full"
//               style={{ height: "auto" }}
//             />

//             <div
//               ref={textLayerRef}
//               className="textLayer absolute inset-0 overflow-hidden"
//             />
//           </div>
//         </div>
//       ) : (
//         <div
//           ref={epubElementRef}
//           className="h-full min-h-[60vh] w-full max-w-5xl overflow-hidden rounded-lg sm:rounded-xl shadow-sm"
//           style={{ background: colors.reader }}
//         />
//       )}
//     </div>


//           {/* Bottom reader controls */}
//           <footer
//   className={`fixed inset-x-0 z-[60] flex min-h-[68px] shrink-0 items-center border-t px-3 py-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] sm:relative sm:inset-auto sm:min-h-[84px] sm:px-6 sm:py-3 sm:shadow-none ${"bottom-0"}`}
//   style={{
//     background: colors.panel,
//     borderColor: colors.border,
//     paddingBottom: "max(10px, env(safe-area-inset-bottom))",
//   }}
// >
//   <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3">
//     <button
//       type="button"
//       onClick={() =>
//         book.format === "PDF"
//           ? changePDFPage(page - 1)
//           : changeEPUBPage("prev")
//       }
//       disabled={book.format === "PDF" && page <= 1}
//       className="flex h-12 min-w-12 shrink-0 items-center justify-center gap-1 rounded-xl border-2 px-3 font-semibold shadow-sm transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
//       style={{ borderColor: colors.accent, background: colors.accent, color: "#FFFFFF" }}
//       aria-label="Previous page"
//       title="Previous page"
//     >
//       <span className="text-2xl leading-none font-bold" aria-hidden="true">&lt;</span>
//     </button>

//     <div className="min-w-0 flex-1 text-center">
//       <div className="text-sm font-semibold">
//         {book.format === "PDF"
//           ? `Page ${page} of ${totalPages || "—"}`
//           : "EPUB Reader"}
//       </div>

//       <div className="mt-1 text-xs" style={{ color: colors.muted }}>
//         {percentage}% completed
//       </div>

//       <div
//         className="mx-auto mt-2 h-1 max-w-40 overflow-hidden rounded-full"
//         style={{ background: colors.border }}
//       >
//         <div
//           className="h-full rounded-full transition-all"
//           style={{
//             width: `${Math.min(100, Math.max(0, percentage))}%`,
//             background: colors.accent,
//           }}
//         />
//       </div>
//     </div>

//     <button
//       type="button"
//       onClick={() =>
//         book.format === "PDF"
//           ? changePDFPage(page + 1)
//           : changeEPUBPage("next")
//       }
//       disabled={
//         book.format === "PDF" &&
//         totalPages > 0 &&
//         page >= totalPages
//       }
//       className="flex h-12 min-w-12 shrink-0 items-center justify-center gap-1 rounded-xl border-2 px-3 font-semibold shadow-sm transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
//       style={{ borderColor: colors.accent, background: colors.accent, color: "#FFFFFF" }}
//       aria-label="Next page"
//       title="Next page"
//     >
//       <span className="text-2xl leading-none font-bold" aria-hidden="true">&gt;</span>
//     </button>
//   </div>
// </footer>
//         </section>

//         {/* Side panel */}
//         {activePanel && (
//           <>
//             <button
//               type="button"
//               aria-label="Close reader panel"
//               onClick={() => setActivePanel(null)}
//               className="fixed inset-0 z-40 cursor-default bg-black/30"
//             />
         
//            <aside
//   className="
//     fixed inset-y-0 right-0 z-50 flex h-full w-[min(88vw,360px)] flex-col
//     overflow-hidden border-r shadow-2xl
//     sm:left-auto sm:right-0 sm:w-[min(420px,42vw)] sm:border-r-0 sm:border-l
//   "
//   style={{
//     background: colors.panel,
//     color: colors.text,
//     borderColor: colors.border,
//     paddingBottom: "env(safe-area-inset-bottom)",
//   }}
// >
//             <div
//   className="flex min-h-14 shrink-0 items-center justify-between border-b px-4 sm:min-h-16 sm:px-5"
//   style={{ borderColor: colors.border }}
// >
//   <h2 className="font-semibold capitalize">
//     {activePanel === "toc"
//       ? "Contents"
//       : activePanel === "bookmarks"
//         ? "Bookmarks"
//         : activePanel === "notes"
//           ? "Notes & Highlights"
//           : activePanel === "audio"
//             ? "Audio Reader"
//             : "Reader Settings"}
//   </h2>

//   <button
//     onClick={() => setActivePanel(null)}
//     className="rounded-lg p-2 hover:bg-black/5"
//     aria-label="Close panel"
//   >
//     <X size={20} />
//   </button>
// </div>

//             {/* <div className="flex-1 space-y-3 overflow-y-auto p-4"> */}
//             <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 sm:p-5">
//               {activePanel === "settings" && (
//                 <section className="space-y-6">
//                   {book.format === "PDF" && (
//                     <div className="space-y-3">
//                       <div className="flex items-center justify-between">
//                         <h3 className="text-sm font-semibold">Zoom</h3>
//                         <span className="text-xs" style={{ color: colors.muted }}>{Math.round(zoom * 100)}%</span>
//                       </div>
//                       <div className="flex items-center gap-3">
//                         <button type="button" onClick={() => changeZoom(zoom - 0.1)} disabled={zoom <= 0.5} className="rounded-lg border p-2 disabled:opacity-40" style={{ borderColor: colors.border }} aria-label="Zoom out"><Minus size={16} /></button>
//                         <input aria-label="PDF zoom" type="range" min="0.5" max="2" step="0.05" value={zoom} onChange={(event) => changeZoom(Number(event.target.value))} className="flex-1" />
//                         <button type="button" onClick={() => changeZoom(zoom + 0.1)} disabled={zoom >= 2} className="rounded-lg border p-2 disabled:opacity-40" style={{ borderColor: colors.border }} aria-label="Zoom in"><Plus size={16} /></button>
//                       </div>
//                       <div className="grid grid-cols-3 gap-2">
//                         <button type="button" onClick={() => void fitWidth()} className="rounded-lg border px-2 py-2 text-xs" style={{ borderColor: colors.border }}>Fit width</button>
//                         <button type="button" onClick={() => void fitPage()} className="rounded-lg border px-2 py-2 text-xs" style={{ borderColor: colors.border }}>Fit page</button>
//                         <button type="button" onClick={() => changeZoom(1)} className="rounded-lg border px-2 py-2 text-xs" style={{ borderColor: colors.border }}>100%</button>
//                       </div>
//                     </div>
//                   )}

//                   {book.format !== "PDF" && (
//                     <div className="space-y-3">
//                       <h3 className="text-sm font-semibold">Typography</h3>
//                       <div className="flex items-center justify-between">
//                         <label htmlFor="reader-font-size" className="text-sm">Font size</label>
//                         <span className="text-xs" style={{ color: colors.muted }}>{fontSize}px</span>
//                       </div>
//                       <input id="reader-font-size" type="range" min="12" max="30" value={fontSize} onChange={(event) => setFontSize(Number(event.target.value))} className="w-full" />
//                       <label htmlFor="reader-font-family" className="block text-sm">Font family</label>
//                       <select id="reader-font-family" value={fontFamily} onChange={(event) => setFontFamily(event.target.value)} className="w-full rounded-lg border bg-transparent p-2 text-sm" style={{ borderColor: colors.border, color: colors.text }}>
//                         <option value="Georgia">Georgia</option><option value="Arial">Arial</option><option value="Verdana">Verdana</option><option value="Times New Roman">Times New Roman</option>
//                       </select>
//                       <label htmlFor="reader-line-height" className="block text-sm">Line spacing</label>
//                       <select id="reader-line-height" value={lineHeight} onChange={(event) => setLineHeight(Number(event.target.value))} className="w-full rounded-lg border bg-transparent p-2 text-sm" style={{ borderColor: colors.border, color: colors.text }}>
//                         <option value={1.3}>Compact</option><option value={1.5}>Normal</option><option value={1.7}>Relaxed</option><option value={2}>Wide</option>
//                       </select>
//                     </div>
//                   )}

//                   <div className="space-y-2 border-t pt-5" style={{ borderColor: colors.border }}>
//                     <button type="button" onClick={() => void toggleFullscreen()} className="flex w-full items-center gap-3 rounded-lg p-2 text-sm hover:bg-black/5"><Maximize2 size={16} /> Full screen</button>
//                     <button type="button" onClick={resetReaderSettings} className="flex w-full items-center gap-3 rounded-lg p-2 text-sm hover:bg-black/5"><RotateCcw size={16} /> Reset settings</button>
//                   </div>
//                 </section>
//               )}

//               {activePanel === "audio" && (
//                 <section className="space-y-5">
//                   <div className="flex items-center gap-3">
//                     <div className="rounded-xl p-3" style={{ background: colors.page }}>
//                       <Headphones size={22} style={{ color: colors.accent }} />
//                     </div>
//                     <div>
//                       <h3 className="text-sm font-semibold">Listen to this page</h3>
//                       <p className="text-xs" style={{ color: colors.muted }}>Text-to-speech reader</p>
//                     </div>
//                   </div>

//                   <div className="rounded-xl border p-3" style={{ borderColor: colors.border }}>
//                     <p className="mb-2 text-xs font-medium" style={{ color: colors.muted }}>CURRENT PAGE</p>
//                     <p className="text-sm">{book?.format === "PDF" ? `Page ${page}${totalPages ? ` of ${totalPages}` : ""}` : "Current EPUB section"}</p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-2">
//                     {!speaking ? (
//                       <button onClick={startSpeech} className="flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-white" style={{ background: colors.accent }}>
//                         <Play size={16} /> Play
//                       </button>
//                     ) : (
//                       <button onClick={pauseSpeech} className="flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm" style={{ borderColor: colors.border }}>
//                         {speechPaused ? <Play size={16} /> : <Pause size={16} />}
//                         {speechPaused ? "Resume" : "Pause"}
//                       </button>
//                     )}
//                     <button onClick={stopSpeech} className="flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm" style={{ borderColor: colors.border }}>
//                       <X size={16} /> Stop
//                     </button>
//                   </div>

//                   <div className="space-y-2">
//                     <div className="flex items-center justify-between">
//                       <label htmlFor="reader-speech-rate" className="text-sm font-medium">Reading speed</label>
//                       <span className="text-xs" style={{ color: colors.muted }}>{speechRate}x</span>
//                     </div>
//                     <input id="reader-speech-rate" type="range" min="0.75" max="2" step="0.25" value={speechRate} onChange={(event) => setSpeechRate(Number(event.target.value))} className="w-full" />
//                     <div className="flex justify-between text-xs" style={{ color: colors.muted }}><span>0.75x</span><span>2x</span></div>
//                   </div>

//                   <div className="rounded-xl p-3 text-xs leading-relaxed" style={{ background: colors.page, color: colors.muted }}>
//                     {audioText.trim() ? `${audioText.trim().slice(0, 220)}${audioText.trim().length > 220 ? "…" : ""}` : "Text is not available on this page yet. Navigate to a readable PDF page or EPUB section and try again."}
//                   </div>
//                   {!audioText.trim() && <p className="text-xs" style={{ color: colors.muted }}>Audio uses your browser's built-in speech synthesis. Available voices depend on your device and browser.</p>}
//                 </section>
//               )}

//               {activePanel === "toc" && (
//                 <>
//                   {toc.length === 0 ? (
//                     <p className="text-sm" style={{ color: colors.muted }}>
//                       No table of contents is available for this book.
//                     </p>
//                   ) : (
//                     <TocList
//                       items={toc}
//                       onSelect={openTocItem}
//                       color={colors.text}
//                     />
//                   )}
//                 </>
//               )}

//               {activePanel === "bookmarks" && (
//                 <>
//                   {bookmarkLoading ? (
//                     <Loader2 className="animate-spin" />
//                   ) : bookmarks.length === 0 ? (
//                     <p className="text-sm" style={{ color: colors.muted }}>
//                       No bookmarks yet. Use the bookmark button to save your
//                       reading position.
//                     </p>
//                   ) : (
//                     bookmarks.map((item) => (
//                       <div
//                         key={item._id}
//                         className="flex items-center gap-2 rounded-xl border p-3"
//                         style={{ borderColor: colors.border }}
//                       >
//                         <button
//                           onClick={() => openBookmark(item)}
//                           className="min-w-0 flex-1 text-left"
//                         >
//                           <p className="truncate text-sm font-medium">
//                             {item.label}
//                           </p>
//                           <p className="mt-1 text-xs" style={{ color: colors.muted }}>
//                             {new Date(item.createdAt).toLocaleDateString()}
//                           </p>
//                         </button>

//                         <button
//                           onClick={() => deleteBookmark(item._id)}
//                           className="p-2 text-red-500"
//                           aria-label="Delete bookmark"
//                         >
//                           <Trash2 size={16} />
//                         </button>
//                       </div>
//                     ))
//                   )}
//                 </>
//               )}

//               {activePanel === "notes" && (
//                 <>
//                   {selectedText && (
//                     <div
//                       className="space-y-3 rounded-xl border p-3"
//                       style={{ borderColor: colors.border }}
//                     >
//                       <p className="text-xs font-semibold">Selected passage</p>
//                       <p className="text-sm leading-relaxed">
//                         {selectedText}
//                       </p>

//                       <div className="flex gap-2">
//                         {(["yellow", "green", "blue", "pink"] as const).map(
//                           (color) => (
//                             <button
//                               key={color}
//                               onClick={() => setHighlightColor(color)}
//                               className="h-7 w-7 rounded-full border-2"
//                               style={{
//                                 background: color,
//                                 borderColor:
//                                   highlightColor === color
//                                     ? colors.text
//                                     : "transparent",
//                               }}
//                               aria-label={`${color} highlight`}
//                             />
//                           )
//                         )}
//                       </div>

//                       <textarea
//                         value={noteText}
//                         onChange={(e) => setNoteText(e.target.value)}
//                         placeholder="Write a note about this passage..."
//                         rows={3}
//                         className="w-full rounded-lg border bg-transparent p-3 text-sm outline-none"
//                         style={{ borderColor: colors.border }}
//                       />

//                       <button
//                         onClick={saveNote}
//                         className="w-full rounded-lg px-4 py-2 text-sm font-medium text-white"
//                         style={{ background: colors.accent }}
//                       >
//                         Save highlight and note
//                       </button>
//                     </div>
//                   )}

//                   <div className="flex items-center justify-between">
//                     <h3 className="text-sm font-semibold">
//                       Saved notes ({notes.length})
//                     </h3>
//                     {notesLoading && <Loader2 size={16} className="animate-spin" />}
//                   </div>

//                   {notes.map((item) => (
//                     <div
//                       key={item._id}
//                       className="space-y-2 rounded-xl border p-3"
//                       style={{ borderColor: colors.border }}
//                     >
//                       <div className="flex items-center justify-between">
//                         <span className="text-xs" style={{ color: colors.muted }}>
//                           {item.format === "PDF"
//                             ? `Page ${item.currentPage}`
//                             : "EPUB passage"}
//                         </span>
//                         <button
//                           onClick={() => deleteNote(item._id)}
//                           className="text-red-500"
//                           aria-label="Delete note"
//                         >
//                           <Trash2 size={15} />
//                         </button>
//                       </div>

//                       <p
//                         className="rounded-md p-2 text-sm"
// style={{
//   background: item.color,
//   color: "#292D29",
// }}
//                       >
//                         {item.selectedText}
//                       </p>

//                       {item.note && (
//                         <p className="text-sm">{item.note}</p>
//                       )}
//                     </div>
//                   ))}
//                 </>
//               )}
//             </div>
//             </aside>
//           </>
//         )}
//       </div>
//     </main>
//   );
// }

// function TocList({
//   items,
//   onSelect,
//   color,
//   depth = 0,
// }: {
//   items: TocItem[];
//   onSelect: (item: TocItem) => void;
//   color: string;
//   depth?: number;
// }) {
//   return (
//     <div className="space-y-1">
//       {items.map((item, index) => (
//         <div key={`${item.href || item.page || item.label}-${index}`}>
//           <button
//             onClick={() => onSelect(item)}
//             className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-black/5"
//             style={{
//               color,
//               paddingLeft: `${12 + depth * 14}px`,
//             }}
//           >
//             {item.label}
//           </button>

//           {item.items && item.items.length > 0 && (
//             <TocList
//               items={item.items}
//               onSelect={onSelect}
//               color={color}
//               depth={depth + 1}
//             />
//           )}
//         </div>
//       ))}
//     </div>
//   );
// }

// export default function ReaderPage() {
//   return (
//     <Suspense
//       fallback={
//         <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] text-[#244B3A]">
//           <Loader2 className="mr-3 animate-spin" />
//           Opening your book...
//         </main>
//       }
//     >
//       <ReaderPageContent />
//     </Suspense>
//   );
// }









"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { useParams, useRouter } from "next/navigation";
import "pdfjs-dist/web/pdf_viewer.css";
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Headphones,
  List,
  Loader2,
  Minus,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  Search,
  Settings2,
  Trash2,
  Volume2,
  X,
  Maximize2,
  RotateCcw,
} from "lucide-react";


type Book = {
  bookId: string;
  title: string;
  author?: string;
  description?: string;
  format: "PDF" | "EPUB";
};

type Progress = {
  format?: "PDF" | "EPUB";
  currentPage?: number;
  totalPages?: number;
  percentage?: number;
  progress?: number;
  cfi?: string;
};

type BookmarkItem = {
  _id: string;
  bookId: string;
  format: "PDF" | "EPUB";
  currentPage?: number;
  cfi?: string;
  label: string;
  createdAt: string;
};

type NoteItem = {
  _id: string;
  format: "PDF" | "EPUB";
  currentPage?: number;
  cfi?: string;
  selectedText: string;
  note: string;
  color: "yellow" | "green" | "blue" | "pink";
  createdAt: string;
};

type TocItem = {
  label: string;
  href?: string;
  page?: number;
  items?: TocItem[];
};

type Theme = "light" | "dark";

const COLORS = {
  light: {
    page: "#FAF9F5",
    panel: "#FFFFFF",
    text: "#25352D",
    muted: "#777C73",
    border: "#E8E6DE",
    accent: "#244B3A",
    reader: "#FFFFFF",
  },
  dark: {
    page: "#171B19",
    panel: "#202724",
    text: "#F1F2ED",
    muted: "#A2AAA3",
    border: "#343D37",
    accent: "#8DB69A",
    reader: "#202724",
  },
};

function ReaderPageContent() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id || "");

  // Book and reader state
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloadStatus, setDownloadStatus] = useState<"idle" | "downloading" | "done">("idle");
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const [savedProgress, setSavedProgress] = useState(false);
  const [isReaderFullscreen, setIsReaderFullscreen] = useState(false);

  // Reader settings
  // const [siteTheme, setSiteTheme] = useState<Theme>("light");
  const [fontSize, setFontSize] = useState(18);
  const [lineHeight, setLineHeight] = useState(1.7);
  const [fontFamily, setFontFamily] = useState("Georgia");
  // const [zoom, setZoom] = useState(1.25);
  const [showSettings, setShowSettings] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  // Panels
  const [activePanel, setActivePanel] = useState<
    "toc" | "bookmarks" | "notes" | "audio" | "settings" | null
  >(null);

  const [toc, setToc] = useState<TocItem[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkItem[]>([]);
  const [notes, setNotes] = useState<NoteItem[]>([]);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);
  const [notesLoading, setNotesLoading] = useState(false);

  // Selection and notes
  const [selectedText, setSelectedText] = useState("");
  const [selectedCFI, setSelectedCFI] = useState("");
  const [noteText, setNoteText] = useState("");
  const [highlightColor, setHighlightColor] =
    useState<NoteItem["color"]>("yellow");

  // Audio
  const [speaking, setSpeaking] = useState(false);
  const [speechPaused, setSpeechPaused] = useState(false);
  const [speechRate, setSpeechRate] = useState(1);
  const [audioText, setAudioText] = useState("");
  const [audioPosition, setAudioPosition] = useState(0);

  // Search
  const [searchText, setSearchText] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // Refs
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textLayerRef = useRef<HTMLDivElement | null>(null);
  const pdfRef = useRef<any>(null);
  const pdfTaskRef = useRef<any>(null);
  const epubRef = useRef<any>(null);
  const renditionRef = useRef<any>(null);
  const epubElementRef = useRef<HTMLDivElement>(null);
  const appliedEpubHighlightsRef = useRef<string[]>([]);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
  const speechChunksRef = useRef<string[]>([]);
  const speechIndexRef = useRef(0);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [zoom, setZoom] = useState(1);
const [siteTheme, setSiteTheme] = useState<Theme>("light");
const [siteColors, setSiteColors] = useState(COLORS.light);
const [zoomMode, setZoomMode] = useState<"custom" | "width" | "page">("width");

const readerContainerRef = useRef<HTMLDivElement | null>(null);
const readerFullscreenRef = useRef<HTMLDivElement | null>(null);
  
const [isPdfPageRendered, setIsPdfPageRendered] = useState(false);

  const fileUrl = `/api/books/${encodeURIComponent(id)}/file`;
  const colors = siteColors;

// reader setting updated
  const changeZoom = (value: number) => {
  const nextZoom = Math.min(2, Math.max(0.5, value));

  setZoom(nextZoom);
  setZoomMode("custom");
};

const fitWidth = async () => {
  const pdf = pdfRef.current;
  const container = readerContainerRef.current;

  if (!pdf || !container) return;

  const pdfPage = await pdf.getPage(page);
  const viewport = pdfPage.getViewport({ scale: 1 });

  const availableWidth = container.clientWidth - 40;
  const nextZoom = Math.min(
    2,
    Math.max(0.5, availableWidth / viewport.width)
  );

  setZoom(nextZoom);
  setZoomMode("width");
};

const fitPage = async () => {
  const pdf = pdfRef.current;
  const container = readerContainerRef.current;

  if (!pdf || !container) return;

  const pdfPage = await pdf.getPage(page);
  const viewport = pdfPage.getViewport({ scale: 1 });

  const availableWidth = container.clientWidth - 40;
  const availableHeight = container.clientHeight - 40;

  const nextZoom = Math.min(
    2,
    Math.max(
      0.5,
      Math.min(
        availableWidth / viewport.width,
        availableHeight / viewport.height
      )
    )
  );

  setZoom(nextZoom);
  setZoomMode("page");
};

const toggleFullscreen = async () => {
  const element = readerFullscreenRef.current;

  if (!element) return;

  if (!document.fullscreenElement) {
    await element.requestFullscreen();
  } else {
    await document.exitFullscreen();
  }
};

useEffect(() => {
  const syncFullscreen = () => {
    setIsReaderFullscreen(document.fullscreenElement === readerFullscreenRef.current);
  };

  document.addEventListener("fullscreenchange", syncFullscreen);
  syncFullscreen();

  return () => document.removeEventListener("fullscreenchange", syncFullscreen);
}, []);

const resetReaderSettings = async () => {
  setZoom(1);
  setZoomMode("width");
  setFontSize(18);
  setLineHeight(1.7);
  setFontFamily("Georgia");

  localStorage.removeItem("booknest-reader-settings");

  await fitWidth();
};
  // Load user preferences
  useEffect(() => {
    try {
      const saved = localStorage.getItem("booknest-reader-settings");
      if (!saved) return;

      const settings = JSON.parse(saved);

      if (Number.isFinite(settings.fontSize)) {
        setFontSize(Math.min(30, Math.max(12, settings.fontSize)));
      }
      if (Number.isFinite(settings.lineHeight)) {
        setLineHeight(Math.min(2.2, Math.max(1.2, settings.lineHeight)));
      }
      if (["Georgia", "Arial", "Verdana", "Times New Roman"].includes(settings.fontFamily)) {
        setFontFamily(settings.fontFamily);
      }
      if (Number.isFinite(settings.zoom)) {
        setZoom(Math.min(2.5, Math.max(0.75, settings.zoom)));
      }
    } catch {
      // Ignore invalid local preferences.
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;

    const syncSiteTheme = () => {
      const currentTheme: Theme =
        root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const css = window.getComputedStyle(root);

      setSiteTheme(currentTheme);
      setSiteColors({
        page: css.getPropertyValue("--background").trim() || COLORS[currentTheme].page,
        panel: css.getPropertyValue("--surface").trim() || COLORS[currentTheme].panel,
        text: css.getPropertyValue("--foreground").trim() || COLORS[currentTheme].text,
        muted: css.getPropertyValue("--muted").trim() || COLORS[currentTheme].muted,
        border: css.getPropertyValue("--border").trim() || COLORS[currentTheme].border,
        accent: css.getPropertyValue("--primary").trim() || COLORS[currentTheme].accent,
        reader: css.getPropertyValue("--surface").trim() || COLORS[currentTheme].reader,
      });
    };

    syncSiteTheme();

    const observer = new MutationObserver(syncSiteTheme);
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "booknest-reader-settings",
      JSON.stringify({ fontSize, lineHeight, fontFamily, zoom })
    );
  }, [fontSize, lineHeight, fontFamily, zoom]);

  // Load book details
  useEffect(() => {
    if (!id) return;

    let active = true;

    async function loadBook() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `/api/books/${encodeURIComponent(id)}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load book");
        }

        const loadedBook = data.book || data;

        if (
          !loadedBook?.bookId ||
          !["PDF", "EPUB"].includes(loadedBook.format)
        ) {
          throw new Error("Invalid book information");
        }

        if (active) setBook(loadedBook);
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to open book"
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBook();

    return () => {
      active = false;
    };
  }, [id]);

  // Load bookmarks
  const loadBookmarks = useCallback(async () => {
    try {
      setBookmarkLoading(true);

      const response = await fetch(
        `/api/bookmarks?bookId=${encodeURIComponent(id)}`
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load bookmarks");
      }

      setBookmarks(data.bookmarks || []);
    } catch (err) {
      console.error("Bookmark loading error:", err);
    } finally {
      setBookmarkLoading(false);
    }
  }, [id]);

  // Load notes
  const loadNotes = useCallback(async () => {
    try {
      setNotesLoading(true);

      const response = await fetch(
        `/api/notes?bookId=${encodeURIComponent(id)}`
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load notes");
      }

      setNotes(data.notes || []);
    } catch (err) {
      console.error("Notes loading error:", err);
    } finally {
      setNotesLoading(false);
    }
  }, [id]);

  // Load saved progress
  const loadProgress = useCallback(async () => {
    try {
      const response = await fetch(
        `/api/reading-progress?bookId=${encodeURIComponent(id)}`
      );

      if (!response.ok) {
        throw new Error("Unable to load reading progress");
      }

      const data = await response.json();
      return data.success ? data.progress : null;
    } catch (err) {
      console.error("Progress loading error:", err);
      return null;
    }
  }, [id]);

  useEffect(() => {
    if (!id) return;
    loadBookmarks();
    loadNotes();
  }, [id, loadBookmarks, loadNotes]);

  // Save progress
  const saveProgress = useCallback(
    async (payload: Record<string, unknown>) => {
      try {
        const response = await fetch("/api/reading-progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ bookId: id, ...payload }),
        });

        if (!response.ok) {
          throw new Error("Unable to save reading progress");
        }

        const data = await response.json();
        setSavedProgress(Boolean(data.success));
      } catch (err) {
        console.error("Progress save error:", err);
        setSavedProgress(false);
      }
    },
    [id]
  );

  // Debounce progress writes
  const queueProgressSave = useCallback(
    (payload: Record<string, unknown>) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);

      saveTimerRef.current = setTimeout(() => {
        void saveProgress(payload);
      }, 700);
    },
    [saveProgress]
  );

  // PDF loading
  useEffect(() => {
    if (!book || book.format !== "PDF") return;

    let active = true;
    let task: any = null;

    async function loadPDF() {
      try {
        setError("");

        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

        task = pdfjs.getDocument({ url: fileUrl });
        pdfTaskRef.current = task;

        const pdf = await task.promise;

        if (!active) {
          await task.destroy();
          return;
        }

        pdfRef.current = pdf;
        setTotalPages(pdf.numPages);

        const saved: Progress | null = await loadProgress();

        if (!active) return;

        const initialPage = Math.min(
          Math.max(saved?.currentPage || 1, 1),
          pdf.numPages
        );

        setPage(initialPage);
        setPercentage(
          Math.round(
            ((initialPage - 1) / Math.max(pdf.numPages, 1)) * 100
          )
        );

        try {
          const outline = await pdf.getOutline();

          if (outline?.length) {
            const items: TocItem[] = [];

            async function parseOutline(entries: any[]): Promise<TocItem[]> {
              const result: TocItem[] = [];

              for (const entry of entries) {
                let targetPage: number | undefined;

                try {
                  if (entry.dest) {
                    const destination =
                      typeof entry.dest === "string"
                        ? await pdf.getDestination(entry.dest)
                        : entry.dest;

                    if (destination) {
                      const pageIndex = await pdf.getPageIndex(
                        destination[0]
                      );
                      targetPage = pageIndex + 1;
                    }
                  }
                } catch {
                  targetPage = undefined;
                }

                result.push({
                  label: entry.title || "Untitled section",
                  page: targetPage,
                  items: entry.items?.length
                    ? await parseOutline(entry.items)
                    : [],
                });
              }

              return result;
            }

            items.push(...(await parseOutline(outline)));
            setToc(items);
          }
        } catch (err) {
          console.warn("PDF outline unavailable:", err);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to open PDF"
          );
        }
      }
    }

    loadPDF();

    return () => {
      active = false;

      if (task) {
        void task.destroy().catch(() => {});
      }

      pdfRef.current = null;
      pdfTaskRef.current = null;
    };
  }, [book, fileUrl, loadProgress]);

// Render PDF page, text layer and extract text for audio
useEffect(() => {
  if (
    !pdfRef.current ||
    !canvasRef.current ||
    !textLayerRef.current ||
    book?.format !== "PDF"
  ) {
    return;
  }

  let active = true;
  let renderTask: any = null;

  async function renderPage() {
    try {
      setIsPdfPageRendered(false);
      const pdf = pdfRef.current;
      const pdfPage = await pdf.getPage(page);

      if (!active) return;

      const viewport = pdfPage.getViewport({ scale: zoom });
      const canvas = canvasRef.current;
      const textLayerDiv = textLayerRef.current;
      const context = canvas?.getContext("2d");

      if (!canvas || !context || !textLayerDiv) return;

      // Render PDF canvas
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.style.width = `${viewport.width}px`;
      canvas.style.height = `${viewport.height}px`;

      renderTask = pdfPage.render({
        canvasContext: context,
        viewport,
      });

      await renderTask.promise;

      if (!active) return;

      // Create selectable PDF text layer
      const textContent = await pdfPage.getTextContent();

      textLayerDiv.innerHTML = "";
      textLayerDiv.style.width = `${viewport.width}px`;
      textLayerDiv.style.height = `${viewport.height}px`;

      const { TextLayer } = await import("pdfjs-dist");

      const textLayer = new TextLayer({
        textContentSource: textContent,
        container: textLayerDiv,
        viewport,
      });

      await textLayer.render();
      setIsPdfPageRendered(true);

      if (!active) return;

      const text = textContent.items
        .map((item: any) => item.str || "")
        .join(" ")
        .trim();

      setAudioText(text);

      setPercentage(
        Math.round((page / Math.max(totalPages, 1)) * 100)
      );

      queueProgressSave({
        format: "PDF",
        currentPage: page,
        totalPages,
      });
    } catch (err: any) {
      if (err?.name === "RenderingCancelledException") return;

      if (active) {
        setError(
          err instanceof Error ? err.message : "PDF rendering failed"
        );
      }
    }
  }

  renderPage();

  return () => {
    active = false;

    if (renderTask) {
      try {
        renderTask.cancel();
      } catch {}
    }

    if (textLayerRef.current) {
      textLayerRef.current.innerHTML = "";
    }
  };
}, [page, totalPages, zoom, book, queueProgressSave]);


  // EPUB loading
  useEffect(() => {
    if (
      !book ||
      book.format !== "EPUB" ||
      !epubElementRef.current
    ) {
      return;
    }

    let active = true;
    let publication: any = null;
    let rendition: any = null;
    let locationHandler: any = null;

    async function loadEPUB() {
      try {
        setError("");

        const ePub = (await import("epubjs")).default;

        publication = ePub(fileUrl);
        epubRef.current = publication;

        rendition = publication.renderTo(epubElementRef.current!, {
          width: "100%",
          height: "100%",
          flow: "paginated",
          spread: "auto",
        });



        rendition.on("selected", (cfiRange: string, contents: any) => {
  const selection = contents?.window?.getSelection();
  const text = selection?.toString().trim();

  if (!text || !cfiRange) return;

  setSelectedText(text.slice(0, 10000));
  setSelectedCFI(cfiRange);
  setActivePanel("notes");
});

        renditionRef.current = rendition;

        await publication.ready;

        if (!active) return;

        try {
          const navigation = await publication.loaded.navigation;

          function mapToc(items: any[]): TocItem[] {
            return (items || []).map((item: any) => ({
              label: item.label || "Untitled chapter",
              href: item.href,
              items: mapToc(item.subitems || []),
            }));
          }

          setToc(mapToc(navigation.toc));
        } catch (err) {
          console.warn("EPUB navigation unavailable:", err);
        }

        await publication.locations.generate(1000);

        if (!active) return;

        const saved: Progress | null = await loadProgress();

        if (!active) return;

        locationHandler = (location: any) => {
          if (!active || !location?.start?.cfi) return;

          const cfi = location.start.cfi;
          const raw = location.start.percentage || 0;
          const nextPercentage = Math.round(raw * 100);

          setPercentage(nextPercentage);

          queueProgressSave({
            format: "EPUB",
            cfi,
            percentage: nextPercentage,
          });

          try {
            const contents = rendition.getContents();
            const text = contents
              .map((content: any) =>
                content.document?.body?.innerText || ""
              )
              .join(" ")
              .trim();

            if (text) setAudioText(text);
          } catch {}
        };

        rendition.on("relocated", locationHandler);

        if (saved?.cfi) {
          await rendition.display(saved.cfi);
        } else {
          await rendition.display();
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to open EPUB"
          );
        }
      }
    }

    loadEPUB();

    return () => {
      active = false;

      if (locationHandler && rendition) {
        rendition.off("relocated", locationHandler);
      }

      rendition?.destroy();
      publication?.destroy();

      epubRef.current = null;
      renditionRef.current = null;
    };
  }, [book, fileUrl, loadProgress, queueProgressSave]);

  // Apply theme and typography to EPUB content
  useEffect(() => {
    const rendition = renditionRef.current;
    if (!rendition) return;

    try {
      rendition.themes.default({
        body: {
          color: colors.text,
          background: colors.reader,
          "font-family": fontFamily,
          "font-size": `${fontSize}px`,
          "line-height": String(lineHeight),
        },
        p: {
          "line-height": String(lineHeight),
        },
      });

      rendition.themes.select("default");
    } catch (err) {
      console.warn("Unable to apply EPUB theme:", err);
    }
  }, [siteTheme, fontFamily, fontSize, lineHeight, book]);

  // Page navigation
  function changePDFPage(nextPage: number) {
    if (nextPage < 1 || nextPage > totalPages) return;
    setSavedProgress(false);
    setPage(nextPage);
  }

  function changeEPUBPage(direction: "next" | "prev") {
    const rendition = renditionRef.current;
    if (!rendition) return;

    setSavedProgress(false);

    if (direction === "next") {
      void rendition.next();
    } else {
      void rendition.prev();
    }
  }

  // Add bookmark
  async function addBookmark() {
    if (!book) return;

    try {
      let payload: Record<string, unknown>;

      if (book.format === "PDF") {
        payload = {
          bookId: id,
          format: "PDF",
          currentPage: page,
          label: `Page ${page}`,
        };
      } else {
        const location = renditionRef.current?.currentLocation();
        const cfi = location?.start?.cfi;

        if (!cfi) {
          alert("Unable to determine EPUB location");
          return;
        }

        payload = {
          bookId: id,
          format: "EPUB",
          cfi,
          label: `Reading position ${Math.round(
            (location.start.percentage || 0) * 100
          )}%`,
        };
      }

      const response = await fetch("/api/bookmarks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save bookmark");
      }

      await loadBookmarks();
    } catch (err) {
      console.error("Bookmark save error:", err);
      alert(err instanceof Error ? err.message : "Unable to save bookmark");
    }
  }

  // Open bookmark
  async function openBookmark(item: BookmarkItem) {
    if (item.format === "PDF" && item.currentPage) {
      setPage(item.currentPage);
    }

    if (item.format === "EPUB" && item.cfi) {
      await renditionRef.current?.display(item.cfi);
    }

    setActivePanel(null);
  }

  // Delete bookmark
  async function deleteBookmark(bookmarkId: string) {
    try {
      const response = await fetch(
        `/api/bookmarks?bookmarkId=${encodeURIComponent(bookmarkId)}`,
        { method: "DELETE" }
      );

      if (!response.ok) throw new Error("Unable to delete bookmark");

      setBookmarks((items) =>
        items.filter((item) => item._id !== bookmarkId)
      );
    } catch (err) {
      console.error(err);
      alert("Unable to delete bookmark");
    }
  }

  // Capture text selection for notes/highlights
  function captureSelection() {
    const selection = window.getSelection();
    const text = selection?.toString().trim() || "";

    if (!text) return;

    setSelectedText(text.slice(0, 10000));

    if (book?.format === "EPUB") {
      try {
        const range = selection?.getRangeAt(0);
        if (range) {
          const cfi = renditionRef.current?.getRange(range);
          if (cfi) setSelectedCFI(cfi);
        }
      } catch (err) {
        console.warn("Unable to get selected EPUB location:", err);
      }
    } else {
      setSelectedCFI("");
    }

    setActivePanel("notes");
  }

  // Save note/highlight
  async function saveNote() {
    if (!book || !selectedText.trim()) return;

    if (book.format === "EPUB" && !selectedCFI) {
      alert("Please select text inside the EPUB reader.");
      return;
    }

    try {
      const payload = {
        bookId: id,
        format: book.format,
        ...(book.format === "PDF"
          ? { currentPage: page }
          : { cfi: selectedCFI }),
        selectedText,
        note: noteText,
        color: highlightColor,
      };

      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save note");
      }

      setSelectedText("");
      setSelectedCFI("");
      setNoteText("");

      window.getSelection()?.removeAllRanges();

      await loadNotes();
    } catch (err) {
      console.error("Note save error:", err);
      alert(err instanceof Error ? err.message : "Unable to save note");
    }
  }

  // Delete note
  async function deleteNote(noteId: string) {
    try {
      const response = await fetch(
        `/api/notes?noteId=${encodeURIComponent(noteId)}`,
        { method: "DELETE" }
      );

      if (!response.ok) throw new Error("Unable to delete note");

      setNotes((items) => items.filter((item) => item._id !== noteId));
    } catch (err) {
      console.error(err);
      alert("Unable to delete note");
    }
  }

  // Navigate to TOC entry
  async function openTocItem(item: TocItem) {
    if (book?.format === "PDF" && item.page) {
      setPage(item.page);
    } else if (book?.format === "EPUB" && item.href) {
      await renditionRef.current?.display(item.href);
    }

    setActivePanel(null);
  }

  // Text-to-speech
  function stopSpeech() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    setSpeaking(false);
    setSpeechPaused(false);
    speechChunksRef.current = [];
    speechIndexRef.current = 0;
  }

  function speakChunk(index: number) {
    if (!("speechSynthesis" in window)) return;

    const chunks = speechChunksRef.current;

    if (index >= chunks.length) {
      setSpeaking(false);
      setSpeechPaused(false);
      return;
    }

    speechIndexRef.current = index;

    const utterance = new SpeechSynthesisUtterance(chunks[index]);
    utterance.rate = speechRate;
    utterance.onend = () => {
      if (speechIndexRef.current === index) {
        speakChunk(index + 1);
      }
    };
    utterance.onerror = () => {
      setSpeaking(false);
      setSpeechPaused(false);
    };

    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
    setSpeechPaused(false);
  }

  function startSpeech() {
    if (!("speechSynthesis" in window)) {
      alert("Text-to-speech is not supported in this browser.");
      return;
    }

    const text = audioText.trim();

    if (!text) {
      alert("No readable text is available on this page yet.");
      return;
    }

    stopSpeech();

    const sentences =
      text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];

    speechChunksRef.current = sentences
      .map((sentence) => sentence.trim())
      .filter(Boolean);

    speakChunk(0);
  }

  function pauseSpeech() {
    if (!("speechSynthesis" in window)) return;

    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setSpeechPaused(false);
    } else {
      window.speechSynthesis.pause();
      setSpeechPaused(true);
    }
  }

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, []);


  // Render saved note/highlight colours directly over the book content.
  useEffect(() => {
    if (!book || typeof window === "undefined") return;

    const colorMap: Record<NoteItem["color"], string> = {
      yellow: "#B45309",
      green: "#15803D",
      blue: "#1D4ED8",
      pink: "#DB2777",
    };
    const softColorMap: Record<NoteItem["color"], string> = {
      yellow: "rgba(250, 204, 21, 0.18)",
      green: "rgba(74, 222, 128, 0.16)",
      blue: "rgba(96, 165, 250, 0.16)",
      pink: "rgba(244, 114, 182, 0.16)",
    };

    if (book.format === "PDF") {
      const layer = textLayerRef.current;
      const cssHighlights = (window as any).CSS?.highlights;
      const HighlightCtor = (window as any).Highlight;

      if (!layer || !cssHighlights || !HighlightCtor) return;

      // const styleId = "booknest-pdf-highlight-styles";
      // let styleElement = document.getElementById(styleId) as HTMLStyleElement | null;
      // if (!styleElement) {
      //   const newStyleElement = document.createElement("style");
      //   newStyleElement.id = styleId;
      //   document.head.appendChild(newStyleElement);
      //   styleElement = newStyleElement;
      // }

      const activeNotes = notes.filter(
        (item) => item.format === "PDF" && item.currentPage === page && item.selectedText
      );

      const treeWalker = document.createTreeWalker(
        layer,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: (node) =>
            node.textContent?.trim()
              ? NodeFilter.FILTER_ACCEPT
              : NodeFilter.FILTER_REJECT,
        }
      );

      const textNodes: Text[] = [];
      let fullText = "";
      let currentNode: Node | null;

      while ((currentNode = treeWalker.nextNode())) {
        const textNode = currentNode as Text;
        textNodes.push(textNode);
        fullText += textNode.textContent || "";
      }

      const nodeOffsets: Array<{ node: Text; start: number; end: number }> = [];
      let offset = 0;
      for (const node of textNodes) {
        const length = node.textContent?.length || 0;
        nodeOffsets.push({ node, start: offset, end: offset + length });
        offset += length;
      }

      const rangesByColor: Record<NoteItem["color"], Range[]> = {
        yellow: [],
        green: [],
        blue: [],
        pink: [],
      };

      for (const item of activeNotes) {
        const needle = item.selectedText.trim().replace(/\s+/g, " ");
        if (!needle) continue;

        const normalizedText = fullText.replace(/\s+/g, " ");
        const start = normalizedText.indexOf(needle);
        if (start < 0) continue;

        // Map the normalized match back to the original text layer offsets.
        const originalNeedle = item.selectedText.trim();
        const originalStart = fullText.indexOf(originalNeedle);
        if (originalStart < 0) continue;

        const originalEnd = originalStart + originalNeedle.length;
        const startEntry = nodeOffsets.find((entry) => originalStart >= entry.start && originalStart < entry.end);
        const endEntry = [...nodeOffsets].reverse().find((entry) => originalEnd > entry.start && originalEnd <= entry.end);
        if (!startEntry || !endEntry) continue;

        try {
          const range = document.createRange();
          range.setStart(startEntry.node, originalStart - startEntry.start);
          range.setEnd(endEntry.node, originalEnd - endEntry.start);
          rangesByColor[item.color].push(range);
        } catch {
          // Ignore a saved passage that no longer maps to this rendered text layer.
        }
      }

      const highlightNames = ["yellow", "green", "blue", "pink"].map(
        (color) => `booknest-${color}`
      );
      highlightNames.forEach((name) => cssHighlights.delete(name));

      const cssRules = (Object.keys(colorMap) as NoteItem["color"][])
        .map((color) => `::highlight(booknest-${color}) { background-color: ${softColorMap[color]}; color: ${colorMap[color]}; }`)
        .join("\n");
      // styleElement.textContent = cssRules;

      (Object.keys(rangesByColor) as NoteItem["color"][]).forEach((color) => {
        if (rangesByColor[color].length) {
          const highlight = new HighlightCtor(...rangesByColor[color]);
          try {
            highlight.priority = notes.length;
          } catch {}
          cssHighlights.set(`booknest-${color}`, highlight);
        }
      });

      return () => {
        highlightNames.forEach((name) => cssHighlights.delete(name));
      };
    }

    // EPUB selections are resolved from their saved CFI inside each EPUB iframe.
    // CSS Custom Highlights colour the actual glyphs, not just an overlay.
    const rendition = renditionRef.current;
    const publication = epubRef.current;
    if (!rendition || !publication) return;

    const cleanup: Array<() => void> = [];
    const applyEpubTextColors = () => {
      const contents = rendition.getContents?.() || [];
      contents.forEach((content: any, contentIndex: number) => {
        const doc = content.document || content.window?.document;
        const win = content.window || doc?.defaultView;
        const cssHighlights = win?.CSS?.highlights;
        const HighlightCtor = win?.Highlight;
        if (!doc || !cssHighlights || !HighlightCtor) return;

//         const styleId = `booknest-epub-highlight-style-${contentIndex}`;
//        let styleElement = document.getElementById(styleId) as HTMLStyleElement | null;

// if (!styleElement) {
//   const newStyleElement = document.createElement("style");
//   newStyleElement.id = styleId;
//   document.head.appendChild(newStyleElement);
//   styleElement = newStyleElement;
// }

// styleElement.textContent = "...";

//         styleElement.textContent = (Object.keys(colorMap) as NoteItem["color"][])
          // .map((color) =>
          //   `::highlight(booknest-epub-${color}) { color: ${colorMap[color]}; background-color: ${softColorMap[color]}; }`
          // )
          // .join("\\n");

        (Object.keys(colorMap) as NoteItem["color"][]).forEach((color) => {
          const ranges: Range[] = [];
          notes
            .filter((item) => item.format === "EPUB" && item.color === color && item.cfi)
            .forEach((item) => {
              try {
                const range = publication.getRange(item.cfi);
                if (range && doc.contains(range.startContainer)) ranges.push(range);
              } catch {
                // The passage may belong to another not-yet-rendered EPUB section.
              }
            });

          const key = `booknest-epub-${color}`;
          cssHighlights.delete(key);
          if (ranges.length) {
            const highlight = new HighlightCtor(...ranges);
            // Keep overlapping saved passages visually clean and deterministic.
            try {
              highlight.priority = notes.length;
            } catch {}
            cssHighlights.set(key, highlight);
          }
        });

        cleanup.push(() => {
          (Object.keys(colorMap) as NoteItem["color"][]).forEach((color) =>
            cssHighlights.delete(`booknest-epub-${color}`)
          );
        });
      });
    };

    applyEpubTextColors();
    const onRendered = () => applyEpubTextColors();
    rendition.on?.("rendered", onRendered);

    return () => {
      rendition.off?.("rendered", onRendered);
      cleanup.forEach((fn) => fn());
    };
  }, [book, notes, page]);

  // Keyboard shortcuts
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;

      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        if (book?.format === "PDF") changePDFPage(page + 1);
        else changeEPUBPage("next");
      }

      if (event.key === "ArrowLeft") {
        if (book?.format === "PDF") changePDFPage(page - 1);
        else changeEPUBPage("prev");
      }

      if (event.key.toLowerCase() === "b") {
        void addBookmark();
      }

      if (event.key === "Escape") {
        setActivePanel(null);
        setShowSettings(false);
        setShowSearch(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  // const downloadUrl = `/api/books/${encodeURIComponent(id)}/download`;
  const downloadUrl = `/api/books/${encodeURIComponent(id)}/file`;

const handleDownload = async () => {
  if (downloadStatus === "downloading") return;

  setDownloadStatus("downloading");

  try {
    const response = await fetch(fileUrl, {
      method: "GET",
      credentials: "same-origin",
    });

    if (!response.ok) {
      throw new Error("Unable to download book");
    }

    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);

    const extension = book?.format === "EPUB" ? "epub" : "pdf";
    const safeTitle = (book?.title || "book")
      .replace(/[<>:"/\|?*\x00-\x1F]/g, "")
      .trim();

    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = `${safeTitle || "book"}.${extension}`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);

    setDownloadStatus("done");
    window.setTimeout(() => setDownloadStatus("idle"), 2200);
  } catch (error) {
    console.error("Book download failed:", error);
    setDownloadStatus("idle");
    alert("Download failed. Please try again.");
  }
};



  if (loading) {
    return (
//       <main
//   className="flex min-h-screen items-center justify-center"
//   // style={{
//   //   background: COLORS.light.page,
//   //   color: COLORS.light.accent,
//   // }}
//   style={{
//   background: "var(--background)",
//   color: "var(--foreground)",
// }}
// >
//         <Loader2 className="animate-spin mr-3" />
//         Opening your book...
//       </main>


<main
  className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden"
  style={{
    background: "var(--background)",
    color: "var(--foreground)",
  }}
>
  {/* Header Skeleton */}
  <header
    className="flex h-16 shrink-0 items-center gap-3 border-b px-4"
    style={{ borderColor: "var(--border)" }}
  >
    <div className="h-9 w-9 animate-pulse rounded-lg bg-[var(--surface-secondary)]" />

    <div className="flex-1 space-y-2">
      <div className="h-4 w-40 max-w-[60%] animate-pulse rounded bg-[var(--surface-secondary)]" />
      <div className="h-3 w-24 animate-pulse rounded bg-[var(--surface-secondary)]" />
    </div>

    <div className="h-9 w-9 animate-pulse rounded-lg bg-[var(--surface-secondary)]" />
  </header>

  {/* Book Content Skeleton */}
  <section className="flex min-h-0 flex-1 items-center justify-center overflow-hidden p-4">
    <div
      className="h-full max-h-[75vh] w-full max-w-3xl animate-pulse rounded-xl border"
      style={{
        background: "var(--surface)",
        borderColor: "var(--border)",
      }}
    />
  </section>

  {/* Footer Skeleton */}
  <footer
    className="flex h-20 shrink-0 items-center justify-center gap-6 border-t"
    style={{ borderColor: "var(--border)" }}
  >
    <div className="h-10 w-10 animate-pulse rounded-xl bg-[var(--surface-secondary)]" />
    <div className="h-3 w-28 animate-pulse rounded bg-[var(--surface-secondary)]" />
    <div className="h-10 w-10 animate-pulse rounded-xl bg-[var(--surface-secondary)]" />
  </footer>
</main>

    );
  }

  if (error || !book) {
    return (
      <main
  className="flex min-h-screen flex-col items-center justify-center gap-4 p-6"
  style={{
    background: colors.page,
    color: colors.text,
  }}
> 
      <BookOpen size={36} />
        <p className="text-center">{error || "Book not found"}</p>
        <button
          onClick={() => router.back()}
          // className="rounded-xl bg-[#244B3A] px-5 py-3 text-white"
           className="rounded-xl px-5 py-3 text-white"
    style={{ background: colors.accent }}
        >
          Go back
        </button>
      </main>
    );
  }

  return (
    <main
      ref={readerFullscreenRef}
      className="flex h-[100dvh] min-h-0 w-full flex-col overflow-hidden"
      style={{
        background: colors.page,
        color: colors.text,
      }}
      onMouseUp={captureSelection}
      onTouchEnd={captureSelection}
    >
      {/* Top navigation */}
      <header
  className="relative z-40 flex min-h-14 shrink-0 items-center gap-2 border-b px-2.5 sm:min-h-16 sm:gap-3 sm:px-5 lg:px-8"
  style={{
    background: colors.panel,
    borderColor: colors.border,
  }}
>
  <button
    onClick={() => router.back()}
    className="shrink-0 rounded-lg p-2 transition hover:bg-black/5"
    aria-label="Go back"
  >
    <ArrowLeft size={20} />
  </button>

  <div className="min-w-0 flex-1">
    <h1 className="truncate text-sm font-semibold sm:text-base">
      {book.title}
    </h1>
    <p className="truncate text-[11px] sm:text-xs" style={{ color: colors.muted }}>
      {book.author || "BookNest Reader"} · {book.format}
    </p>
  </div>

  <button
    type="button"
    onClick={() => void addBookmark()}
    className="flex shrink-0 items-center justify-center rounded-lg border p-2 transition hover:bg-black/5"
    style={{
      borderColor: colors.border,
      color: colors.accent,
      background: bookmarks.some((item) =>
        book.format === "PDF"
          ? item.format === "PDF" && item.currentPage === page
          : item.format === "EPUB" && item.cfi === renditionRef.current?.currentLocation()?.start?.cfi
      ) ? `${colors.accent}18` : "transparent",
    }}
    aria-label="Bookmark current page"
    title="Bookmark current page"
  >
    <Bookmark size={18} fill={bookmarks.some((item) =>
      book.format === "PDF"
        ? item.format === "PDF" && item.currentPage === page
        : item.format === "EPUB" && item.cfi === renditionRef.current?.currentLocation()?.start?.cfi
    ) ? "currentColor" : "none"} />
  </button>

  <button
    type="button"
    onClick={() => void handleDownload()}
    disabled={downloadStatus === "downloading"}
    className="flex min-w-10 shrink-0 items-center justify-center gap-2 rounded-lg border p-2 text-xs transition hover:bg-black/5 disabled:cursor-wait disabled:opacity-70 sm:min-w-0 sm:px-3 sm:py-2"
    style={{
      borderColor: downloadStatus === "done" ? "#16A34A" : colors.border,
      color: downloadStatus === "done" ? "#16A34A" : colors.text,
    }}
    aria-label={
      downloadStatus === "downloading"
        ? "Downloading book"
        : downloadStatus === "done"
          ? "Download started"
          : "Download book"
    }
    title={
      downloadStatus === "downloading"
        ? "Downloading..."
        : downloadStatus === "done"
          ? "Download started"
          : "Download book"
    }
  >
    {downloadStatus === "downloading" ? (
      <Loader2 size={17} className="animate-spin" />
    ) : downloadStatus === "done" ? (
      <Check size={17} />
    ) : (
      <Download size={17} />
    )}
    <span className="hidden sm:inline">
      {downloadStatus === "downloading"
        ? "Downloading..."
        : downloadStatus === "done"
          ? "Downloaded"
          : "Download"}
    </span>
  </button>

  <div className="relative shrink-0">
    <button
      type="button"
      onClick={() => setShowMoreMenu((value) => !value)}
      className="rounded-lg p-2 hover:bg-black/5"
      aria-label="More reader options"
      aria-expanded={showMoreMenu}
    >
      <MoreHorizontal size={20} />
    </button>

    {showMoreMenu && (
      <>
        <button
          className="fixed inset-0 z-40 cursor-default"
          aria-label="Close menu"
          onClick={() => setShowMoreMenu(false)}
        />

        <div
          className="absolute right-0 top-full z-50 mt-2 w-[min(240px,calc(100vw-24px))] overflow-hidden rounded-xl border p-2 shadow-xl"
          style={{
            background: colors.panel,
            borderColor: colors.border,
          }}
        >
          {([
            ["settings", "Reader settings", Settings2],
            ["toc", "Table of contents", List],
            ["bookmarks", "Bookmarks", Bookmark],
            ["notes", "Notes & highlights", BookOpen],
            ["audio", "Audio reader", Headphones],
          ] as const).map(([panel, label, Icon]) => (
            <button
              key={panel}
              onClick={() => {
                setActivePanel(panel);
                setShowMoreMenu(false);
              }}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm hover:bg-black/5"
            >
              <Icon size={17} />
              {label}
            </button>
          ))}

          <button
            onClick={() => {
              void toggleFullscreen();
              setShowMoreMenu(false);
            }}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm hover:bg-black/5"
          >
            <Maximize2 size={17} />
            Full screen
          </button>
        </div>
      </>
    )}
  </div>
</header>

      {/* Progress bar */}
      <div className="h-1 w-full shrink-0" style={{ background: colors.border }}>
        <div
          className="h-full transition-all"
          style={{
            width: `${Math.min(100, Math.max(0, percentage))}%`,
            background: colors.accent,
          }}
        />
      </div>

      {/* Main reader */}
     <div className="relative flex min-h-0 flex-1 overflow-hidden">
  <section className="flex min-h-0 min-w-0 flex-1 flex-col">
    <div
      ref={readerContainerRef}
      className="flex min-h-0 flex-1 justify-center overflow-auto overscroll-contain p-2 pb-28 sm:p-5 sm:pb-5 lg:p-8"
      style={{ background: colors.page }}
    >
      {book.format === "PDF" ? (
        <div className="my-auto flex w-full max-w-full justify-center">
          {/* <div className="relative mx-auto inline-block max-w-full shadow-xl"> */}
          <div
  className={`relative mx-auto inline-block max-w-full ${
    isPdfPageRendered ? "shadow-xl" : "shadow-none"
  }`}
>
            {/* {bookmarks.some(
              (item) => item.format === "PDF" && item.currentPage === page
            ) && (
              <div */}
              {isPdfPageRendered && bookmarks.some(
  (item) => item.format === "PDF" && item.currentPage === page
) && (
  <div
                className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-bl-xl rounded-tr-lg shadow-md"
                style={{ background: colors.accent, color: "#FFFFFF" }}
                title="This page is bookmarked"
                aria-label="This page is bookmarked"
              >
                <Bookmark size={18} fill="currentColor" />
              </div>
            )}
            {/* <canvas
              ref={canvasRef}
              className="block h-auto max-w-full"
              style={{ height: "auto" }}
            /> */}
            <canvas
  ref={canvasRef}
  className="block h-auto max-w-full"
  style={{
    height: "auto",
    visibility: isPdfPageRendered ? "visible" : "hidden",
  }}
/>

            <div
              ref={textLayerRef}
              className="textLayer absolute inset-0 overflow-hidden"
            />
            
          </div>
        </div>
      ) : (
        <div className="relative h-full min-h-[60vh] w-full max-w-5xl">
          <div
            ref={epubElementRef}
            className="h-full w-full overflow-hidden rounded-lg sm:rounded-xl shadow-sm"
            style={{ background: colors.reader }}
          />
          {bookmarks.some(
            (item) =>
              item.format === "EPUB" &&
              item.cfi === renditionRef.current?.currentLocation()?.start?.cfi
          ) && (
            <div
              className="pointer-events-none absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-bl-xl rounded-tr-lg shadow-md"
              style={{ background: colors.accent, color: "#FFFFFF" }}
              title="This reading position is bookmarked"
              aria-label="This reading position is bookmarked"
            >
              <Bookmark size={18} fill="currentColor" />
            </div>
          )}
        </div>
      )}
    </div>


          {/* Bottom reader controls */}
          <footer
  className={`fixed inset-x-0 z-[60] flex min-h-[68px] shrink-0 items-center border-t px-3 py-2 shadow-[0_-4px_16px_rgba(0,0,0,0.08)] sm:relative sm:inset-auto sm:min-h-[84px] sm:px-6 sm:py-3 sm:shadow-none ${"bottom-0"}`}
  style={{
    background: colors.panel,
    borderColor: colors.border,
    paddingBottom: "max(10px, env(safe-area-inset-bottom))",
  }}
>
  <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3">
    <button
      type="button"
      onClick={() =>
        book.format === "PDF"
          ? changePDFPage(page - 1)
          : changeEPUBPage("prev")
      }
      disabled={book.format === "PDF" && page <= 1}
      className="flex h-12 min-w-12 shrink-0 items-center justify-center gap-1 rounded-xl border-2 px-3 font-semibold shadow-sm transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
      style={{ borderColor: colors.accent, background: colors.accent, color: "#FFFFFF" }}
      aria-label="Previous page"
      title="Previous page"
    >
      <span className="text-2xl leading-none font-bold" aria-hidden="true">&lt;</span>
    </button>

    <div className="min-w-0 flex-1 text-center">
      <div className="text-sm font-semibold">
        {book.format === "PDF"
          ? `Page ${page} of ${totalPages || "—"}`
          : "EPUB Reader"}
      </div>

      <div className="mt-1 text-xs" style={{ color: colors.muted }}>
        {percentage}% completed
      </div>

      <div
        className="mx-auto mt-2 h-1 max-w-40 overflow-hidden rounded-full"
        style={{ background: colors.border }}
      >
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${Math.min(100, Math.max(0, percentage))}%`,
            background: colors.accent,
          }}
        />
      </div>
    </div>

    <button
      type="button"
      onClick={() =>
        book.format === "PDF"
          ? changePDFPage(page + 1)
          : changeEPUBPage("next")
      }
      disabled={
        book.format === "PDF" &&
        totalPages > 0 &&
        page >= totalPages
      }
      className="flex h-12 min-w-12 shrink-0 items-center justify-center gap-1 rounded-xl border-2 px-3 font-semibold shadow-sm transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40"
      style={{ borderColor: colors.accent, background: colors.accent, color: "#FFFFFF" }}
      aria-label="Next page"
      title="Next page"
    >
      <span className="text-2xl leading-none font-bold" aria-hidden="true">&gt;</span>
    </button>
  </div>
</footer>
        </section>

        {/* Side panel */}
        {activePanel && (
          <>
            <button
              type="button"
              aria-label="Close reader panel"
              onClick={() => setActivePanel(null)}
              className="fixed inset-0 z-40 cursor-default bg-black/30"
            />
         
           <aside
  className="
    fixed inset-y-0 right-0 z-50 flex h-full w-[min(88vw,360px)] flex-col
    overflow-hidden border-r shadow-2xl
    sm:left-auto sm:right-0 sm:w-[min(420px,42vw)] sm:border-r-0 sm:border-l
  "
  style={{
    background: colors.panel,
    color: colors.text,
    borderColor: colors.border,
    paddingBottom: "env(safe-area-inset-bottom)",
  }}
>
            <div
  className="flex min-h-14 shrink-0 items-center justify-between border-b px-4 sm:min-h-16 sm:px-5"
  style={{ borderColor: colors.border }}
>
  <h2 className="font-semibold capitalize">
    {activePanel === "toc"
      ? "Contents"
      : activePanel === "bookmarks"
        ? "Bookmarks"
        : activePanel === "notes"
          ? "Notes & Highlights"
          : activePanel === "audio"
            ? "Audio Reader"
            : "Reader Settings"}
  </h2>

  <button
    onClick={() => setActivePanel(null)}
    className="rounded-lg p-2 hover:bg-black/5"
    aria-label="Close panel"
  >
    <X size={20} />
  </button>
</div>

            {/* <div className="flex-1 space-y-3 overflow-y-auto p-4"> */}
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 sm:p-5">
              {activePanel === "settings" && (
                <section className="space-y-6">
                  {book.format === "PDF" && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold">Zoom</h3>
                        <span className="text-xs" style={{ color: colors.muted }}>{Math.round(zoom * 100)}%</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <button type="button" onClick={() => changeZoom(zoom - 0.1)} disabled={zoom <= 0.5} className="rounded-lg border p-2 disabled:opacity-40" style={{ borderColor: colors.border }} aria-label="Zoom out"><Minus size={16} /></button>
                        <input aria-label="PDF zoom" type="range" min="0.5" max="2" step="0.05" value={zoom} onChange={(event) => changeZoom(Number(event.target.value))} className="flex-1" />
                        <button type="button" onClick={() => changeZoom(zoom + 0.1)} disabled={zoom >= 2} className="rounded-lg border p-2 disabled:opacity-40" style={{ borderColor: colors.border }} aria-label="Zoom in"><Plus size={16} /></button>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <button type="button" onClick={() => void fitWidth()} className="rounded-lg border px-2 py-2 text-xs" style={{ borderColor: colors.border }}>Fit width</button>
                        <button type="button" onClick={() => void fitPage()} className="rounded-lg border px-2 py-2 text-xs" style={{ borderColor: colors.border }}>Fit page</button>
                        <button type="button" onClick={() => changeZoom(1)} className="rounded-lg border px-2 py-2 text-xs" style={{ borderColor: colors.border }}>100%</button>
                      </div>
                    </div>
                  )}

                  {book.format !== "PDF" && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-semibold">Typography</h3>
                      <div className="flex items-center justify-between">
                        <label htmlFor="reader-font-size" className="text-sm">Font size</label>
                        <span className="text-xs" style={{ color: colors.muted }}>{fontSize}px</span>
                      </div>
                      <input id="reader-font-size" type="range" min="12" max="30" value={fontSize} onChange={(event) => setFontSize(Number(event.target.value))} className="w-full" />
                      <label htmlFor="reader-font-family" className="block text-sm">Font family</label>
                      <select id="reader-font-family" value={fontFamily} onChange={(event) => setFontFamily(event.target.value)} className="w-full rounded-lg border bg-transparent p-2 text-sm" style={{ borderColor: colors.border, color: colors.text }}>
                        <option value="Georgia">Georgia</option><option value="Arial">Arial</option><option value="Verdana">Verdana</option><option value="Times New Roman">Times New Roman</option>
                      </select>
                      <label htmlFor="reader-line-height" className="block text-sm">Line spacing</label>
                      <select id="reader-line-height" value={lineHeight} onChange={(event) => setLineHeight(Number(event.target.value))} className="w-full rounded-lg border bg-transparent p-2 text-sm" style={{ borderColor: colors.border, color: colors.text }}>
                        <option value={1.3}>Compact</option><option value={1.5}>Normal</option><option value={1.7}>Relaxed</option><option value={2}>Wide</option>
                      </select>
                    </div>
                  )}

                  <div className="space-y-2 border-t pt-5" style={{ borderColor: colors.border }}>
                    <button type="button" onClick={() => void toggleFullscreen()} className="flex w-full items-center gap-3 rounded-lg p-2 text-sm hover:bg-black/5"><Maximize2 size={16} /> Full screen</button>
                    <button type="button" onClick={resetReaderSettings} className="flex w-full items-center gap-3 rounded-lg p-2 text-sm hover:bg-black/5"><RotateCcw size={16} /> Reset settings</button>
                  </div>
                </section>
              )}

              {activePanel === "audio" && (
                <section className="space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl p-3" style={{ background: colors.page }}>
                      <Headphones size={22} style={{ color: colors.accent }} />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold">Listen to this page</h3>
                      <p className="text-xs" style={{ color: colors.muted }}>Text-to-speech reader</p>
                    </div>
                  </div>

                  <div className="rounded-xl border p-3" style={{ borderColor: colors.border }}>
                    <p className="mb-2 text-xs font-medium" style={{ color: colors.muted }}>CURRENT PAGE</p>
                    <p className="text-sm">{book?.format === "PDF" ? `Page ${page}${totalPages ? ` of ${totalPages}` : ""}` : "Current EPUB section"}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {!speaking ? (
                      <button onClick={startSpeech} className="flex items-center justify-center gap-2 rounded-lg px-3 py-3 text-sm font-medium text-white" style={{ background: colors.accent }}>
                        <Play size={16} /> Play
                      </button>
                    ) : (
                      <button onClick={pauseSpeech} className="flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm" style={{ borderColor: colors.border }}>
                        {speechPaused ? <Play size={16} /> : <Pause size={16} />}
                        {speechPaused ? "Resume" : "Pause"}
                      </button>
                    )}
                    <button onClick={stopSpeech} className="flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm" style={{ borderColor: colors.border }}>
                      <X size={16} /> Stop
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label htmlFor="reader-speech-rate" className="text-sm font-medium">Reading speed</label>
                      <span className="text-xs" style={{ color: colors.muted }}>{speechRate}x</span>
                    </div>
                    <input id="reader-speech-rate" type="range" min="0.75" max="2" step="0.25" value={speechRate} onChange={(event) => setSpeechRate(Number(event.target.value))} className="w-full" />
                    <div className="flex justify-between text-xs" style={{ color: colors.muted }}><span>0.75x</span><span>2x</span></div>
                  </div>

                  <div className="rounded-xl p-3 text-xs leading-relaxed" style={{ background: colors.page, color: colors.muted }}>
                    {audioText.trim() ? `${audioText.trim().slice(0, 220)}${audioText.trim().length > 220 ? "…" : ""}` : "Text is not available on this page yet. Navigate to a readable PDF page or EPUB section and try again."}
                  </div>
                  {!audioText.trim() && <p className="text-xs" style={{ color: colors.muted }}>Audio uses your browser's built-in speech synthesis. Available voices depend on your device and browser.</p>}
                </section>
              )}

              {activePanel === "toc" && (
                <>
                  {toc.length === 0 ? (
                    <p className="text-sm" style={{ color: colors.muted }}>
                      No table of contents is available for this book.
                    </p>
                  ) : (
                    <TocList
                      items={toc}
                      onSelect={openTocItem}
                      color={colors.text}
                    />
                  )}
                </>
              )}

              {activePanel === "bookmarks" && (
                <>
                  {bookmarkLoading ? (
                    <Loader2 className="animate-spin" />
                  ) : bookmarks.length === 0 ? (
                    <p className="text-sm" style={{ color: colors.muted }}>
                      No bookmarks yet. Use the bookmark button to save your
                      reading position.
                    </p>
                  ) : (
                    bookmarks.map((item) => (
                      <div
                        key={item._id}
                        className="flex items-center gap-2 rounded-xl border p-3"
                        style={{ borderColor: colors.border }}
                      >
                        <button
                          onClick={() => openBookmark(item)}
                          className="min-w-0 flex-1 text-left"
                        >
                          <p className="truncate text-sm font-medium">
                            {item.label}
                          </p>
                          <p className="mt-1 text-xs" style={{ color: colors.muted }}>
                            {new Date(item.createdAt).toLocaleDateString()}
                          </p>
                        </button>

                        <button
                          onClick={() => deleteBookmark(item._id)}
                          className="p-2 text-red-500"
                          aria-label="Delete bookmark"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))
                  )}
                </>
              )}

              {activePanel === "notes" && (
                <>
                  {selectedText && (
                    <div
                      className="space-y-3 rounded-xl border p-3"
                      style={{ borderColor: colors.border }}
                    >
                      <p className="text-xs font-semibold">Selected passage</p>
                      <p
                        className="rounded-md p-2 text-sm leading-relaxed"
                        style={{
                          color: {
                            yellow: "#B45309",
                            green: "#15803D",
                            blue: "#1D4ED8",
                            pink: "#DB2777",
                          }[highlightColor],
                          background: {
                            yellow: "rgba(250, 204, 21, 0.14)",
                            green: "rgba(74, 222, 128, 0.12)",
                            blue: "rgba(96, 165, 250, 0.12)",
                            pink: "rgba(244, 114, 182, 0.12)",
                          }[highlightColor],
                        }}
                      >
                        {selectedText}
                      </p>

                      <div className="flex gap-2">
                        {(["yellow", "green", "blue", "pink"] as const).map(
                          (color) => (
                            <button
                              key={color}
                              onClick={() => setHighlightColor(color)}
                              className="h-7 w-7 rounded-full border-2"
                              style={{
                                background: color,
                                borderColor:
                                  highlightColor === color
                                    ? colors.text
                                    : "transparent",
                              }}
                              aria-label={`${color} highlight`}
                            />
                          )
                        )}
                      </div>

                      <textarea
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Write a note about this passage..."
                        rows={3}
                        className="w-full rounded-lg border bg-transparent p-3 text-sm outline-none"
                        style={{ borderColor: colors.border }}
                      />

                      <button
                        onClick={saveNote}
                        className="w-full rounded-lg px-4 py-2 text-sm font-medium text-white"
                        style={{ background: colors.accent }}
                      >
                        Save highlight and note
                      </button>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold">
                      Saved notes ({notes.length})
                    </h3>
                    {notesLoading && <Loader2 size={16} className="animate-spin" />}
                  </div>

                  {notes.map((item) => (
                    <div
                      key={item._id}
                      className="space-y-2 rounded-xl border p-3"
                      style={{ borderColor: colors.border }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs" style={{ color: colors.muted }}>
                          {item.format === "PDF"
                            ? `Page ${item.currentPage}`
                            : "EPUB passage"}
                        </span>
                        <button
                          onClick={() => deleteNote(item._id)}
                          className="text-red-500"
                          aria-label="Delete note"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <p
                        className="rounded-md p-2 text-sm"
style={{
  color: {
    yellow: "#92400E",
    green: "#166534",
    blue: "#1E40AF",
    pink: "#9D174D",
  }[item.color],
  background: {
    yellow: "rgba(250, 204, 21, 0.16)",
    green: "rgba(74, 222, 128, 0.14)",
    blue: "rgba(96, 165, 250, 0.14)",
    pink: "rgba(244, 114, 182, 0.14)",
  }[item.color],
  borderLeft: `3px solid ${{ yellow: "#D97706", green: "#16A34A", blue: "#2563EB", pink: "#DB2777" }[item.color]}`,
}}
                      >
                        {item.selectedText}
                      </p>

                      {item.note && (
                        <p className="text-sm">{item.note}</p>
                      )}
                    </div>
                  ))}
                </>
              )}
            </div>
            </aside>
          </>
        )}
      </div>
    </main>
  );
}

function TocList({
  items,
  onSelect,
  color,
  depth = 0,
}: {
  items: TocItem[];
  onSelect: (item: TocItem) => void;
  color: string;
  depth?: number;
}) {
  return (
    <div className="space-y-1">
      {items.map((item, index) => (
        <div key={`${item.href || item.page || item.label}-${index}`}>
          <button
            onClick={() => onSelect(item)}
            className="w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-black/5"
            style={{
              color,
              paddingLeft: `${12 + depth * 14}px`,
            }}
          >
            {item.label}
          </button>

          {item.items && item.items.length > 0 && (
            <TocList
              items={item.items}
              onSelect={onSelect}
              color={color}
              depth={depth + 1}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function ReaderPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] text-[#244B3A]">
          <Loader2 className="mr-3 animate-spin" />
          Opening your book...
        </main>
      }
    >
      <ReaderPageContent />
    </Suspense>
  );
}























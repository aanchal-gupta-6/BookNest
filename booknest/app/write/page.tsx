
// "use client";

// import { useEffect, useState } from "react";
// import type { ReactNode } from "react";
// import Link from "next/link";
// // import {
// //   BookOpen,
// //   FileText,
// //   Plus,
// //   PenLine,
// //   Clock3,
// //   ArrowRight,
// //   RefreshCw,
// // } from "lucide-react";

// import {
//   BookOpen,
//   FileText,
//   Plus,
//   PenLine,
//   Clock3,
//   ArrowRight,
//   RefreshCw,
//   Pencil,
// } from "lucide-react";

// type Book = {
//   id: string;
//   title: string;
//   description?: string;
//   status: string;
//   chaptersCount?: number;
//   updatedAt?: string | Date;
//   rejectionReason?: string;
// };

// function formatUpdatedDate(value?: string | Date) {
//   if (!value) return "Recently";

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) return "Recently";

//   const today = new Date();

//   if (date.toDateString() === today.toDateString()) {
//     return "Today";
//   }

//   const yesterday = new Date();
//   yesterday.setDate(today.getDate() - 1);

//   if (date.toDateString() === yesterday.toDateString()) {
//     return "Yesterday";
//   }

//   return date.toLocaleDateString(undefined, {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// }

// function getStatusLabel(status: string) {
//   switch (status) {
//     case "draft":
//       return "Draft";
//     case "pending_review":
//       return "In Review";
//     case "published":
//       return "Published";
//     case "rejected":
//       return "Rejected";
//     default:
//       return status;
//   }
// }

// function getStatusStyle(status: string) {
//   switch (status) {
//     case "published":
//       return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";
//     case "pending_review":
//       return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
//     case "rejected":
//       return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";
//     default:
//       return "bg-[var(--muted)] text-[var(--muted-foreground)]";
//   }
// }

// export default function WriteDashboardPage() {
//   const [books, setBooks] = useState<Book[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   async function fetchBooks() {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch("/api/write/books/mine", {
//         method: "GET",
//         cache: "no-store",
//       });

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(data.message || "Unable to load your books.");
//       }

//       setBooks(Array.isArray(data.books) ? data.books : []);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong while loading books."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }

//   useEffect(() => {
//     fetchBooks();
//   }, []);

//   const totalBooks = books.length;
//   const draftBooks = books.filter(
//     (book) => book.status === "draft"
//   ).length;
//   const reviewBooks = books.filter(
//     (book) => book.status === "pending_review"
//   ).length;

//   const recentBooks = books.slice(0, 4);

//   return (
//     <main className="min-h-screen bg-[var(--background)] px-4 py-8 text-[var(--foreground)] sm:px-6 lg:px-10">
//       <div className="mx-auto max-w-6xl space-y-8">
//         {/* Header */}
//         <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
//           <div>
//             <p className="text-sm font-semibold text-[#2f644f] dark:text-[#8bbca7]">
//               BOOKNEST WRITER
//             </p>

//             <h1 className="mt-2 text-3xl font-semibold tracking-tight">
//               Your writing space
//             </h1>

//             <p className="mt-2 text-sm text-[var(--muted-foreground)]">
//               Create, manage and publish your books.
//             </p>
//           </div>

//           <div className="flex flex-wrap items-center gap-3">
//             <Link
//               href="/write/my-books"
//               className="inline-flex h-11 items-center justify-center rounded-xl border border-[var(--border)] px-4 text-sm font-medium transition hover:bg-[var(--muted)]"
//             >
//               My Writing
//             </Link>

//             <Link
//               href="/write/create"
//               className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#2f644f] px-5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//             >
//               <Plus size={18} />
//               Create New Book
//             </Link>
//           </div>
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
//           {loading ? (
//             <>
//               <StatSkeleton />
//               <StatSkeleton />
//               <StatSkeleton />
//             </>
//           ) : (
//             <>
//               <StatCard
//                 icon={<BookOpen size={20} />}
//                 label="Total Books"
//                 value={totalBooks}
//               />

//               <StatCard
//                 icon={<FileText size={20} />}
//                 label="Drafts"
//                 value={draftBooks}
//               />

//               <StatCard
//                 icon={<Clock3 size={20} />}
//                 label="In Review"
//                 value={reviewBooks}
//               />
//             </>
//           )}
//         </div>

//         {/* My Books */}
//         <section>
//           <div className="mb-5 flex items-center justify-between gap-4">
//             <div>
//               <h2 className="text-xl font-semibold">My Books</h2>
//               <p className="mt-1 text-sm text-[var(--muted-foreground)]">
//                 Continue where you left off.
//               </p>
//             </div>

//             <Link
//               href="/write/my-books"
//               className="inline-flex items-center gap-1 text-sm font-semibold text-[#2f644f] dark:text-[#8bbca7]"
//             >
//               View all
//               <ArrowRight size={16} />
//             </Link>
//           </div>

//           {/* Loading skeleton */}
//           {loading && (
//             <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//               {[1, 2, 3, 4].map((item) => (
//                 <BookSkeleton key={item} />
//               ))}
//             </div>
//           )}

//           {/* Error */}
//           {!loading && error && (
//             <div className="rounded-2xl border border-red-200 bg-red-50 p-6 dark:border-red-900/50 dark:bg-red-950/20">
//               <p className="font-medium text-red-700 dark:text-red-300">
//                 Could not load your books
//               </p>

//               <p className="mt-2 text-sm text-red-600 dark:text-red-400">
//                 {error}
//               </p>

//               <button
//                 onClick={fetchBooks}
//                 className="mt-4 inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-700 dark:border-red-900 dark:text-red-300"
//               >
//                 <RefreshCw size={15} />
//                 Try again
//               </button>
//             </div>
//           )}

//           {/* Empty state */}
//           {!loading && !error && books.length === 0 && (
//             <div className="rounded-2xl border border-dashed border-[var(--border)] p-8 text-center sm:p-12">
//               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2f644f]/10 text-[#2f644f] dark:text-[#8bbca7]">
//                 <PenLine size={26} />
//               </div>

//               <h3 className="mt-4 text-lg font-semibold">
//                 Your writing journey starts here
//               </h3>

//               <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted-foreground)]">
//                 You haven&apos;t created any books yet. Start writing your
//                 first book and bring your ideas to life.
//               </p>

//               <Link
//                 href="/write/create"
//                 className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//               >
//                 <Plus size={16} />
//                 Create Your First Book
//               </Link>
//             </div>
//           )}

//           {/* Book list */}
//           {!loading && !error && books.length > 0 && (
//             <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
//               {recentBooks.map((book) => (
//                 <article
//                   key={book.id}
//                   className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition hover:border-[#2f644f]/40"
//                 >
//                   <div className="flex items-start justify-between">
//                     <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#2f644f]/10 text-[#2f644f] dark:text-[#8bbca7]">
//                       <BookOpen size={22} />
//                     </div>

//                     <span
//                       className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
//                         book.status
//                       )}`}
//                     >
//                       {getStatusLabel(book.status)}
//                     </span>
//                   </div>

//                   <h3 className="mt-4 line-clamp-1 text-lg font-semibold">
//                     {book.title}
//                   </h3>

//                   <p className="mt-1 line-clamp-2 min-h-10 text-sm text-[var(--muted-foreground)]">
//                     {book.description || "No description added yet."}
//                   </p>

//                   <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[var(--muted-foreground)]">
//                     <span>
//                       {book.chaptersCount ?? 0} chapters
//                     </span>

//                     <span>
//                       Edited {formatUpdatedDate(book.updatedAt)}
//                     </span>
//                   </div>

//                   {book.status === "rejected" && book.rejectionReason && (
//                     <p className="mt-3 rounded-lg bg-red-50 p-3 text-xs text-red-700 dark:bg-red-950/20 dark:text-red-300">
//                       Review feedback: {book.rejectionReason}
//                     </p>
//                   )}

//                   {/* <div className="mt-5 border-t border-[var(--border)] pt-4">
//                     <Link
//                       href={`/write/${book.id}/edit`}
//                       className="inline-flex items-center gap-2 text-sm font-semibold text-[#2f644f] transition hover:gap-3 dark:text-[#8bbca7]"
//                     >
//                       <PenLine size={16} />
//                       Continue Writing
//                       <ArrowRight size={16} />
//                     </Link>
//                   </div> */}

//                   <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">

//   {/* Edit Book Information */}
//   <Link
//     href={`/write/${book.id}/edit-details`}
//     className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--muted)]"
//   >
//     <Pencil size={16} />
//     Edit Book
//   </Link>

//   {/* Continue Writing */}
//   <Link
//     href={`/write/${book.id}/edit`}
//     className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//   >
//     <PenLine size={16} />
//     Continue Writing
//     <ArrowRight size={16} />
//   </Link>

// </div>
//                 </article>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* Create prompt */}
//         {!loading && books.length > 0 && (
//           <section className="rounded-2xl border border-dashed border-[var(--border)] p-8 text-center sm:p-12">
//             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2f644f]/10 text-[#2f644f] dark:text-[#8bbca7]">
//               <PenLine size={26} />
//             </div>

//             <h2 className="mt-4 text-lg font-semibold">
//               Have another story to tell?
//             </h2>

//             <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted-foreground)]">
//               Start a new book and keep building your library.
//             </p>

//             <Link
//               href="/write/create"
//               className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium transition hover:bg-[var(--muted)]"
//             >
//               <Plus size={16} />
//               Start a New Book
//             </Link>
//           </section>
//         )}
//       </div>
//     </main>
//   );
// }

// function StatCard({
//   icon,
//   label,
//   value,
// }: {
//   icon: ReactNode;
//   label: string;
//   value: number;
// }) {
//   return (
//     <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
//       <div className="flex items-center justify-between">
//         <span className="text-sm text-[var(--muted-foreground)]">
//           {label}
//         </span>

//         <span className="text-[#2f644f] dark:text-[#8bbca7]">
//           {icon}
//         </span>
//       </div>

//       <p className="mt-3 text-3xl font-semibold">{value}</p>
//     </div>
//   );
// }

// function StatSkeleton() {
//   return (
//     <div className="animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
//       <div className="flex items-center justify-between">
//         <div className="h-4 w-24 rounded bg-[var(--muted)]" />
//         <div className="h-5 w-5 rounded bg-[var(--muted)]" />
//       </div>

//       <div className="mt-4 h-8 w-12 rounded bg-[var(--muted)]" />
//     </div>
//   );
// }

// function BookSkeleton() {
//   return (
//     <div className="animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
//       <div className="flex items-start justify-between">
//         <div className="h-12 w-12 rounded-xl bg-[var(--muted)]" />
//         <div className="h-6 w-20 rounded-full bg-[var(--muted)]" />
//       </div>

//       <div className="mt-4 h-5 w-3/4 rounded bg-[var(--muted)]" />
//       <div className="mt-3 h-4 w-full rounded bg-[var(--muted)]" />
//       <div className="mt-2 h-4 w-2/3 rounded bg-[var(--muted)]" />

//       <div className="mt-5 flex gap-3">
//         <div className="h-3 w-20 rounded bg-[var(--muted)]" />
//         <div className="h-3 w-24 rounded bg-[var(--muted)]" />
//       </div>

//       <div className="mt-5 border-t border-[var(--border)] pt-4">
//         <div className="h-4 w-36 rounded bg-[var(--muted)]" />
//       </div>
//     </div>
//   );
// }



//correct code hereany change than problem 


// "use client";

// import { useCallback, useEffect, useState } from "react";
// import type { ReactNode } from "react";
// import Link from "next/link";

// import {
//   BookOpen,
//   FileText,
//   Plus,
//   PenLine,
//   Clock3,
//   ArrowRight,
//   RefreshCw,
//   Pencil,
//   BookCheck,
//   CalendarDays,
//   LayoutDashboard,
// } from "lucide-react";

// type Book = {
//   id: string;
//   title: string;
//   description?: string;
//   coverUrl?: string;
//   category?: string;
//   status: string;
//   chaptersCount?: number;
//   updatedAt?: string | Date;
//   rejectionReason?: string;
// };


//  function formatUpdatedDate(value?: string | Date) {
//   if (!value) return "Recently";

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) return "Recently";

//   const today = new Date();

//   if (date.toDateString() === today.toDateString()) {
//     return "Today";
//   }

//   const yesterday = new Date();
//   yesterday.setDate(today.getDate() - 1);

//   if (date.toDateString() === yesterday.toDateString()) {
//     return "Yesterday";
//   }

//   return date.toLocaleDateString(undefined, {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// }

// function getStatusLabel(status: string) {
//   switch (status) {
//     case "draft":
//       return "Draft";

//     case "pending_review":
//       return "In Review";

//     case "published":
//       return "Published";

//     case "rejected":
//       return "Rejected";

//     default:
//       return status;
//   }
// }

// function getStatusStyle(status: string) {
//   switch (status) {
//     case "published":
//       return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";

//     case "pending_review":
//       return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";

//     case "rejected":
//       return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";

//     default:
//       return "bg-[var(--muted)] text-[var(--muted-foreground)]";
//   }
// }



// export default function WriteDashboardPage() {
//   const [books, setBooks] = useState<Book[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchBooks = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch("/api/write/books/mine", {
//         method: "GET",
//         cache: "no-store",
//       });

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(data.message || "Unable to load books.");
//       }

//       setBooks(Array.isArray(data.books) ? data.books : []);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchBooks();
//   }, [fetchBooks]);

//   const totalBooks = books.length;

//   const draftBooks = books.filter(
//     (book) => book.status === "draft"
//   ).length;

//   const reviewBooks = books.filter(
//     (book) => book.status === "pending_review"
//   ).length;

//   const publishedBooks = books.filter(
//     (book) => book.status === "published"
//   ).length;

//   const recentBooks = [...books]
//     .sort(
//       (a, b) =>
//         new Date(b.updatedAt || 0).getTime() -
//         new Date(a.updatedAt || 0).getTime()
//     )
//     .slice(0, 4);

   
//   return (
//     <main className="min-h-screen bg-[var(--background)] px-4 py-8 text-[var(--foreground)] sm:px-6 lg:px-10">

//       <div className="mx-auto max-w-7xl space-y-8">

//         {/* HEADER */}

//         <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

//           <div>
//             <div className="flex items-center gap-2 text-sm font-semibold text-[#2f644f] dark:text-[#8bbca7]">
//               <LayoutDashboard size={17} />
//               BOOKNEST WRITER
//             </div>

//             <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
//               Your Writing Space
//             </h1>

//             <p className="mt-2 text-sm text-[var(--muted-foreground)]">
//               Manage your books, edit details and continue writing.
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-3">

//             <button
//               type="button"
//               onClick={fetchBooks}
//               disabled={loading}
//               className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] px-4 text-sm font-medium transition hover:bg-[var(--muted)] disabled:opacity-50"
//             >
//               <RefreshCw
//                 size={16}
//                 className={loading ? "animate-spin" : ""}
//               />
//               Refresh
//             </button>

//             <Link
//               href="/write/create"
//               className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2f644f] px-5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//             >
//               <Plus size={18} />
//               Create New Book
//             </Link>

//           </div>
//         </header>

//         {/* STATISTICS */}

//         <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

//           {loading ? (
//             <>
//               <StatSkeleton />
//               <StatSkeleton />
//               <StatSkeleton />
//               <StatSkeleton />
//             </>
//           ) : (
//             <>
//               <StatCard
//                 icon={<BookOpen size={21} />}
//                 label="Total Books"
//                 value={totalBooks}
//               />

//               <StatCard
//                 icon={<FileText size={21} />}
//                 label="Draft Books"
//                 value={draftBooks}
//               />

//               <StatCard
//                 icon={<Clock3 size={21} />}
//                 label="In Review"
//                 value={reviewBooks}
//               />

//               <StatCard
//                 icon={<BookCheck size={21} />}
//                 label="Published"
//                 value={publishedBooks}
//               />
//             </>
//           )}

//         </section>

//         {/* BOOK SECTION */}

//         <section>

//           <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

//             <div>
//               <h2 className="text-2xl font-bold">
//                 My Books
//               </h2>

//               <p className="mt-1 text-sm text-[var(--muted-foreground)]">
//                 Manage your book information and writing progress.
//               </p>
//             </div>

//             <Link
//               href="/write/my-books"
//               className="inline-flex items-center gap-2 text-sm font-semibold text-[#2f644f] dark:text-[#8bbca7]"
//             >
//               View All Books
//               <ArrowRight size={16} />
//             </Link>

//           </div>

//           {/* LOADING */}

//           {loading && (
//             <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//               {[1, 2, 3, 4].map((item) => (
//                 <BookSkeleton key={item} />
//               ))}
//             </div>
//           )}

//           {/* ERROR */}

//           {!loading && error && (
//             <div className="rounded-2xl border border-red-200 bg-red-50 p-6 dark:border-red-900/50 dark:bg-red-950/20">

//               <h3 className="font-semibold text-red-700 dark:text-red-300">
//                 Unable to load books
//               </h3>

//               <p className="mt-2 text-sm text-red-600 dark:text-red-400">
//                 {error}
//               </p>

//               <button
//                 type="button"
//                 onClick={fetchBooks}
//                 className="mt-4 inline-flex items-center gap-2 rounded-xl border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 dark:border-red-900 dark:text-red-300"
//               >
//                 <RefreshCw size={15} />
//                 Try Again
//               </button>

//             </div>
//           )}

//           {/* EMPTY */}

//           {!loading && !error && books.length === 0 && (
//             <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-14 text-center">

//               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2f644f]/10 text-[#2f644f] dark:text-[#8bbca7]">
//                 <BookOpen size={30} />
//               </div>

//               <h3 className="mt-5 text-xl font-bold">
//                 Start Your Writing Journey
//               </h3>

//               <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted-foreground)]">
//                 You haven't created any books yet. Create your first book and start writing your story.
//               </p>

//               <Link
//                 href="/write/create"
//                 className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#254f3e]"
//               >
//                 <Plus size={17} />
//                 Create Your First Book
//               </Link>

//             </div>
//           )}

//           {/* BOOK CARDS */}

//           {!loading && !error && books.length > 0 && (
//             <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

//               {recentBooks.map((book) => (
//                 <article
//                   key={book.id}
//                   className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] transition hover:border-[#2f644f]/50 hover:shadow-lg"
//                 >

//                   <div className="p-5 sm:p-6">

//                     {/* CARD HEADER */}

//                     <div className="flex items-start justify-between gap-3">

//                       <div className="flex min-w-0 items-center gap-3">

//                         {book.coverUrl ? (
//                           <img
//                             src={book.coverUrl}
//                             alt={`${book.title} cover`}
//                             className="h-16 w-12 shrink-0 rounded-lg border border-[var(--border)] object-cover"
//                           />
//                         ) : (
//                           <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#2f644f]/10 text-[#2f644f] dark:text-[#8bbca7]">
//                             <BookOpen size={25} />
//                           </div>
//                         )}

//                         <div className="min-w-0">
//                           <h3 className="truncate text-lg font-bold">
//                             {book.title}
//                           </h3>

//                           <p className="mt-1 text-xs text-[var(--muted-foreground)]">
//                             {book.category || "Book"}
//                           </p>
//                         </div>

//                       </div>

//                       <span
//                         className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(book.status)}`}
//                       >
//                         {getStatusLabel(book.status)}
//                       </span>

//                     </div>

//                     {/* DESCRIPTION */}

//                     <p className="mt-5 line-clamp-2 min-h-10 text-sm leading-6 text-[var(--muted-foreground)]">
//                       {book.description || "No description added yet."}
//                     </p>

//                     {/* BOOK INFORMATION */}

//                     <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-[var(--border)] pt-4">

//                       <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
//                         <FileText size={15} />
//                         {book.chaptersCount ?? 0} Chapters
//                       </div>

//                       <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
//                         <CalendarDays size={15} />
//                         {formatUpdatedDate(book.updatedAt)}
//                       </div>

//                     </div>

//                     {/* REJECTION MESSAGE */}

//                     {book.status === "rejected" &&
//                       book.rejectionReason && (
//                         <div className="mt-4 rounded-xl bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-300">
//                           <strong>Review feedback:</strong>
//                           <p className="mt-1">
//                             {book.rejectionReason}
//                           </p>
//                         </div>
//                       )}

//                     {/* ACTION BUTTONS */}
// {/* <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">

//   <Link
//     href={`/write/create?id=${book.id}`}
//     className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--muted)]"
//   >
//     <Pencil size={16} />
//     Edit Book Details
//   </Link>

//   <Link
//     href={`/write/${book.id}/edit`}
//     className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//   >
//     <PenLine size={16} />
//     Continue Writing
//     <ArrowRight size={16} />
//   </Link>

// </div> */}

// {/* ACTION BUTTONS */}

// <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">

//   {/* Edit Book Details */}
//   {(book.status === "draft" ||
//     book.status === "writing" ||
//     book.status === "rejected") && (
//     <Link
//       href={`/write/create?id=${book.id}`}
//       className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--muted)]"
//     >
//       <Pencil size={16} />
//       Edit Book Details
//     </Link>
//   )}

//   {/* Draft */}
//   {(!book.status || book.status === "draft") && (
//     <Link
//       href={`/write/${book.id}/edit`}
//       className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//     >
//       <PenLine size={16} />
//       Start Writing
//       <ArrowRight size={16} />
//     </Link>
//   )}

//   {/* Writing */}
//   {book.status === "writing" && (
//     <Link
//       href={`/write/${book.id}/edit`}
//       className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//     >
//       <PenLine size={16} />
//       Continue Writing
//       <ArrowRight size={16} />
//     </Link>
//   )}

//   {/* Submitted */}
//   {book.status === "submitted" && (
//     <span className="rounded-xl bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-600">
//       Waiting for admin review
//     </span>
//   )}

//   {/* Approved */}
//   {book.status === "approved" && (
//     <span className="rounded-xl bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-600">
//       Approved — awaiting publication
//     </span>
//   )}

//   {/* Rejected */}
//   {book.status === "rejected" && (
//     <Link
//       href={`/write/${book.id}/edit`}
//       className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//     >
//       <PenLine size={16} />
//       Edit &amp; Resubmit
//       <ArrowRight size={16} />
//     </Link>
//   )}

//   {/* Published */}
//   {book.status === "published" && (
//     <Link
//       href={`/books/${book.id}`}
//       className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//     >
//       <BookOpen size={16} />
//       View Published Book
//       <ArrowRight size={16} />
//     </Link>
//   )}

// </div>



//                   </div>

//                 </article>
//               ))}

//             </div>
//           )}

//         </section>

//         {/* CREATE ANOTHER BOOK */}

//         {!loading && !error && books.length > 0 && (
//           <section className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] p-8 text-center sm:p-10">

//             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2f644f]/10 text-[#2f644f] dark:text-[#8bbca7]">
//               <PenLine size={26} />
//             </div>

//             <h2 className="mt-4 text-xl font-bold">
//               Have Another Story to Tell?
//             </h2>

//             <p className="mt-2 text-sm text-[var(--muted-foreground)]">
//               Start a new book and continue building your library.
//             </p>

//             <Link
//               href="/write/create"
//               className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold transition hover:bg-[var(--muted)]"
//             >
//               <Plus size={17} />
//               Create Another Book
//             </Link>

//           </section>
//         )}

//       </div>
//     </main>
//   );
// }

// function StatCard({
//   icon,
//   label,
//   value,
// }: {
//   icon: ReactNode;
//   label: string;
//   value: number;
// }) {
//   return (
//     <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition hover:shadow-md">

//       <div className="flex items-center justify-between">

//         <span className="text-sm font-medium text-[var(--muted-foreground)]">
//           {label}
//         </span>

//         <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2f644f]/10 text-[#2f644f] dark:text-[#8bbca7]">
//           {icon}
//         </span>

//       </div>

//       <p className="mt-4 text-3xl font-bold">
//         {value}
//       </p>

//     </div>
//   );
// }

// function StatSkeleton() {
//   return (
//     <div className="animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
//       <div className="flex items-center justify-between">
//         <div className="h-4 w-24 rounded bg-[var(--muted)]" />
//         <div className="h-10 w-10 rounded-xl bg-[var(--muted)]" />
//       </div>

//       <div className="mt-4 h-8 w-12 rounded bg-[var(--muted)]" />
//     </div>
//   );
// }

// function BookSkeleton() {
//   return (
//     <div className="animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">

//       <div className="flex justify-between">
//         <div className="h-14 w-14 rounded-xl bg-[var(--muted)]" />
//         <div className="h-6 w-20 rounded-full bg-[var(--muted)]" />
//       </div>

//       <div className="mt-5 h-5 w-3/4 rounded bg-[var(--muted)]" />

//       <div className="mt-3 h-4 w-full rounded bg-[var(--muted)]" />

//       <div className="mt-2 h-4 w-2/3 rounded bg-[var(--muted)]" />

//       <div className="mt-5 flex gap-3">
//         <div className="h-4 w-24 rounded bg-[var(--muted)]" />
//         <div className="h-4 w-24 rounded bg-[var(--muted)]" />
//       </div>

//       <div className="mt-6 grid grid-cols-2 gap-3">
//         <div className="h-11 rounded-xl bg-[var(--muted)]" />
//         <div className="h-11 rounded-xl bg-[var(--muted)]" />
//       </div>

//     </div>
//   );
// }




// here chnage anything , changes code 


// "use client";

// import { useCallback, useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import type { ReactNode } from "react";
// import Link from "next/link";

// import {
//   BookOpen,
//   FileText,
//   Plus,
//   PenLine,
//   Clock3,
//   ArrowRight,
//   RefreshCw,
//   Pencil,
//   BookCheck,
//   CalendarDays,
//   LayoutDashboard,
//     Eye,
//   FileDown,
  
// } from "lucide-react";

// type Book = {
//   id: string;
//   title: string;
//   description?: string;
//   coverUrl?: string;
//   category?: string;
//   status: string;
//   chaptersCount?: number;
//   updatedAt?: string | Date;
//   rejectionReason?: string;
// };

// type Chapter = {
//   id: string;
//   title: string;
//   content: string;
//   order: number;
//   updatedAt?: string;
// };


//  function formatUpdatedDate(value?: string | Date) {
//   if (!value) return "Recently";

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) return "Recently";

//   const today = new Date();

//   if (date.toDateString() === today.toDateString()) {
//     return "Today";
//   }

//   const yesterday = new Date();
//   yesterday.setDate(today.getDate() - 1);

//   if (date.toDateString() === yesterday.toDateString()) {
//     return "Yesterday";
//   }

//   return date.toLocaleDateString(undefined, {
//     day: "numeric",
//     month: "short",
//     year: "numeric",
//   });
// }

// function getStatusLabel(status: string) {
//   switch (status) {
//     case "draft":
//       return "Draft";

//     case "pending_review":
//       return "In Review";

//     case "published":
//       return "Published";

//     case "rejected":
//       return "Rejected";

//     default:
//       return status;
//   }
// }

// function getStatusStyle(status: string) {
//   switch (status) {
//     case "published":
//       return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";

//     case "pending_review":
//       return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";

//     case "rejected":
//       return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";

//     default:
//       return "bg-[var(--muted)] text-[var(--muted-foreground)]";
//   }
// }



// export default function WriteDashboardPage() {
  
//       const params = useParams();
//     const router = useRouter();
//     const bookId = String(params.id);
//   const [books, setBooks] = useState<Book[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const fetchBooks = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await fetch("/api/write/books/mine", {
//         method: "GET",
//         cache: "no-store",
//       });

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(data.message || "Unable to load books.");
//       }

//       setBooks(Array.isArray(data.books) ? data.books : []);
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchBooks();
//   }, [fetchBooks]);

//   const totalBooks = books.length;

//   const draftBooks = books.filter(
//     (book) => book.status === "draft"
//   ).length;

//   const reviewBooks = books.filter(
//     (book) => book.status === "pending_review"
//   ).length;

//   const publishedBooks = books.filter(
//     (book) => book.status === "published"
//   ).length;

//   const recentBooks = [...books]
//     .sort(
//       (a, b) =>
//         new Date(b.updatedAt || 0).getTime() -
//         new Date(a.updatedAt || 0).getTime()
//     )
//     .slice(0, 4);





    

//   const [chapters, setChapters] = useState<Chapter[]>([]);
//  const [book, setBook] = useState<Book | null>(null);
//  async function submitForReview() {
//   if (!book || saving) return;

//   if (chapters.length === 0) {
//     setError("Add at least one chapter before submitting.");
//     return;
//   }

//   const hasEmptyChapter = chapters.some(
//     (chapter) => !chapter.content?.trim()
//   );

//   if (hasEmptyChapter) {
//     setError("Please add content to all chapters before submitting.");
//     return;
//   }

//   try {
//     setError("");

//     // Save latest chapter changes first
//     // await saveBook();

// const response = await fetch(`/api/write/books/${bookId}`, {
//   method: "PATCH",
//   headers: {
//     "Content-Type": "application/json",
//   },
//   credentials: "same-origin",
//   body: JSON.stringify({
//     title: book.title.trim(),
//     description: book.description || "",
//     status: "submitted",
//   }),
// });

// if (!book.title?.trim()) {
//   setError("Please add a book title before submitting.");
//   return;
// }
//     const data = await response.json();

//     if (!response.ok || !data.success) {
//       throw new Error(
//         data.message || "Unable to submit book for review."
//       );
//     }

//     setBook((prev) =>
//       prev ? { ...prev, status: "submitted" } : prev
//     );

//     router.push("/write");
//   } catch (err) {
//     setError(
//       err instanceof Error
//         ? err.message
//         : "Submission failed."
//     );
//   }
// }






//   const [saving, setSaving] = useState(false);
// const [isLoaded, setIsLoaded] = useState(false);
//     const [isSubmitting, setIsSubmitting] = useState(false);
//     const [submitMessage, setSubmitMessage] = useState("");
    
//     const handleSubmitForReview = async () => {
//       if (!bookId) return;
    
//       const confirmed = window.confirm(
//         "Submit this book for admin review? You won't be able to edit it while it's under review."
//       );
    
//       if (!confirmed) return;
    
//       try {
//         setIsSubmitting(true);
//         setSubmitMessage("");
    
//         const response = await fetch(
//           `/api/write/books/${bookId}/submit`,
//           {
//             method: "POST",
//           }
//         );
    
//         const data = await response.json();
    
//         if (!response.ok) {
//           throw new Error(data.message || "Failed to submit book");
//         }
    
//         setSubmitMessage("Book submitted successfully for review.");
//       } catch (error) {
//         setSubmitMessage(
//           error instanceof Error
//             ? error.message
//             : "Something went wrong"
//         );
//       } finally {
//         setIsSubmitting(false);
//       }
//     };



   
//   return (
//     <main className="min-h-screen bg-[var(--background)] px-4 py-8 text-[var(--foreground)] sm:px-6 lg:px-10">

//       <div className="mx-auto max-w-7xl space-y-8">

//         {/* HEADER */}

//         <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

//           <div>
//             <div className="flex items-center gap-2 text-sm font-semibold text-[#2f644f] dark:text-[#8bbca7]">
//               <LayoutDashboard size={17} />
//               BOOKNEST WRITER
//             </div>

//             <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
//               Your Writing Space
//             </h1>

//             <p className="mt-2 text-sm text-[var(--muted-foreground)]">
//               Manage your books, edit details and continue writing.
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-3">

//             <button
//               type="button"
//               onClick={fetchBooks}
//               disabled={loading}
//               className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] px-4 text-sm font-medium transition hover:bg-[var(--muted)] disabled:opacity-50"
//             >
//               <RefreshCw
//                 size={16}
//                 className={loading ? "animate-spin" : ""}
//               />
//               Refresh
//             </button>

//             <Link
//               href="/write/create"
//               className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2f644f] px-5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//             >
//               <Plus size={18} />
//               Create New Book
//             </Link>

//           </div>
//         </header>

//         {/* STATISTICS */}

//         <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

//           {loading ? (
//             <>
//               <StatSkeleton />
//               <StatSkeleton />
//               <StatSkeleton />
//               <StatSkeleton />
//             </>
//           ) : (
//             <>
//               <StatCard
//                 icon={<BookOpen size={21} />}
//                 label="Total Books"
//                 value={totalBooks}
//               />

//               <StatCard
//                 icon={<FileText size={21} />}
//                 label="Draft Books"
//                 value={draftBooks}
//               />

//               <StatCard
//                 icon={<Clock3 size={21} />}
//                 label="In Review"
//                 value={reviewBooks}
//               />

//               <StatCard
//                 icon={<BookCheck size={21} />}
//                 label="Published"
//                 value={publishedBooks}
//               />
//             </>
//           )}

//         </section>

//         {/* BOOK SECTION */}

//         <section>

//           <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

//             <div>
//               <h2 className="text-2xl font-bold">
//                 My Books
//               </h2>

//               <p className="mt-1 text-sm text-[var(--muted-foreground)]">
//                 Manage your book information and writing progress.
//               </p>
//             </div>

//             <Link
//               href="/write/my-books"
//               className="inline-flex items-center gap-2 text-sm font-semibold text-[#2f644f] dark:text-[#8bbca7]"
//             >
//               View All Books
//               <ArrowRight size={16} />
//             </Link>

//           </div>

//           {/* LOADING */}

//           {loading && (
//             <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
//               {[1, 2, 3, 4].map((item) => (
//                 <BookSkeleton key={item} />
//               ))}
//             </div>
//           )}

//           {/* ERROR */}

//           {!loading && error && (
//             <div className="rounded-2xl border border-red-200 bg-red-50 p-6 dark:border-red-900/50 dark:bg-red-950/20">

//               <h3 className="font-semibold text-red-700 dark:text-red-300">
//                 Unable to load books
//               </h3>

//               <p className="mt-2 text-sm text-red-600 dark:text-red-400">
//                 {error}
//               </p>

//               <button
//                 type="button"
//                 onClick={fetchBooks}
//                 className="mt-4 inline-flex items-center gap-2 rounded-xl border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 dark:border-red-900 dark:text-red-300"
//               >
//                 <RefreshCw size={15} />
//                 Try Again
//               </button>

//             </div>
//           )}

//           {/* EMPTY */}

//           {!loading && !error && books.length === 0 && (
//             <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] px-6 py-14 text-center">

//               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2f644f]/10 text-[#2f644f] dark:text-[#8bbca7]">
//                 <BookOpen size={30} />
//               </div>

//               <h3 className="mt-5 text-xl font-bold">
//                 Start Your Writing Journey
//               </h3>

//               <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted-foreground)]">
//                 You haven't created any books yet. Create your first book and start writing your story.
//               </p>

//               <Link
//                 href="/write/create"
//                 className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-6 py-3 text-sm font-semibold text-white hover:bg-[#254f3e]"
//               >
//                 <Plus size={17} />
//                 Create Your First Book
//               </Link>

//             </div>
//           )}

//           {/* BOOK CARDS */}

//           {!loading && !error && books.length > 0 && (
//             <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

//               {recentBooks.map((book) => (
//                 <article
//                   key={book.id}
//                   className="group overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] transition hover:border-[#2f644f]/50 hover:shadow-lg"
//                 >

//                   <div className="p-5 sm:p-6">

//                     {/* CARD HEADER */}

//                     <div className="flex items-start justify-between gap-3">

//                       <div className="flex min-w-0 items-center gap-3">

//                         {book.coverUrl ? (
//                           <img
//                             src={book.coverUrl}
//                             alt={`${book.title} cover`}
//                             className="h-16 w-12 shrink-0 rounded-lg border border-[var(--border)] object-cover"
//                           />
//                         ) : (
//                           <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#2f644f]/10 text-[#2f644f] dark:text-[#8bbca7]">
//                             <BookOpen size={25} />
//                           </div>
//                         )}

//                         <div className="min-w-0">
//                           <h3 className="truncate text-lg font-bold">
//                             {book.title}
//                           </h3>

//                           <p className="mt-1 text-xs text-[var(--muted-foreground)]">
//                             {book.category || "Book"}
//                           </p>
//                         </div>

//                       </div>

//                       <span
//                         className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(book.status)}`}
//                       >
//                         {getStatusLabel(book.status)}
//                       </span>

//                     </div>

//                     {/* DESCRIPTION */}

//                     <p className="mt-5 line-clamp-2 min-h-10 text-sm leading-6 text-[var(--muted-foreground)]">
//                       {book.description || "No description added yet."}
//                     </p>

//                     {/* BOOK INFORMATION */}

//                     <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 border-t border-[var(--border)] pt-4">

//                       <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
//                         <FileText size={15} />
//                         {book.chaptersCount ?? 0} Chapters
//                       </div>

//                       <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
//                         <CalendarDays size={15} />
//                         {formatUpdatedDate(book.updatedAt)}
//                       </div>

//                     </div>

//                     {/* REJECTION MESSAGE */}

//                     {book.status === "rejected" &&
//                       book.rejectionReason && (
//                         <div className="mt-4 rounded-xl bg-red-500/10 p-3 text-xs text-red-600 dark:text-red-300">
//                           <strong>Review feedback:</strong>
//                           <p className="mt-1">
//                             {book.rejectionReason}
//                           </p>
//                         </div>
//                       )}

//                     {/* ACTION BUTTONS */}
// {/* <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">

//   <Link
//     href={`/write/create?id=${book.id}`}
//     className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--muted)]"
//   >
//     <Pencil size={16} />
//     Edit Book Details
//   </Link>

//   <Link
//     href={`/write/${book.id}/edit`}
//     className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//   >
//     <PenLine size={16} />
//     Continue Writing
//     <ArrowRight size={16} />
//   </Link>

// </div> */}

// {/* ACTION BUTTONS */}

// <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-4">

//   {/* Edit Book Details */}
//   {(book.status === "draft" ||
//     book.status === "writing" ||
//     book.status === "rejected") && (
//     <Link
//       href={`/write/create?id=${book.id}`}
//       className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold transition hover:bg-[var(--muted)]"
//     >
//       <Pencil size={16} />
//       Edit Book Details
//     </Link>
//   )}

//   {/* Draft */}
//   {(!book.status || book.status === "draft") && (
//     <Link
//       href={`/write/${book.id}/edit`}
//       className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//     >
//       <PenLine size={16} />
//       Start Writing
//       <ArrowRight size={16} />
//     </Link>
//   )}

//   {/* Writing */}
//   {book.status === "writing" && (
//     <Link
//       href={`/write/${book.id}/edit`}
//       className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//     >
//       <PenLine size={16} />
//       Continue Writing
//       <ArrowRight size={16} />
//     </Link>
//   )}

//   {/* Submitted */}
//   {book.status === "submitted" && (
//     <span className="rounded-xl bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-600">
//       Waiting for admin review
//     </span>
//   )}

//   {/* Approved */}
//   {book.status === "approved" && (
//     <span className="rounded-xl bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-600">
//       Approved — awaiting publication
//     </span>
//   )}

//   {/* Rejected */}
//   {book.status === "rejected" && (
//     <Link
//       href={`/write/${book.id}/edit`}
//       className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//     >
//       <PenLine size={16} />
//       Edit &amp; Resubmit
//       <ArrowRight size={16} />
//     </Link>
//   )}

//   {/* Published */}
//   {book.status === "published" && (
//     <Link
//       href={`/books/${book.id}`}
//       className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
//     >
//       <BookOpen size={16} />
//       View Published Book
//       <ArrowRight size={16} />
//     </Link>
//   )}

// </div>


// {/* BOOK PREVIEW AND EXPORT */}
// {/* 
// {book.status === "published" && (
//   <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4">

//     <Link
//       href={`/write/${book.id}/preview?format=pdf`}
//       className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/5 px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-500/10 dark:text-red-400"
//     >
//       <Eye size={17} />
//       Preview PDF
//     </Link>

//     <Link
//       href={`/write/${book.id}/preview?format=epub`}
//       className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-3 py-3 text-sm font-semibold text-emerald-600 transition hover:bg-emerald-500/10 dark:text-emerald-400"
//     >
//       <BookOpen size={17} />
//       Preview EPUB
//     </Link>

//   </div>
// )} */}
// {["draft", "writing", "rejected"].includes(book.status) && (
//   <div className="mt-4 grid grid-cols-2 gap-3">

//     <Link
//       href={`/write/${book.id}/preview?format=pdf`}
//       className="rounded-xl border border-red-500/30 px-3 py-3 text-center text-sm font-semibold text-red-600"
//     >
//       <Eye size={17} className="inline mr-2" />
//       Preview PDF
//     </Link>

//     <Link
//       href={`/write/${book.id}/preview?format=epub`}
//       className="rounded-xl border border-emerald-500/30 px-3 py-3 text-center text-sm font-semibold text-emerald-600"
//     >
//       <BookOpen size={17} className="inline mr-2" />
//       Preview EPUB
//     </Link>

//   </div>
// )}

// <button
//   type="button"
//   onClick={handleSubmitForReview}
//   disabled={isSubmitting}
//   className="rounded-xl bg-[#557363] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#456151] disabled:cursor-not-allowed disabled:opacity-50"
// >
//   {isSubmitting ? "Submitting..." : "Submit for Review"}
// </button>

// {submitMessage && (
//   <p className="mt-2 text-sm">
//     {submitMessage}
//   </p>
// )}


// <button
//   type="button"
//   onClick={submitForReview}
//   disabled={saving || !isLoaded}
//   className="rounded-lg bg-orange-500 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-50"
// >
//   Submit for Review
// </button>

//                   </div>

//                 </article>
//               ))}

//             </div>
            
//           )}
          

//         </section>



        








//         {/* CREATE ANOTHER BOOK */}

//         {!loading && !error && books.length > 0 && (
//           <section className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--card)] p-8 text-center sm:p-10">

//             <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#2f644f]/10 text-[#2f644f] dark:text-[#8bbca7]">
//               <PenLine size={26} />
//             </div>

//             <h2 className="mt-4 text-xl font-bold">
//               Have Another Story to Tell?
//             </h2>

//             <p className="mt-2 text-sm text-[var(--muted-foreground)]">
//               Start a new book and continue building your library.
//             </p>

//             <Link
//               href="/write/create"
//               className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold transition hover:bg-[var(--muted)]"
//             >
//               <Plus size={17} />
//               Create Another Book
//             </Link>

//           </section>
//         )}

//       </div>
//     </main>
//   );
// }

// function StatCard({
//   icon,
//   label,
//   value,
// }: {
//   icon: ReactNode;
//   label: string;
//   value: number;
// }) {
//   return (
//     <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 transition hover:shadow-md">

//       <div className="flex items-center justify-between">

//         <span className="text-sm font-medium text-[var(--muted-foreground)]">
//           {label}
//         </span>

//         <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2f644f]/10 text-[#2f644f] dark:text-[#8bbca7]">
//           {icon}
//         </span>

//       </div>

//       <p className="mt-4 text-3xl font-bold">
//         {value}
//       </p>

//     </div>
//   );
// }

// function StatSkeleton() {
//   return (
//     <div className="animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
//       <div className="flex items-center justify-between">
//         <div className="h-4 w-24 rounded bg-[var(--muted)]" />
//         <div className="h-10 w-10 rounded-xl bg-[var(--muted)]" />
//       </div>

//       <div className="mt-4 h-8 w-12 rounded bg-[var(--muted)]" />
//     </div>
//   );
// }

// function BookSkeleton() {
//   return (
//     <div className="animate-pulse rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6">

//       <div className="flex justify-between">
//         <div className="h-14 w-14 rounded-xl bg-[var(--muted)]" />
//         <div className="h-6 w-20 rounded-full bg-[var(--muted)]" />
//       </div>

//       <div className="mt-5 h-5 w-3/4 rounded bg-[var(--muted)]" />

//       <div className="mt-3 h-4 w-full rounded bg-[var(--muted)]" />

//       <div className="mt-2 h-4 w-2/3 rounded bg-[var(--muted)]" />

//       <div className="mt-5 flex gap-3">
//         <div className="h-4 w-24 rounded bg-[var(--muted)]" />
//         <div className="h-4 w-24 rounded bg-[var(--muted)]" />
//       </div>

//       <div className="mt-6 grid grid-cols-2 gap-3">
//         <div className="h-11 rounded-xl bg-[var(--muted)]" />
//         <div className="h-11 rounded-xl bg-[var(--muted)]" />
//       </div>

//     </div>
//   );
// }




"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";

import {
  BookOpen,
  FileText,
  Plus,
  PenLine,
  Clock3,
  ArrowRight,
  RefreshCw,
  Pencil,
  BookCheck,
  CalendarDays,
  LayoutDashboard,
  Eye,
} from "lucide-react";

// BOOK TYPE
type Book = {
  id: string;
  title: string;
  description?: string;
  coverUrl?: string;
  category?: string;
  status: string;
  chaptersCount?: number;
  updatedAt?: string | Date;
  rejectionReason?: string;
};

// DATE FORMAT
function formatUpdatedDate(value?: string | Date) {
  if (!value) return "Recently";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "Recently";

  const today = new Date();

  if (date.toDateString() === today.toDateString()) {
    return "Today";
  }

  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === yesterday.toDateString()) {
    return "Yesterday";
  }

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// STATUS LABEL
function getStatusLabel(status: string) {
  switch (status) {
    case "draft":
      return "Draft";

    case "writing":
      return "Writing";

    case "pending_review":
    case "submitted":
      return "In Review";

    case "approved":
      return "Approved";

    case "published":
      return "Published";

    case "rejected":
      return "Rejected";

    default:
      return status;
  }
}

// STATUS STYLE
function getStatusStyle(status: string) {
  switch (status) {
    case "published":
    case "approved":
      return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300";

    case "pending_review":
    case "submitted":
      return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";

    case "rejected":
      return "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300";

    default:
      return "bg-[var(--muted)] text-[var(--muted-foreground)]";
  }
}



export default function WriteDashboardPage() {
  const openPdfPreview = (bookId: string) => {
  const pdfUrl = `/api/write/books/${encodeURIComponent(bookId)}/export/pdf`;

  window.open(pdfUrl, "_blank", "noopener,noreferrer");
};
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [isSubmitting, setIsSubmitting] = useState<string | null>(null);
  const [submitMessage, setSubmitMessage] = useState("");

  // FETCH BOOKS
  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/write/books/mine", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load books.");
      }

      setBooks(Array.isArray(data.books) ? data.books : []);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  // STATISTICS
  const totalBooks = books.length;

  const draftBooks = books.filter(
    (book) => book.status === "draft" ||
              book.status === "writing"
  ).length;

  const reviewBooks = books.filter(
    (book) =>
      book.status === "pending_review" ||
      book.status === "submitted"
  ).length;

  const publishedBooks = books.filter(
    (book) => book.status === "published"
  ).length;

  // RECENT BOOKS
  const recentBooks = [...books]
    .sort(
      (a, b) =>
        new Date(b.updatedAt || 0).getTime() -
        new Date(a.updatedAt || 0).getTime()
    )
    .slice(0, 4);


    
  // SUBMIT BOOK FOR ADMIN REVIEW
  const handleSubmitForReview = async (bookId: string) => {
    const confirmed = window.confirm(
      "Have you checked your PDF preview? Submit this book for admin approval?"
    );

    if (!confirmed) return;

    try {
      setIsSubmitting(bookId);
      setSubmitMessage("");

      const response = await fetch(
        `/api/write/books/${bookId}/submit`,
        {
          method: "POST",
          credentials: "same-origin",
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Failed to submit book."
        );
      }

      setSubmitMessage("Book submitted successfully for admin approval.");

      // Refresh books to get the latest status
      await fetchBooks();

    } catch (err) {
      setSubmitMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setIsSubmitting(null);
    }
  };

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-8 text-[var(--foreground)] sm:px-6 lg:px-10">

      <div className="mx-auto max-w-7xl space-y-8">

        {/* HEADER */}
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-[#2f644f]">
              <LayoutDashboard size={17} />
              BOOKNEST WRITER
            </div>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Your Writing Space
            </h1>

            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              Manage your books, preview PDFs and submit for approval.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">

            <button
              type="button"
              onClick={fetchBooks}
              disabled={loading}
              className="inline-flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] px-4 text-sm font-medium hover:bg-[var(--muted)] disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>

            <Link
              href="/write/create"
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#2f644f] px-5 text-sm font-semibold text-white"
            >
              <Plus size={18} />
              Create New Book
            </Link>

          </div>
        </header>

        {/* STATISTICS */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

          <StatCard
            icon={<BookOpen size={21} />}
            label="Total Books"
            value={totalBooks}
          />

          <StatCard
            icon={<FileText size={21} />}
            label="Draft Books"
            value={draftBooks}
          />

          <StatCard
            icon={<Clock3 size={21} />}
            label="In Review"
            value={reviewBooks}
          />

          <StatCard
            icon={<BookCheck size={21} />}
            label="Published"
            value={publishedBooks}
          />

        </section>

        {/* MY BOOKS */}
        <section>

          <div className="mb-6 flex items-center justify-between gap-3">

            <div>
              <h2 className="text-2xl font-bold">
                My Books
              </h2>

              <p className="mt-1 text-sm text-[var(--muted-foreground)]">
                Manage your books and writing progress.
              </p>
            </div>

            <Link
              href="/write/my-books"
              className="flex items-center gap-2 text-sm font-semibold text-[#2f644f]"
            >
              View All Books
              <ArrowRight size={16} />
            </Link>

          </div>

          {loading && (
            <div className="grid gap-5 md:grid-cols-2">
              {[1, 2, 3, 4].map((item) => (
                <BookSkeleton key={item} />
              ))}
            </div>
          )}

          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
              <h3 className="font-semibold">
                Unable to load books
              </h3>

              <p className="mt-2 text-sm">{error}</p>

              <button
                onClick={fetchBooks}
                className="mt-4 rounded-xl border border-red-300 px-4 py-2"
              >
                Try Again
              </button>
            </div>
          )}

          {!loading && !error && books.length === 0 && (
            <div className="rounded-2xl border border-dashed border-[var(--border)] p-12 text-center">

              <BookOpen size={35} className="mx-auto text-[#2f644f]" />

              <h3 className="mt-5 text-xl font-bold">
                Start Your Writing Journey
              </h3>

              <p className="mt-2 text-sm text-[var(--muted-foreground)]">
                You haven't created any books yet.
              </p>

              <Link
                href="/write/create"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-6 py-3 text-white"
              >
                <Plus size={17} />
                Create Your First Book
              </Link>

            </div>
          )}

          {!loading && !error && books.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              {recentBooks.map((book) => (
                <article
                  key={book.id}
                  className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)]"
                >

                  <div className="p-5 sm:p-6">

                    {/* BOOK HEADER */}
                    <div className="flex items-start justify-between gap-3">

                      <div className="flex min-w-0 items-center gap-3">

                        {book.coverUrl ? (
                          <img
                            src={book.coverUrl}
                            alt={`${book.title} cover`}
                            className="h-16 w-12 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#2f644f]/10 text-[#2f644f]">
                            <BookOpen size={25} />
                          </div>
                        )}

                        <div className="min-w-0">
                          <h3 className="truncate text-lg font-bold">
                            {book.title}
                          </h3>

                          <p className="text-xs text-[var(--muted-foreground)]">
                            {book.category || "Book"}
                          </p>
                        </div>

                      </div>

                      <span className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(book.status)}`}>
                        {getStatusLabel(book.status)}
                      </span>

                    </div>

                    {/* DESCRIPTION */}
                    <p className="mt-5 line-clamp-2 text-sm text-[var(--muted-foreground)]">
                      {book.description || "No description added yet."}
                    </p>

                    {/* BOOK INFORMATION */}
                    <div className="mt-5 flex gap-5 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted-foreground)]">

                      <span className="flex items-center gap-2">
                        <FileText size={15} />
                        {book.chaptersCount ?? 0} Chapters
                      </span>

                      <span className="flex items-center gap-2">
                        <CalendarDays size={15} />
                        {formatUpdatedDate(book.updatedAt)}
                      </span>

                    </div>

                    {/* REJECTION MESSAGE */}
                    {book.status === "rejected" && book.rejectionReason && (
                      <div className="mt-4 rounded-xl bg-red-500/10 p-3 text-sm text-red-600">
                        <strong>Admin Feedback:</strong>
                        <p className="mt-1">{book.rejectionReason}</p>
                      </div>
                    )}

                    {/* EDIT BOOK */}
                    {["draft", "writing", "rejected"].includes(book.status) && (
                      <div className="mt-5 flex flex-wrap gap-3">

                        <Link
                          href={`/write/create?id=${book.id}`}
                          className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-semibold"
                        >
                          <Pencil size={16} />
                          Edit Details
                        </Link>

                        <Link
                          href={`/write/${book.id}/edit`}
                          className="inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-2.5 text-sm font-semibold text-white"
                        >
                          <PenLine size={16} />
                          Continue Writing
                          <ArrowRight size={16} />
                        </Link>

                      </div>
                    )}

                    {/* SUBMITTED */}
                    {["submitted", "pending_review"].includes(book.status) && (
                      <div className="mt-5 rounded-xl bg-amber-500/10 p-4 text-sm font-medium text-amber-700">
                        Your book is waiting for admin approval.
                      </div>
                    )}

                    {/* APPROVED */}
                    {book.status === "approved" && (
                      <div className="mt-5 rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-700">
                        Your book has been approved.
                      </div>
                    )}

                    {/* PUBLISHED */}
                    {book.status === "published" && (
                      <Link
                        href={`/books/${book.id}`}
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#2f644f] px-4 py-3 text-sm font-semibold text-white"
                      >
                        <BookOpen size={16} />
                        View Published Book
                      </Link>
                    )}

                    {/* PDF AND EPUB PREVIEW */}
                    {/* {["draft", "writing", "rejected"].includes(book.status) && (
                      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4">

                        <Link
                          href={`/write/${book.id}/preview?format=pdf`}
                          target="_blank"
                          className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/5 px-3 py-3 text-sm font-semibold text-red-600"
                        >
                          <Eye size={17} />
                          Preview PDF
                        </Link>

                        <Link
                          href={`/write/${book.id}/preview?format=epub`}
                          target="_blank"
                          className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-3 py-3 text-sm font-semibold text-emerald-600"
                        >
                          <BookOpen size={17} />
                          Preview EPUB
                        </Link>

                      </div>
                    )} */}


                    {/* PDF AND EPUB PREVIEW */}

{["draft", "writing", "rejected"].includes(book.status) && (
  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4">

    {/* ACTUAL PDF */}

    <button
      type="button"
      onClick={() => openPdfPreview(book.id)}
      className="flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/5 px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-500/10"
    >
      <Eye size={17} />
      Preview PDF
    </button>

    {/* EPUB */}

    <Link
      href={`/write/${book.id}/preview?format=epub`}
      target="_blank"
      className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-3 py-3 text-sm font-semibold text-emerald-600"
    >
      <BookOpen size={17} />
      Preview EPUB
    </Link>

  </div>
)}

                    {/* SUBMIT FOR ADMIN APPROVAL */}
                    {["draft", "writing", "rejected"].includes(book.status) && (
                      <div className="mt-4">

                        <button
                          type="button"
                          onClick={() => handleSubmitForReview(book.id)}
                          disabled={isSubmitting === book.id}
                          className="w-full rounded-xl bg-[#557363] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#456151] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isSubmitting === book.id
                            ? "Submitting..."
                            : "Submit for Admin Approval"}
                        </button>

                        <p className="mt-2 text-center text-xs text-[var(--muted-foreground)]">
                          Please preview your PDF before submitting.
                        </p>

                      </div>
                    )}

                    {submitMessage && (
                      <p className="mt-3 text-sm text-[#2f644f]">
                        {submitMessage}
                      </p>
                    )}

                  </div>
                </article>
              ))}

            </div>
          )}

        </section>

        {/* CREATE ANOTHER BOOK */}
        {!loading && !error && books.length > 0 && (
          <section className="rounded-2xl border border-dashed border-[var(--border)] p-10 text-center">

            <PenLine size={28} className="mx-auto text-[#2f644f]" />

            <h2 className="mt-4 text-xl font-bold">
              Have Another Story to Tell?
            </h2>

            <p className="mt-2 text-sm text-[var(--muted-foreground)]">
              Start a new book and build your library.
            </p>

            <Link
              href="/write/create"
              className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 text-sm font-semibold"
            >
              <Plus size={17} />
              Create Another Book
            </Link>

          </section>
        )}

      </div>
    </main>
  );
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: ReactNode;
  label: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">

      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-[var(--muted-foreground)]">
          {label}
        </span>

        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2f644f]/10 text-[#2f644f]">
          {icon}
        </span>
      </div>

      <p className="mt-4 text-3xl font-bold">
        {value}
      </p>

    </div>
  );
}

function BookSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-[var(--border)] p-6">
      <div className="h-14 w-14 rounded-xl bg-[var(--muted)]" />
      <div className="mt-5 h-5 w-3/4 rounded bg-[var(--muted)]" />
      <div className="mt-3 h-4 w-full rounded bg-[var(--muted)]" />
      <div className="mt-5 h-11 rounded-xl bg-[var(--muted)]" />
    </div>
  );
}




// "use client";

// import { useState } from "react";
// import { useReadingProgress } from "@/hooks/useReadingProgress";
// import Link from "next/link";
// import {
//   BookOpen,
//   Bookmark,
//   CheckCircle2,
//   Clock3,
//   ArrowRight,
//   LibraryBig,
// } from "lucide-react";

// import { books } from "@/lib/books";
// import { useSavedBooks } from "@/hooks/useSavedBooks";

// type ShelfType = "want" | "reading" | "finished";

// const shelves = [
//   {
//     id: "want" as ShelfType,
//     title: "Want to Read",
//     description: "Books waiting for your attention.",
//     icon: Bookmark,
//   },
//   {
//     id: "reading" as ShelfType,
//     title: "Currently Reading",
//     description: "Continue where you left off.",
//     icon: BookOpen,
//   },
//   {
//     id: "finished" as ShelfType,
//     title: "Finished",
//     description: "Books you have completed.",
//     icon: CheckCircle2,
//   },
// ];

// export default function MyReadingPage() {
//   const { savedBookIds, isLoaded } = useSavedBooks();
//   const { records } = useReadingProgress();

//   const [activeShelf, setActiveShelf] = useState<ShelfType>("want");

// //   const shelfBooks =
// //     activeShelf === "want"
// //       ? books.filter((book) => savedBookIds.includes(book.id))
// //       : [];

// //   const activeShelfDetails = shelves.find(
// //     (shelf) => shelf.id === activeShelf
// //   );

// const activeShelfDetails = shelves.find(
//   (shelf) => shelf.id === activeShelf
// ) || shelves[0];
// const shelfBooks = books.filter((book) => {
//   const record = records.find((item) => item.bookId === book.id);

//   if (activeShelf === "want") {
//     return record?.status === "want";
//   }

//   if (activeShelf === "reading") {
//     return record?.status === "reading";
//   }

//   return record?.status === "finished";
// });
// const wantCount = records.filter(
//   (record) => record.status === "want"
// ).length;

// const readingCount = records.filter(
//   (record) => record.status === "reading"
// ).length;

// const finishedCount = records.filter(
//   (record) => record.status === "finished"
// ).length;

//   return (
//     <main className="min-h-screen bg-[#FAF9F5] pb-28 text-[#203B30]">
//       <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">

//         {/* Page Heading */}
//         <section className="mb-12">
//           <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B45]">
//             <LibraryBig size={16} />
//             Your Personal Library
//           </div>

//           <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
//             My Reading
//           </h1>

//           <p className="mt-4 max-w-xl text-sm leading-7 text-[#718078] md:text-base">
//             Your reading journey, all in one place.
//             Organise your books, track your progress and
//             keep discovering new ideas.
//           </p>
//         </section>

//         {/* Reading Summary */}
//         <section className="mb-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
//           <div className="rounded-2xl border border-[#E8E5DC] bg-white p-5">
//             <Bookmark className="text-[#A77B45]" size={21} />
//             <p className="mt-4 text-3xl font-semibold">
//               {isLoaded ? savedBookIds.length : "—"}
//             </p>
//             <p className="mt-1 text-xs text-[#899084]">
//               Want to Read
//             </p>
//           </div>

//           <div className="rounded-2xl border border-[#E8E5DC] bg-white p-5">
//             <BookOpen className="text-[#A77B45]" size={21} />
//             <p className="mt-4 text-3xl font-semibold">0</p>
//             <p className="mt-1 text-xs text-[#899084]">
//               Currently Reading
//             </p>
//           </div>

//           <div className="rounded-2xl border border-[#E8E5DC] bg-white p-5">
//             <CheckCircle2 className="text-[#A77B45]" size={21} />
//             <p className="mt-4 text-3xl font-semibold">0</p>
//             <p className="mt-1 text-xs text-[#899084]">
//               Books Finished
//             </p>
//           </div>
//         </section>

//         {/* Reading Shelves */}
//         <section>
//           <div className="mb-6">
//             <h2 className="text-2xl font-semibold">
//               Your Bookshelves
//             </h2>
//             <p className="mt-2 text-sm text-[#899084]">
//               Choose a shelf to explore your books.
//             </p>
//           </div>

//           <div className="mb-8 flex gap-2 overflow-x-auto border-b border-[#E8E5DC] pb-3">
//             {shelves.map((shelf) => {
//               const Icon = shelf.icon;
//               const active = activeShelf === shelf.id;

//               return (
//                 <button
//                   key={shelf.id}
//                   onClick={() => setActiveShelf(shelf.id)}
//                   className={`flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition ${
//                     active
//                       ? "bg-[#203B30] text-white"
//                       : "bg-white text-[#718078] hover:bg-[#EDF1EB]"
//                   }`}
//                 >
//                   <Icon size={15} />
//                   {shelf.title}
//                 </button>
//               );
//             })}
//           </div>

//           {/* Active Shelf */}
//           <div>
//             <div className="mb-6 flex items-center justify-between">
//               {/* <div>
//                 <h3 className="text-xl font-semibold">
//                   {activeShelfDetails?.title}
//                 </h3>
//                 <p className="mt-1 text-xs text-[#899084]">
//                   {activeShelfDetails?.description}
//                 </p>
//               </div> */}
//               <div>
//   <h3 className="text-xl font-semibold">
//     {activeShelfDetails.title}
//   </h3>

//   <p className="mt-1 text-xs text-[#899084]">
//     {activeShelfDetails.description}
//   </p>
// </div>

//               <span className="text-xs text-[#899084]">
//                 {activeShelf === "want" && isLoaded
//                   ? `${shelfBooks.length} books`
//                   : "0 books"}
//               </span>
//             </div>

//             {activeShelf === "want" && !isLoaded ? (
//               <div className="rounded-2xl border border-[#E8E5DC] bg-white px-5 py-16 text-center">
//                 <Clock3 className="mx-auto mb-4 text-[#A77B45]" size={30} />
//                 <p className="text-sm text-[#718078]">
//                   Loading your bookshelf...
//                 </p>
//               </div>
//             ) : shelfBooks.length > 0 ? (
//               <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
//                 {shelfBooks.map((book) => (
//                   <Link
//                     key={book.id}
//                     href={`/books/${book.id}`}
//                     className="group"
//                   >
//                     <div className="overflow-hidden rounded-2xl bg-[#F0EEE7] p-3">
//                       <img
//                         src={book.cover}
//                         alt={book.title}
//                         className="aspect-[3/4] w-full rounded-xl object-cover shadow-md transition duration-500 group-hover:scale-[1.04]"
//                       />
//                     </div>

//                     <h4 className="mt-4 line-clamp-1 text-sm font-semibold group-hover:text-[#A77B45]">
//                       {book.title}
//                     </h4>

//                     <p className="mt-1 text-xs text-[#899084]">
//                       {book.author}
//                     </p>
//                   </Link>
//                 ))}
//               </div>
//             ) : (
//               <div className="rounded-2xl border border-dashed border-[#D9DED5] bg-white px-5 py-16 text-center">
//                 <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF1EB] text-[#315443]">
//                   <BookOpen size={25} />
//                 </div>

//                 <h3 className="mt-5 text-lg font-semibold">
//                   {activeShelf === "want"
//                     ? "Your shelf is waiting"
//                     : "Nothing here yet"}
//                 </h3>

//                 <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#899084]">
//                   {activeShelf === "want"
//                     ? "Save books from the Library and they will appear here."
//                     : "Books will appear here when you start tracking your reading journey."}
//                 </p>

//                 <Link
//                   href="/library"
//                   className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#203B30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#315443]"
//                 >
//                   Explore Library
//                   <ArrowRight size={16} />
//                 </Link>
//               </div>
//             )}
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }


"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  Clock3,
  ArrowRight,
  LibraryBig,
  TrendingUp,
  BookMarked,
  ChevronRight,
  Sparkles,
} from "lucide-react";

import { books } from "@/lib/books";
import { useSavedBooks } from "@/hooks/useSavedBooks";
import { useReadingProgress } from "@/hooks/useReadingProgress";

type ShelfType = "want" | "reading" | "finished";

const shelves = [
  {
    id: "want" as ShelfType,
    title: "Want to Read",
    description: "Books waiting for your attention.",
    icon: Bookmark,
  },
  {
    id: "reading" as ShelfType,
    title: "Currently Reading",
    description: "Continue where you left off.",
    icon: BookOpen,
  },
  {
    id: "finished" as ShelfType,
    title: "Finished",
    description: "Books you have completed.",
    icon: CheckCircle2,
  },
];

export default function MyReadingPage() {
  const { savedBookIds, isLoaded } = useSavedBooks();
  const { records } = useReadingProgress();

  const [activeShelf, setActiveShelf] = useState<ShelfType>("reading");

  const getRecord = (bookId: string) =>
    records.find((record) => record.bookId === bookId);

  const shelfBooks = useMemo(() => {
    return books.filter((book) => {
      const record = records.find((item) => item.bookId === book.id);

      if (activeShelf === "want") {
        return (
          savedBookIds.includes(book.id) ||
          record?.status === "want"
        );
      }

      if (activeShelf === "reading") {
        return record?.status === "reading";
      }

      return record?.status === "finished";
    });
  }, [activeShelf, records, savedBookIds]);

  const wantBooks = useMemo(
    () =>
      books.filter((book) => {
        const record = getRecord(book.id);
        return savedBookIds.includes(book.id) || record?.status === "want";
      }),
    [savedBookIds, records]
  );

  const readingBooks = useMemo(
    () =>
      books.filter(
        (book) => getRecord(book.id)?.status === "reading"
      ),
    [records]
  );

  const finishedBooks = useMemo(
    () =>
      books.filter(
        (book) => getRecord(book.id)?.status === "finished"
      ),
    [records]
  );

  const totalBooks = wantBooks.length + readingBooks.length + finishedBooks.length;

  const totalPagesRead = records.reduce((total, record) => {
    if (record.status === "finished") {
      const book = books.find((item) => item.id === record.bookId);
      return total + (book?.pages ?? 0);
    }

    return total + (record.currentPage ?? 0);
  }, 0);

  const averageProgress =
    readingBooks.length > 0
      ? Math.round(
          readingBooks.reduce(
            (total, book) => total + (getRecord(book.id)?.progress ?? 0),
            0
          ) / readingBooks.length
        )
      : 0;

  const activeShelfDetails =
    shelves.find((shelf) => shelf.id === activeShelf) ?? shelves[0];

  const shelfCount = {
    want: wantBooks.length,
    reading: readingBooks.length,
    finished: finishedBooks.length,
  };

  return (
    <main className="min-h-screen bg-[#FAF9F5] pb-24 text-[#203B30]">
      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">

        {/* Header */}
        <section className="mb-12">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B45]">
            <LibraryBig size={16} />
            Your Personal Library
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-serif text-4xl font-semibold tracking-tight md:text-5xl">
                My Reading
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#718078] md:text-base">
                Your reading journey, all in one place. Organise your
                books, track your progress and keep discovering new ideas.
              </p>
            </div>

            <Link
              href="/discover"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#DCE2D9] bg-white px-5 py-3 text-sm font-semibold transition hover:border-[#A77B45] hover:text-[#A77B45]"
            >
              Discover Books
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* Reading Overview */}
        <section className="mb-12">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold">
                Your Reading Overview
              </h2>
              <p className="mt-1 text-xs text-[#899084]">
                A snapshot of your reading journey.
              </p>
            </div>

            <Sparkles size={20} className="text-[#A77B45]" />
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">

            {/* Want to Read */}
            <button
              onClick={() => setActiveShelf("want")}
              className="rounded-2xl border border-[#E8E5DC] bg-white p-5 text-left transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EEE4] text-[#A77B45]">
                <Bookmark size={20} />
              </div>

              <p className="mt-5 text-3xl font-semibold">
                {isLoaded ? shelfCount.want : "—"}
              </p>

              <p className="mt-1 text-xs text-[#899084]">
                Want to Read
              </p>
            </button>

            {/* Currently Reading */}
            <button
              onClick={() => setActiveShelf("reading")}
              className="rounded-2xl border border-[#E8E5DC] bg-white p-5 text-left transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF1EB] text-[#315443]">
                <BookOpen size={20} />
              </div>

              <p className="mt-5 text-3xl font-semibold">
                {records.length >= 0 ? shelfCount.reading : "—"}
              </p>

              <p className="mt-1 text-xs text-[#899084]">
                Currently Reading
              </p>
            </button>

            {/* Finished */}
            <button
              onClick={() => setActiveShelf("finished")}
              className="rounded-2xl border border-[#E8E5DC] bg-white p-5 text-left transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF0EA] text-[#315443]">
                <CheckCircle2 size={20} />
              </div>

              <p className="mt-5 text-3xl font-semibold">
                {shelfCount.finished}
              </p>

              <p className="mt-1 text-xs text-[#899084]">
                Books Finished
              </p>
            </button>

            {/* Pages Read */}
            <div className="rounded-2xl border border-[#E8E5DC] bg-white p-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3EEE4] text-[#A77B45]">
                <BookMarked size={20} />
              </div>

              <p className="mt-5 text-3xl font-semibold">
                {totalPagesRead.toLocaleString("en-IN")}
              </p>

              <p className="mt-1 text-xs text-[#899084]">
                Pages Read
              </p>
            </div>
          </div>
        </section>

        {/* Reading Progress */}
        <section className="mb-12 overflow-hidden rounded-2xl border border-[#E8E5DC] bg-white p-6 md:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-[#A77B45]">
                <TrendingUp size={16} />
                Reading Progress
              </div>

              <h2 className="mt-3 font-serif text-2xl font-semibold">
                Keep your momentum going.
              </h2>

              <p className="mt-2 text-sm text-[#899084]">
                Your average progress across books you're currently reading.
              </p>
            </div>

            <div className="flex h-24 w-24 shrink-0 flex-col items-center justify-center rounded-full border-[5px] border-[#E9EDE6]">
              <span className="text-2xl font-semibold">
                {averageProgress}%
              </span>
              <span className="text-[9px] uppercase tracking-wider text-[#899084]">
                Progress
              </span>
            </div>
          </div>

          <div className="mt-7 h-2 overflow-hidden rounded-full bg-[#EDF0E9]">
            <div
              className="h-full rounded-full bg-[#315443] transition-all duration-700"
              style={{ width: `${averageProgress}%` }}
            />
          </div>

          <div className="mt-3 flex justify-between text-[11px] text-[#899084]">
            <span>{readingBooks.length} books in progress</span>
            <span>{averageProgress}% average completed</span>
          </div>
        </section>

        {/* Bookshelves */}
        <section>
          <div className="mb-6">
            <h2 className="font-serif text-2xl font-semibold">
              Your Bookshelves
            </h2>

            <p className="mt-2 text-sm text-[#899084]">
              Choose a shelf to explore your books.
            </p>
          </div>

          {/* Shelf Tabs */}
          <div className="mb-8 flex gap-2 overflow-x-auto border-b border-[#E8E5DC] pb-3">
            {shelves.map((shelf) => {
              const Icon = shelf.icon;
              const active = activeShelf === shelf.id;

              return (
                <button
                  key={shelf.id}
                  onClick={() => setActiveShelf(shelf.id)}
                  className={`flex shrink-0 items-center gap-2 rounded-full px-5 py-3 text-xs font-semibold transition ${
                    active
                      ? "bg-[#203B30] text-white"
                      : "bg-white text-[#718078] hover:bg-[#EDF1EB]"
                  }`}
                >
                  <Icon size={15} />
                  {shelf.title}

                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] ${
                      active
                        ? "bg-white/15 text-white"
                        : "bg-[#F0F0EA] text-[#718078]"
                    }`}
                  >
                    {isLoaded ? shelfCount[shelf.id] : "—"}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Shelf Heading */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">
                {activeShelfDetails.title}
              </h3>

              <p className="mt-1 text-xs text-[#899084]">
                {activeShelfDetails.description}
              </p>
            </div>

            <span className="text-xs text-[#899084]">
              {shelfBooks.length} books
            </span>
          </div>

          {/* Loading */}
          {!isLoaded ? (
            <div className="rounded-2xl border border-[#E8E5DC] bg-white px-5 py-16 text-center">
              <Clock3
                className="mx-auto mb-4 animate-pulse text-[#A77B45]"
                size={30}
              />
              <p className="text-sm text-[#718078]">
                Loading your bookshelf...
              </p>
            </div>
          ) : shelfBooks.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {shelfBooks.map((book) => {
                const record = getRecord(book.id);
                const progress = Math.min(
                  100,
                  Math.max(0, record?.progress ?? 0)
                );

                return (
                  <div key={book.id} className="group min-w-0">
                    <Link
                      href={
                        activeShelf === "reading"
                          ? `/read/${book.id}`
                          : `/books/${book.id}`
                      }
                      className="block"
                    >
                      <div className="relative overflow-hidden rounded-2xl bg-[#F0EEE7] p-3">
                        <img
                          src={book.cover}
                          alt={book.title}
                          loading="lazy"
                          className="aspect-[3/4] w-full rounded-xl object-cover shadow-md transition duration-500 group-hover:scale-[1.04]"
                        />

                        {activeShelf === "finished" && (
                          <div className="absolute right-5 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-[#203B30] text-white shadow-md">
                            <CheckCircle2 size={17} />
                          </div>
                        )}
                      </div>

                      <h4 className="mt-4 line-clamp-1 text-sm font-semibold transition group-hover:text-[#A77B45]">
                        {book.title}
                      </h4>

                      <p className="mt-1 line-clamp-1 text-xs text-[#899084]">
                        {book.author}
                      </p>
                    </Link>

                    {/* Reading Progress */}
                    {activeShelf === "reading" && (
                      <div className="mt-3">
                        <div className="mb-2 flex justify-between text-[10px] text-[#899084]">
                          <span>Reading progress</span>
                          <span className="font-semibold text-[#315443]">
                            {progress}%
                          </span>
                        </div>

                        <div className="h-1.5 overflow-hidden rounded-full bg-[#E9EDE6]">
                          <div
                            className="h-full rounded-full bg-[#315443]"
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        <Link
                          href={`/read/${book.id}`}
                          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#315443] transition hover:text-[#A77B45]"
                        >
                          Continue Reading
                          <ChevronRight size={14} />
                        </Link>
                      </div>
                    )}

                    {activeShelf === "finished" && (
                      <p className="mt-3 flex items-center gap-1 text-[10px] font-medium text-[#315443]">
                        <CheckCircle2 size={13} />
                        Completed
                      </p>
                    )}

                    {activeShelf === "want" && (
                      <p className="mt-3 flex items-center gap-1 text-[10px] text-[#899084]">
                        <Bookmark size={12} />
                        Saved to your shelf
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* Empty Shelf */
            <div className="rounded-2xl border border-dashed border-[#D9DED5] bg-white px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EDF1EB] text-[#315443]">
                <BookOpen size={25} />
              </div>

              <h3 className="mt-5 font-serif text-xl font-semibold">
                {activeShelf === "want"
                  ? "Your shelf is waiting"
                  : activeShelf === "reading"
                    ? "Ready for your next chapter?"
                    : "Your reading achievements start here"}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#899084]">
                {activeShelf === "want"
                  ? "Save books from the Library and they will appear here."
                  : activeShelf === "reading"
                    ? "Start reading a book to see your progress here."
                    : "Complete a book and it will be added to your finished shelf."}
              </p>

              <Link
                href="/library"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#203B30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#315443]"
              >
                Explore Library
                <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}


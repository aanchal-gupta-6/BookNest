
// "use client";

// import { useMemo, useState } from "react";

// import LibraryHeader from "@/components/library/LibraryHeader";
// // import { books } from "@/lib/books";
// import { books } from "@/lib/books";

// import Link from "next/link";
// import {
//   Search,
//   BookOpen,
//   SlidersHorizontal,
//   ArrowRight,
//   LibraryBig,
//   X,
// } from "lucide-react";

// const books = [
//   {
//     id: "atomic-habits",
//     title: "Atomic Habits",
//     author: "James Clear",
//     category: "Self Improvement",
//     cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
//     description: "Small changes, remarkable results.",
//   },
//   {
//     id: "the-alchemist",
//     title: "The Alchemist",
//     author: "Paulo Coelho",
//     category: "Fiction",
//     cover: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg",
//     description: "A journey towards discovering your destiny.",
//   },
//   {
//     id: "deep-work",
//     title: "Deep Work",
//     author: "Cal Newport",
//     category: "Productivity",
//     cover: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
//     description: "Rules for focused success in a distracted world.",
//   },
//   {
//     id: "psychology-of-money",
//     title: "The Psychology of Money",
//     author: "Morgan Housel",
//     category: "Finance",
//     cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
//     description: "Timeless lessons on wealth and human behavior.",
//   },
//   {
//     id: "think-and-grow-rich",
//     title: "Think and Grow Rich",
//     author: "Napoleon Hill",
//     category: "Personal Growth",
//     cover: "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
//     description: "A classic guide to achieving success.",
//   },
//   {
//     id: "sherlock-holmes",
//     title: "Sherlock Holmes",
//     author: "Arthur Conan Doyle",
//     category: "Mystery",
//     cover: "https://covers.openlibrary.org/b/isbn/9780553212419-L.jpg",
//     description: "The adventures of the legendary detective.",
//   },
//   {
//     id: "rich-dad-poor-dad",
//     title: "Rich Dad Poor Dad",
//     author: "Robert T. Kiyosaki",
//     category: "Finance",
//     cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
//     description: "What the rich teach their children about money.",
//   },
//   {
//     id: "pride-and-prejudice",
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     category: "Classic",
//     cover: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
//     description: "A timeless story of love and relationships.",
//   },
// ];

// const categories = [
//   "All Books",
//   "Fiction",
//   "Finance",
//   "Self Improvement",
//   "Productivity",
//   "Personal Growth",
//   "Mystery",
//   "Classic",
// ];

// export default function LibraryPage() {
//   const [search, setSearch] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("All Books");

//   const filteredBooks = useMemo(() => {
//     return books.filter((book) => {
//       const matchesSearch =
//         book.title.toLowerCase().includes(search.toLowerCase()) ||
//         book.author.toLowerCase().includes(search.toLowerCase()) ||
//         book.category.toLowerCase().includes(search.toLowerCase());

//       const matchesCategory =
//         selectedCategory === "All Books" ||
//         book.category === selectedCategory;

//       return matchesSearch && matchesCategory;
//     });
//   }, [search, selectedCategory]);

//   return (
//     <main className="min-h-screen bg-[#FAF9F5] pb-28 text-[#203B30]">

//        <div className="mx-auto max-w-7xl py-8">

//        <LibraryHeader
//           totalBooks={books.length}
//           title="A library for curious minds."
//           description="Explore books that inspire ideas, build knowledge and change perspectives."
//         />

//       {/* Header */}
//       <header className="sticky top-0 z-40 border-b border-[#E8E5DC] bg-[#FAF9F5]/95 backdrop-blur-md">
//         <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
//           <Link href="/" className="text-xl font-bold tracking-tight">
//             BookNest<span className="text-[#A77B45]">.</span>
//           </Link>

//           <Link
//             href="/"
//             className="text-sm font-medium text-[#718078] transition hover:text-[#203B30]"
//           >
//             Home
//           </Link>
//         </div>
//       </header>

//       <div className="mx-auto max-w-7xl px-5 py-9 md:px-8 md:py-14">
//         {/* Heading */}
//         <section className="mb-10">
//           <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#A77B45]">
//             <LibraryBig size={17} />
//             Explore Collection
//           </div>

//           <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
//             <div>
//               <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
//                 Discover Your Next Read.
//               </h1>

//               <p className="mt-3 max-w-xl text-sm leading-6 text-[#718078] md:text-base">
//                 Explore books, discover new ideas, and find your next
//                 favourite read from our growing collection.
//               </p>
//             </div>

//             <div className="flex items-center gap-2 text-sm text-[#718078]">
//               <BookOpen size={18} />
//               <span>{books.length} Books Available</span>
//             </div>
//           </div>
//         </section>

//         {/* Search */}
//         <section className="mb-7">
//           <div className="relative max-w-2xl">
//             <Search
//               size={19}
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899084]"
//             />

//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search books, authors or categories..."
//               className="h-14 w-full rounded-2xl border border-[#E3E1D8] bg-white pl-12 pr-12 text-sm text-[#203B30] outline-none transition placeholder:text-[#A0A69D] focus:border-[#557363] focus:ring-2 focus:ring-[#557363]/10"
//             />

//             {search && (
//               <button
//                 onClick={() => setSearch("")}
//                 className="absolute right-4 top-1/2 -translate-y-1/2 text-[#899084] hover:text-[#203B30]"
//                 aria-label="Clear search"
//               >
//                 <X size={18} />
//               </button>
//             )}
//           </div>
//         </section>

//         {/* Categories */}
//         <section className="mb-10">
//           <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#557363]">
//             <SlidersHorizontal size={16} />
//             Browse Categories
//           </div>

//           <div className="flex gap-2 overflow-x-auto pb-2">
//             {categories.map((category) => {
//               const active = selectedCategory === category;

//               return (
//                 <button
//                   key={category}
//                   onClick={() => setSelectedCategory(category)}
//                   className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
//                     active
//                       ? "bg-[#203B30] text-white"
//                       : "border border-[#E3E1D8] bg-white text-[#718078] hover:border-[#557363] hover:text-[#203B30]"
//                   }`}
//                 >
//                   {category}
//                 </button>
//               );
//             })}
//           </div>
//         </section>

//         {/* Results heading */}
//         <section>
//           <div className="mb-6 flex items-center justify-between">
//             <div>
//               <h2 className="text-xl font-bold md:text-2xl">
//                 {selectedCategory === "All Books"
//                   ? "All Books"
//                   : selectedCategory}
//               </h2>

//               <p className="mt-1 text-xs text-[#899084]">
//                 Showing {filteredBooks.length} books
//               </p>
//             </div>
//           </div>

//           {/* Books grid */}
//           {filteredBooks.length > 0 ? (
//             <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
//               {filteredBooks.map((book) => (
//                 <Link
//                   key={book.id}
//                   href={`/books/${book.id}`}
//                   className="group overflow-hidden rounded-2xl border border-[#E9E6DE] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#203B30]/10"
//                 >
//                   <div className="relative aspect-[3/4] overflow-hidden bg-[#F0EEE7] p-3">
//                     <img
//                       src={book.cover}
//                       alt={book.title}
//                       loading="lazy"
//                       className="h-full w-full rounded-lg object-cover shadow-md transition duration-500 group-hover:scale-[1.04]"
//                     />

//                     <span className="absolute left-5 top-5 rounded-full bg-[#FAF9F5]/95 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#557363]">
//                       {book.category}
//                     </span>
//                   </div>

//                   <div className="p-4">
//                     <h3 className="line-clamp-1 text-sm font-bold text-[#203B30]">
//                       {book.title}
//                     </h3>

//                     <p className="mt-1 text-xs text-[#899084]">
//                       {book.author}
//                     </p>

//                     <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#718078]">
//                       {book.description}
//                     </p>

//                     <div className="mt-4 flex items-center justify-between border-t border-[#F0EEE7] pt-3">
//                       <span className="text-xs font-semibold text-[#557363]">
//                         Explore Book
//                       </span>

//                       <ArrowRight
//                         size={16}
//                         className="text-[#557363] transition group-hover:translate-x-1"
//                       />
//                     </div>
//                   </div>
//                 </Link>
//               ))}
//             </div>
//           ) : (
//             <div className="flex min-h-[280px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#D9DED5] bg-white/60 px-6 text-center">
//               <Search size={35} className="mb-4 text-[#899084]" />

//               <h3 className="text-xl font-bold">
//                 No books found
//               </h3>

//               <p className="mt-2 text-sm text-[#718078]">
//                 Try another title, author, or category.
//               </p>

//               <button
//                 onClick={() => {
//                   setSearch("");
//                   setSelectedCategory("All Books");
//                 }}
//                 className="mt-5 rounded-xl bg-[#203B30] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#315443]"
//               >
//                 Reset Filters
//               </button>
//             </div>
//           )}
//         </section>
//       </div>
//       </div>
//     </main>
//   );
// }



"use client";

import { useMemo, useState } from "react";
import LibraryHeader from "@/components/library/LibraryHeader";
import { books, categories } from "@/lib/books";

import Link from "next/link";
import {
  Search,
  BookOpen,
  SlidersHorizontal,
  ArrowRight,
  LibraryBig,
  X,
} from "lucide-react";

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Books");

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase()) ||
        book.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All Books" ||
        book.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  return (
    <main className="min-h-screen bg-[#FAF9F5] pb-28 text-[#203B30]">
      <div className="mx-auto max-w-7xl px-5 py-8 md:px-8">

        <LibraryHeader
          totalBooks={books.length}
          title="A library for curious minds."
          description="Explore books that inspire ideas, build knowledge and change perspectives."
        />

        {/* Library Heading */}
        <section className="mb-10 mt-10">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#A77B45]">
            <LibraryBig size={17} />
            Explore Collection
          </div>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
                Discover Your Next Read.
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-[#718078] md:text-base">
                Explore books, discover new ideas, and find your next
                favourite read from our growing collection.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#718078]">
              <BookOpen size={18} />
              <span>{books.length} Books Available</span>
            </div>
          </div>
        </section>

        {/* Search */}
        <section className="mb-7">
          <div className="relative max-w-2xl">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899084]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search books, authors or categories..."
              className="h-14 w-full rounded-2xl border border-[#E3E1D8] bg-white pl-12 pr-12 text-sm text-[#203B30] outline-none transition placeholder:text-[#A0A69D] focus:border-[#557363] focus:ring-2 focus:ring-[#557363]/10"
            />

            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#899084] hover:text-[#203B30]"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </section>

        {/* Categories */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#557363]">
            <SlidersHorizontal size={16} />
            Browse Categories
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => {
              const active = selectedCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
                    active
                      ? "bg-[#203B30] text-white"
                      : "border border-[#E3E1D8] bg-white text-[#718078] hover:border-[#557363] hover:text-[#203B30]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        {/* Results */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold md:text-2xl">
                {selectedCategory === "All Books"
                  ? "All Books"
                  : selectedCategory}
              </h2>

              <p className="mt-1 text-xs text-[#899084]">
                Showing {filteredBooks.length} books
              </p>
            </div>
          </div>

          {/* Books Grid */}
          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {filteredBooks.map((book) => (
                <Link
                  key={book.id}
                  href={`/books/${book.id}`}
                  className="group overflow-hidden rounded-2xl border border-[#E9E6DE] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#203B30]/10"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#F0EEE7] p-3">
                    <img
                      src={book.cover}
                      alt={book.title}
                      loading="lazy"
                      className="h-full w-full rounded-lg object-cover shadow-md transition duration-500 group-hover:scale-[1.04]"
                    />

                    <span className="absolute left-5 top-5 rounded-full bg-[#FAF9F5]/95 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#557363]">
                      {book.category}
                    </span>
                  </div>

                  <div className="p-4">
                    <h3 className="line-clamp-1 text-sm font-bold text-[#203B30]">
                      {book.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#899084]">
                      {book.author}
                    </p>

                    <p className="mt-3 line-clamp-2 text-xs leading-5 text-[#718078]">
                      {book.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#F0EEE7] pt-3">
                      <span className="text-xs font-semibold text-[#557363]">
                        Explore Book
                      </span>

                      <ArrowRight
                        size={16}
                        className="text-[#557363] transition group-hover:translate-x-1"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="flex min-h-[280px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#D9DED5] bg-white/60 px-6 text-center">
              <Search size={35} className="mb-4 text-[#899084]" />

              <h3 className="text-xl font-bold">No books found</h3>

              <p className="mt-2 text-sm text-[#718078]">
                Try another title, author, or category.
              </p>

              <button
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("All Books");
                }}
                className="mt-5 rounded-xl bg-[#203B30] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#315443]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

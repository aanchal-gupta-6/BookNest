
// "use client";

// import { useMemo, useState } from "react";
// // import { useEffect } from "react";
// // import {  ChevronLeft, ChevronRight } from "lucide-react";
// // import CategoryCollections from "@/components/library/CategoryCollections";

// import { useSavedBooks } from "@/hooks/useSavedBooks";
// // import LibraryStats from "@/components/library/LibraryStats";

// import LibraryStats from "@/components/library/LibraryStats";
// import RecentlyAdded from "@/components/library/RecentlyAdded";
// import PopularBooks from "@/components/library/PopularBooks";
// import BookshelfCard from "@/components/library/BookshelfCard";
// import { useEffect} from "react";
// import { ChevronLeft, ChevronRight } from "lucide-react";
// import Link from "next/link";
// import {
//   ArrowRight,
//   BookOpen,
//   Search,
//   Sparkles,
//   TrendingUp,
//   Wallet,
//   Brain,
//   Feather,
//   Clock3,
//   LibraryBig,
//   X,
// } from "lucide-react";

// import { books, categories } from "@/lib/books";

// const shelfConfig = [
//   {
//     title: "Money & Mindset",
//     description: "Build a healthier relationship with money.",
//     category: "Finance",
//     icon: Wallet,
//   },
//   {
//     title: "Personal Growth",
//     description: "Books that help you become better every day.",
//     category: "Personal Growth",
//     icon: Brain,
//   },
//   {
//     title: "Focus & Productivity",
//     description: "Think clearly and make your time count.",
//     category: "Productivity",
//     icon: Clock3,
//   },
//   {
//     title: "Stories & Classics",
//     description: "Explore timeless stories and new perspectives.",
//     category: "Fiction",
//     icon: Feather,
//   },
// ];

// export default function LibraryPage() {
//   const [search, setSearch] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("All Books");

// //   const featuredBook = books.find((book) => book.featured) || books[0];

//   const popularBooks = books.filter((book) => book.popular);
//   const { savedCount, isLoaded } = useSavedBooks();

//   const filteredBooks = useMemo(() => {
//     const term = search.toLowerCase().trim();

//     return books.filter((book) => {
//       const matchesSearch =
//         book.title.toLowerCase().includes(term) ||
//         book.author.toLowerCase().includes(term) ||
//         book.category.toLowerCase().includes(term);

//       const matchesCategory =
//         selectedCategory === "All Books" ||
//         book.category === selectedCategory;

//       return matchesSearch && matchesCategory;
//     });
//   }, [search, selectedCategory]);

//   const getCategoryCount = (category: string) =>
//     books.filter((book) => book.category === category).length;

// const featuredBooks = books.filter((book) => book.featured);

// const [featuredIndex, setFeaturedIndex] = useState(0);

// useEffect(() => {
//   if (featuredBooks.length <= 1) return;

//   const timer = setInterval(() => {
//     setFeaturedIndex((current) => (current + 1) % featuredBooks.length);
//   }, 5000);

//   return () => clearInterval(timer);
// }, [featuredBooks.length]);

// const getFeaturedAt = (offset: number) => {
//   const index =
//     (featuredIndex + offset + featuredBooks.length) % featuredBooks.length;

//   return featuredBooks[index];
// };

//   return (
//     <main className="min-h-screen bg-[#FAF9F5] pb-28 text-[#203B30]">

//       {/* PAGE CONTAINER */}
//       <div className="mx-auto max-w-7xl px-5 py-8 md:px-8 md:py-12">

//         {/* INTRODUCTION */}
//         <section className="mb-12">
//           <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A77B45]">
//             <LibraryBig size={16} />
//             The BookNest Library
//           </div>

//           <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
//             <div>
//               <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
//                 A world of ideas,
//                 <br />
//                 <span className="font-serif italic text-[#A77B45]">
//                   one book at a time.
//                 </span>
//               </h1>

//               <p className="mt-5 max-w-xl text-sm leading-7 text-[#718078] md:text-base">
//                 Discover stories, explore new perspectives and find
//                 books that inspire the way you think, learn and grow.
//               </p>
//             </div>

//             <div className="flex items-center gap-3 rounded-2xl border border-[#E8E5DC] bg-white px-5 py-4">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF1EB] text-[#315443]">
//                 <BookOpen size={21} />
//               </div>
//               <div>
//                 <p className="text-2xl font-semibold">
//                   {books.length}
//                 </p>
//                 <p className="text-xs text-[#899084]">
//                   Books in collection
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         <LibraryStats
//   totalBooks={books.length}
//   savedBooks={0}
//   completedBooks={0}
//   currentlyReading={0}
// />

//         {/* FEATURED BOOK */}
//         {/* <section className="mb-16">
//           <div className="mb-5 flex items-center justify-between">
//             <div>
//               <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B45]">
//                 Editor's selection
//               </p>
//               <h2 className="mt-2 text-2xl font-semibold">
//                 Featured Book
//               </h2>
//             </div>

//             <Sparkles className="text-[#A77B45]" size={22} />
//           </div>

//           {featuredBook && (
//             <div className="relative overflow-hidden rounded-[28px] bg-[#203B30] p-7 text-white md:p-12">
//               <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />
//               <div className="absolute -right-8 -top-12 h-60 w-60 rounded-full border border-white/10" />

//               <div className="relative grid items-center gap-10 md:grid-cols-[1fr_260px]">
//                 <div className="max-w-xl">
//                   <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E6C99F]">
//                     <Sparkles size={13} />
//                     Handpicked for you
//                   </span>

//                   <h3 className="mt-7 text-3xl font-semibold leading-tight md:text-5xl">
//                     {featuredBook.title}
//                   </h3>

//                   <p className="mt-3 text-sm text-white/60">
//                     By {featuredBook.author}
//                   </p>

//                   <p className="mt-6 max-w-md text-sm leading-7 text-white/75">
//                     {featuredBook.description}
//                   </p>

//                   <div className="mt-8 flex flex-wrap items-center gap-4">
//                     <Link
//                       href={`/books/${featuredBook.id}`}
//                       className="inline-flex items-center gap-3 rounded-full bg-[#E8D6B8] px-6 py-3 text-sm font-semibold text-[#203B30] transition hover:bg-white"
//                     >
//                       Explore this book
//                       <ArrowRight size={16} />
//                     </Link>

//                     <span className="text-xs text-white/50">
//                       {featuredBook.category}
//                     </span>
//                   </div>
//                 </div>

//                 <Link
//                   href={`/books/${featuredBook.id}`}
//                   className="mx-auto block w-44 rotate-2 transition duration-500 hover:rotate-0 md:w-56"
//                 >
//                   <img
//                     src={featuredBook.cover}
//                     alt={featuredBook.title}
//                     className="aspect-[3/4] w-full rounded-lg object-cover shadow-2xl shadow-black/40"
//                   />
//                 </Link>
//               </div>
//             </div>
//           )}
//         </section> */}


        
// {/* ROTATING FEATURED BOOKS */}

// {/* FEATURED BOOK CAROUSEL */}

// {/* FEATURED BOOK CAROUSEL */}
// <section className="mb-16">
//   <div className="mb-8 flex items-end justify-between">
//     <div>
//       <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B45]">
//         <Sparkles size={15} />
//         Editor's selection
//       </div>

//       <h2 className="text-2xl font-semibold md:text-3xl">
//         Featured Books
//       </h2>

//       <p className="mt-2 text-sm text-[#899084]">
//         A few exceptional reads worth discovering.
//       </p>
//     </div>

//     <span className="hidden text-xs text-[#899084] sm:block">
//       {String(featuredIndex + 1).padStart(2, "0")} /{" "}
//       {String(featuredBooks.length).padStart(2, "0")}
//     </span>
//   </div>

//   {featuredBooks.length > 0 && (
//     <div className="overflow-hidden rounded-[28px] border border-[#E8E5DC] bg-white px-4 py-8 sm:px-8 md:py-10">

//       {/* BOOK CARDS */}
//       <div className="mx-auto grid max-w-4xl grid-cols-3 items-center gap-2 sm:gap-6">

//         {[-1, 0, 1].map((offset) => {
//           const book = getFeaturedAt(offset);
//           const isActive = offset === 0;

//           return (
//             <div
//               key={book.id}
//               className={`min-w-0 text-center transition-all duration-500 ${
//                 isActive
//                   ? "scale-100 opacity-100"
//                   : "scale-[0.88] opacity-55"
//               }`}
//             >
//               <button
//                 onClick={() => {
//                   const index = featuredBooks.findIndex(
//                     (item) => item.id === book.id
//                   );
//                   setFeaturedIndex(index);
//                 }}
//                 aria-label={`Feature ${book.title}`}
//                 aria-pressed={isActive}
//                 className="mx-auto block w-full max-w-[190px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A77B45] focus-visible:ring-offset-4"
//               >
//                 <div
//                   className={`relative mx-auto aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#F0EEE7] p-2 transition-all duration-500 ${
//                     isActive
//                       ? "shadow-xl shadow-[#203B30]/20 ring-2 ring-[#A77B45] ring-offset-4"
//                       : "shadow-md"
//                   }`}
//                 >
//                   <img
//                     src={book.cover}
//                     alt={book.title}
//                     className="h-full w-full rounded-lg object-cover"
//                   />

//                   {isActive && (
//                     <span className="absolute left-2 top-2 rounded-full bg-[#203B30] px-2 py-1 text-[8px] font-semibold uppercase tracking-wider text-white sm:left-3 sm:top-3 sm:px-3 sm:text-[9px]">
//                       Featured
//                     </span>
//                   )}
//                 </div>
//               </button>

//               <div className="mx-auto mt-5 max-w-[190px]">
//                 <h3
//                   className={`line-clamp-2 text-xs sm:text-sm ${
//                     isActive
//                       ? "font-bold text-[#203B30]"
//                       : "font-medium text-[#718078]"
//                   }`}
//                 >
//                   {book.title}
//                 </h3>

//                 <p className="mt-1 line-clamp-1 text-[10px] text-[#899084] sm:text-xs">
//                   {book.author}
//                 </p>

//                 {isActive && (
//                   <Link
//                     href={`/books/${book.id}`}
//                     className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold text-[#A77B45] transition hover:text-[#203B30] sm:text-xs"
//                   >
//                     Explore book
//                     <ArrowRight size={13} />
//                   </Link>
//                 )}
//               </div>
//             </div>
//           );
//         })}

//       </div>

      

//       {/* CAROUSEL CONTROLS */}
//       <div className="mt-10 flex items-center justify-center gap-5">

//         <button
//           onClick={() =>
//             setFeaturedIndex(
//               (current) =>
//                 (current - 1 + featuredBooks.length) % featuredBooks.length
//             )
//           }
//           aria-label="Previous featured book"
//           className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E1D8] text-[#203B30] transition hover:border-[#203B30] hover:bg-[#203B30] hover:text-white"
//         >
//           <ChevronLeft size={19} />
//         </button>

//         <div className="flex items-center gap-2">
//           {featuredBooks.map((book, index) => (
//             <button
//               key={book.id}
//               onClick={() => setFeaturedIndex(index)}
//               aria-label={`Go to ${book.title}`}
//               className={`h-2 rounded-full transition-all duration-300 ${
//                 featuredIndex === index
//                   ? "w-7 bg-[#203B30]"
//                   : "w-2 bg-[#D8DCD4] hover:bg-[#A77B45]"
//               }`}
//             />
//           ))}
//         </div>

//         <button
//           onClick={() =>
//             setFeaturedIndex(
//               (current) => (current + 1) % featuredBooks.length
//             )
//           }
//           aria-label="Next featured book"
//           className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E1D8] text-[#203B30] transition hover:border-[#203B30] hover:bg-[#203B30] hover:text-white"
//         >
//           <ChevronRight size={19} />
//         </button>

//       </div>
//     </div>
//   )}
// </section>




//         {/* CURATED SHELVES */}
//         {/* <section className="mb-16">
//           <div className="mb-7">
//             <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B45]">
//               Find your interest
//             </p>
//             <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
//               Explore curated shelves
//             </h2>
//             <p className="mt-2 text-sm text-[#899084]">
//               Collections organised around ideas that matter.
//             </p>
//           </div>

//           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//             {shelfConfig.map((shelf) => {
//               const Icon = shelf.icon;
//               const count = getCategoryCount(shelf.category);

//               return (
//                 <button
//                   key={shelf.title}
//                   onClick={() => {
//                     setSelectedCategory(shelf.category);
//                     setSearch("");
//                     document.getElementById("all-books")?.scrollIntoView({
//                       behavior: "smooth",
//                     });
//                   }}
//                   className="group rounded-2xl border border-[#E8E5DC] bg-white p-6 text-left transition hover:-translate-y-1 hover:border-[#B8C5B8] hover:shadow-lg hover:shadow-[#203B30]/5"
//                 >
//                   <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF1EB] text-[#315443] transition group-hover:bg-[#203B30] group-hover:text-white">
//                     <Icon size={22} />
//                   </div>

//                   <h3 className="mt-5 font-semibold">
//                     {shelf.title}
//                   </h3>

//                   <p className="mt-2 min-h-10 text-xs leading-5 text-[#899084]">
//                     {shelf.description}
//                   </p>

//                   <div className="mt-5 flex items-center justify-between border-t border-[#F0EEE7] pt-4">
//                     <span className="text-xs text-[#899084]">
//                       {count} {count === 1 ? "book" : "books"}
//                     </span>
//                     <ArrowRight
//                       size={16}
//                       className="text-[#A77B45] transition group-hover:translate-x-1"
//                     />
//                   </div>
//                 </button>
//               );
//             })}
//           </div>
//         </section> */}

        
// {/* CURATED COLLECTIONS */}
// <section className="mb-16">
//   <div className="mb-7 flex items-end justify-between">
//     <div>
//       <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B45]">
//         Collections for every curiosity
//       </p>

//       <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
//         Explore curated shelves
//       </h2>

//       <p className="mt-2 text-sm text-[#899084]">
//         Discover books grouped around ideas and interests.
//       </p>
//     </div>
//   </div>

//   <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//     {[
//       {
//         title: "Money & Mindset",
//         description: "Understand wealth, money habits and financial thinking.",
//         category: "Finance",
//         number: "01",
//       },
//       {
//         title: "Personal Growth",
//         description: "Build better habits and become your best self.",
//         category: "Personal Growth",
//         number: "02",
//       },
//       {
//         title: "Focus & Productivity",
//         description: "Improve concentration and make your time count.",
//         category: "Productivity",
//         number: "03",
//       },
//       {
//         title: "Stories & Classics",
//         description: "Explore timeless stories and unforgettable characters.",
//         category: "Fiction",
//         number: "04",
//       },
//     ].map((shelf) => {
//       const shelfBooks = books.filter(
//         (book) => book.category === shelf.category
//       );

//       return (
//         <BookshelfCard
//           key={shelf.number}
//           title={shelf.title}
//           description={shelf.description}
//           category={shelf.category}
//           count={shelfBooks.length}
//           covers={shelfBooks.map((book) => book.cover)}
//           number={shelf.number}
//         />
//       );
//     })}
//   </div>
// </section>



//         {/* POPULAR BOOKS */}
//         {/* <section className="mb-16">
//           <div className="mb-7 flex items-end justify-between">
//             <div>
//               <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B45]">
//                 Reader favourites
//               </p>
//               <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
//                 Popular in BookNest
//               </h2>
//             </div>

//             <TrendingUp className="text-[#A77B45]" size={23} />
//           </div>

//           <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
//             {popularBooks.slice(0, 4).map((book) => (
//               <Link
//                 key={book.id}
//                 href={`/books/${book.id}`}
//                 className="group"
//               >
//                 <div className="overflow-hidden rounded-2xl bg-[#F0EEE7] p-3">
//                   <img
//                     src={book.cover}
//                     alt={book.title}
//                     className="aspect-[3/4] w-full rounded-xl object-cover shadow-md transition duration-500 group-hover:scale-[1.03]"
//                   />
//                 </div>

//                 <h3 className="mt-4 line-clamp-1 text-sm font-semibold group-hover:text-[#A77B45]">
//                   {book.title}
//                 </h3>

//                 <p className="mt-1 text-xs text-[#899084]">
//                   {book.author}
//                 </p>

//                 <p className="mt-2 text-[10px] uppercase tracking-wider text-[#A77B45]">
//                   {book.category}
//                 </p>
//               </Link>
//             ))}
//           </div>
//         </section> */}
//         {/* <CategoryCollections books={books} /> */}

//         <PopularBooks
//   books={books.filter((book) => book.popular)}

  
// />
// <RecentlyAdded
//   books={[...books].reverse()}
// />

// <LibraryStats
//   totalBooks={books.length}
//   savedBooks={isLoaded ? savedCount : 0}
//   completedBooks={0}
//   currentlyReading={0}
// />

//         {/* ALL BOOKS */}
//         <section id="all-books" className="scroll-mt-8">
//           <div className="mb-7">
//             <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B45]">
//               The complete collection
//             </p>

//             <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
//               <div>
//                 <h2 className="text-2xl font-semibold md:text-3xl">
//                   Explore all books
//                 </h2>
//                 <p className="mt-2 text-sm text-[#899084]">
//                   Find your next favourite read.
//                 </p>
//               </div>

//               <span className="text-xs text-[#899084]">
//                 {filteredBooks.length} books available
//               </span>
//             </div>
//           </div>

//           {/* SEARCH */}
//           <div className="relative mb-6">
//             <Search
//               size={19}
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899084]"
//             />

//             <input
//               type="text"
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               placeholder="Search by book, author or category..."
//               className="h-13 w-full rounded-xl border border-[#E3E1D8] bg-white pl-12 pr-12 text-sm outline-none focus:border-[#557363]"
//             />

//             {search && (
//               <button
//                 onClick={() => setSearch("")}
//                 className="absolute right-4 top-1/2 -translate-y-1/2 text-[#899084]"
//                 aria-label="Clear search"
//               >
//                 <X size={17} />
//               </button>
//             )}
//           </div>

//           {/* CATEGORY FILTER */}
//           <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
//             {categories.map((category) => (
//               <button
//                 key={category}
//                 onClick={() => setSelectedCategory(category)}
//                 className={`shrink-0 rounded-full px-5 py-2.5 text-xs font-semibold transition ${
//                   selectedCategory === category
//                     ? "bg-[#203B30] text-white"
//                     : "border border-[#E3E1D8] bg-white text-[#718078] hover:border-[#557363]"
//                 }`}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>
          
          
//           {/* BOOK GRID */}
//           {filteredBooks.length > 0 ? (
//             <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
//               {filteredBooks.map((book) => (
//                 <Link
//                   key={book.id}
//                   href={`/books/${book.id}`}
//                   className="group"
//                 >
//                   <div className="relative overflow-hidden rounded-2xl bg-[#F0EEE7] p-3">
//                     <img
//                       src={book.cover}
//                       alt={book.title}
//                       loading="lazy"
//                       className="aspect-[3/4] w-full rounded-xl object-cover shadow-md transition duration-500 group-hover:scale-[1.04]"
//                     />

//                     <span className="absolute left-5 top-5 rounded-full bg-[#FAF9F5]/95 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#557363]">
//                       {book.category}
//                     </span>
//                   </div>

//                   <h3 className="mt-4 line-clamp-1 text-sm font-semibold group-hover:text-[#A77B45]">
//                     {book.title}
//                   </h3>

//                   <p className="mt-1 text-xs text-[#899084]">
//                     {book.author}
//                   </p>
//                 </Link>
//               ))}
//             </div>
//           ) : (
//             <div className="rounded-2xl border border-dashed border-[#D9DED5] bg-white px-5 py-16 text-center">
//               <Search className="mx-auto mb-4 text-[#899084]" size={30} />
//               <h3 className="text-lg font-semibold">No books found</h3>
//               <p className="mt-2 text-sm text-[#899084]">
//                 Try another search or category.
//               </p>
//               <button
//                 onClick={() => {
//                   setSearch("");
//                   setSelectedCategory("All Books");
//                 }}
//                 className="mt-5 text-sm font-semibold text-[#A77B45]"
//               >
//                 Clear filters
//               </button>
//             </div>
//           )}
//         </section>

//         {/* BOTTOM MESSAGE */}
//         <section className="mt-20 rounded-3xl border border-[#E8E5DC] bg-white px-6 py-10 text-center md:py-14">
//           <Sparkles className="mx-auto mb-4 text-[#A77B45]" size={25} />

//           <h2 className="font-serif text-2xl italic md:text-3xl">
//             Every book opens a new perspective.
//           </h2>

//           <p className="mx-auto mt-3 max-w-lg text-sm leading-6 text-[#899084]">
//             Take your time, follow your curiosity and discover
//             something worth remembering.
//           </p>
//         </section>

//       </div>
//     </main>
//   );
// }






// "use client";

// import { useEffect, useMemo, useState,useRef } from "react";
// import Link from "next/link";
// import Image from "next/image";
// // import { useRef, useState } from "react";
// // import { ChevronLeft, ChevronRight } from "lucide-react";
// import {
//   Search,
//   SlidersHorizontal,
//   BookOpen,
//   ArrowRight,
//   ChevronRight,
//   ChevronLeft,
//   Bookmark,
//   Sparkles,
//   LibraryBig,
//   X,
//   Loader2,
//   AlertCircle,
//   BookMarked,
// } from "lucide-react";

// type Book = {
//   _id?: string;
//   bookId: string;
//   title: string;
//   author?: string;
//   description?: string;
//   category?: string;
//   format?: string;
//   coverUrl?: string;
//   coverStorageKey?: string;
//   createdAt?: string | null;
//   isPublished?: boolean;
//   featured?: boolean;
//   popular?: boolean;
// };

// const DEFAULT_CATEGORIES = [
//   "All Books",
//   "Fiction",
//   "Business",
//   "Finance",
//   "Self-Help",
//   "Personal Growth",
//   "Technology",
//   "Biography",
//   "Psychology",
//   "Education",
//   "Classic",
//   "History",
// ];

// type SortOption = "newest" | "oldest" | "az" | "za";

// function getCoverUrl(book: Book) {
//   if (book.coverUrl) return book.coverUrl;

//   if (book.coverStorageKey && book.bookId) {
//     return `/api/books/${encodeURIComponent(book.bookId)}/cover`;
//   }

//   return null;
// }

// function BookCover({
//   book,
//   className = "",
// }: {
//   book: Book;
//   className?: string;
// }) {
//   const [imageError, setImageError] = useState(false);
//   const coverUrl = getCoverUrl(book);

//   return (
//     <div
//       className={`relative flex aspect-[2/3] items-center justify-center overflow-hidden rounded-xl bg-[#E9E9DF] ${className}`}
//     >
//       {coverUrl && !imageError ? (
//         <Image
//           src={coverUrl}
//           alt={`${book.title} cover`}
//           fill
//           sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 180px"
//           className="object-cover transition-transform duration-500 group-hover:scale-105"
//           onError={() => setImageError(true)}
//           unoptimized
//         />
//       ) : (
//         <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4 text-center">
//           <BookOpen className="h-10 w-10 text-[#66816E]" />
//           <span className="line-clamp-3 text-sm font-semibold text-[#244638]">
//             {book.title}
//           </span>
//         </div>
//       )}

//       {book.format && (
//         <span className="absolute left-2 top-2 rounded-md bg-white/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-[#244638] shadow-sm">
//           {book.format}
//         </span>
//       )}
//     </div>
//   );
// }

// function SectionHeading({
//   title,
//   description,
//   href,
// }: {
//   title: string;
//   description?: string;
//   href?: string;
// }) {
//   return (
//     <div className="mb-5 flex items-end justify-between gap-4">
//       <div>
//         <h2 className="text-xl font-semibold tracking-tight text-[#244638] sm:text-2xl">
//           {title}
//         </h2>
//         {description && (
//           <p className="mt-1 text-sm text-[#778078]">{description}</p>
//         )}
//       </div>

//       {href && (
//         <Link
//           href={href}
//           className="flex shrink-0 items-center gap-1 text-sm font-semibold text-[#52715C] transition hover:text-[#244638]"
//         >
//           View all <ArrowRight size={15} />
//         </Link>
//       )}
//     </div>
//   );
// }

// function BookCard({
//   book,
//   saved,
//   onToggleSave,
// }: {
//   book: Book;
//   saved: boolean;
//   onToggleSave: (book: Book) => void;
// }) {
//   return (
//     <article className="group min-w-0">
//       <Link href={`/books/${encodeURIComponent(book.bookId)}`}>
//         <BookCover book={book} className="shadow-sm transition-shadow group-hover:shadow-lg" />

//         <div className="mt-3">
//           <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-[#244638] transition group-hover:text-[#A86D42]">
//             {book.title}
//           </h3>
//           <p className="mt-1 truncate text-xs text-[#838B82]">
//             {book.author || "Unknown author"}
//           </p>
//           {book.category && (
//             <p className="mt-2 truncate text-[10px] font-medium uppercase tracking-wider text-[#A17B5B]">
//               {book.category}
//             </p>
//           )}
//         </div>
//       </Link>

//       <div className="mt-3 flex items-center gap-2">
//         <Link
//           href={`/read/${encodeURIComponent(book.bookId)}`}
//           className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#244638] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#365D49]"
//         >
//           <BookOpen size={13} />
//           Read
//         </Link>

//         <button
//           type="button"
//           onClick={() => onToggleSave(book)}
//           aria-label={saved ? "Remove from saved books" : "Save book"}
//           title={saved ? "Remove from saved books" : "Save book"}
//           className={`rounded-lg border p-2 transition ${
//             saved
//               ? "border-[#244638] bg-[#E9EEE7] text-[#244638]"
//               : "border-[#E5E5DC] bg-white text-[#778078] hover:border-[#244638] hover:text-[#244638]"
//           }`}
//         >
//           <Bookmark size={15} fill={saved ? "currentColor" : "none"} />
//         </button>
//       </div>
//     </article>
//   );
// }

// export default function LibraryPage() {
//   const [books, setBooks] = useState<Book[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [search, setSearch] = useState("");
//   const [activeCategory, setActiveCategory] = useState("All Books");
//   const [format, setFormat] = useState("All Formats");
//   const [sort, setSort] = useState<SortOption>("newest");

//   const [savedBooks, setSavedBooks] = useState<string[]>([]);

//   useEffect(() => {
//     const loadBooks = async () => {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch("/api/books", {
//           cache: "no-store",
//         });

//         const data = await response.json();

//         if (!response.ok || !data.success) {
//           throw new Error(data.message || "Unable to load books.");
//         }

//         setBooks(Array.isArray(data.books) ? data.books : []);
//       } catch (err) {
//         console.error("Library books error:", err);
//         setError(
//           err instanceof Error ? err.message : "Something went wrong."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadBooks();

//     try {
//       const stored = localStorage.getItem("booknest-saved-books");
//       if (stored) {
//         const parsed = JSON.parse(stored);
//         if (Array.isArray(parsed)) {
//           setSavedBooks(
//             parsed.map((item) =>
//               typeof item === "string" ? item : item.bookId
//             ).filter(Boolean)
//           );
//         }
//       }
//     } catch (err) {
//       console.error("Unable to load saved books:", err);
//     }
//   }, []);

//   const categories = useMemo(() => {
//     const dynamicCategories = books
//       .map((book) => book.category?.trim())
//       .filter((category): category is string => Boolean(category));

//     const unique = new Map<string, string>();

//     [...DEFAULT_CATEGORIES.slice(1), ...dynamicCategories].forEach(
//       (category) => {
//         const key = category.toLowerCase();
//         if (!unique.has(key)) unique.set(key, category);
//       }
//     );

//     return ["All Books", ...Array.from(unique.values())];
//   }, [books]);

//   const filteredBooks = useMemo(() => {
//     let result = [...books];

//     if (search.trim()) {
//       const query = search.toLowerCase().trim();

//       result = result.filter((book) =>
//         [
//           book.title,
//           book.author,
//           book.description,
//           book.category,
//         ].some((value) => value?.toLowerCase().includes(query))
//       );
//     }

//     if (activeCategory !== "All Books") {
//       result = result.filter(
//         (book) =>
//           book.category?.toLowerCase() === activeCategory.toLowerCase()
//       );
//     }

//     if (format !== "All Formats") {
//       result = result.filter(
//         (book) => book.format?.toLowerCase() === format.toLowerCase()
//       );
//     }

//     result.sort((a, b) => {
//       switch (sort) {
//         case "oldest":
//           return (
//             new Date(a.createdAt || 0).getTime() -
//             new Date(b.createdAt || 0).getTime()
//           );
//         case "az":
//           return a.title.localeCompare(b.title);
//         case "za":
//           return b.title.localeCompare(a.title);
//         case "newest":
//         default:
//           return (
//             new Date(b.createdAt || 0).getTime() -
//             new Date(a.createdAt || 0).getTime()
//           );
//       }
//     });

//     return result;
//   }, [books, search, activeCategory, format, sort]);

//   const featuredBooks = books.filter((book) => book.featured);
//   const popularBooks = books.filter((book) => book.popular);

//   const recentlyAdded = useMemo(() => {
//     return [...books]
//       .sort(
//         (a, b) =>
//           new Date(b.createdAt || 0).getTime() -
//           new Date(a.createdAt || 0).getTime()
//       )
//       .slice(0, 6);
//   }, [books]);

//   const toggleSave = (book: Book) => {
//     const exists = savedBooks.includes(book.bookId);

//     const updated = exists
//       ? savedBooks.filter((id) => id !== book.bookId)
//       : [...savedBooks, book.bookId];

//     setSavedBooks(updated);

//     try {
//       localStorage.setItem("booknest-saved-books", JSON.stringify(updated));
//     } catch (err) {
//       console.error("Unable to save book:", err);
//     }
//   };

//   const clearFilters = () => {
//     setSearch("");
//     setActiveCategory("All Books");
//     setFormat("All Formats");
//     setSort("newest");
//   };

//   // Inside your component:
// const categoryScrollRef = useRef<HTMLDivElement>(null);

// const scrollCategories = (direction: "left" | "right") => {
//   if (!categoryScrollRef.current) return;

//   categoryScrollRef.current.scrollBy({
//     left: direction === "left" ? -250 : 250,
//     behavior: "smooth",
//   });
// };


//   return (
//     <main className="min-h-screen bg-[#F8F8F3] text-[#244638]">
//       {/* Library Hero */}
//       <section className="border-b border-[#E9E9DF] bg-[#F2F2E9]">
//         <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
//           <div className="grid items-center gap-8 md:grid-cols-[1.15fr_0.85fr]">
//             <div>
//               <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DCE3D8] bg-white/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#52715C]">
//                 <LibraryBig size={14} />
//                 The Book Collection
//               </div>

//               <h1 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
//                 Find your next{" "}
//                 <span className="font-serif italic text-[#B77B4D]">
//                   great read.
//                 </span>
//               </h1>

//               <p className="mt-5 max-w-lg text-sm leading-7 text-[#737D73] sm:text-base">
//                 Explore a collection of ideas, knowledge, stories and
//                 inspiration. Your next favourite book is waiting here.
//               </p>

//               <div className="mt-7 flex max-w-xl items-center gap-3 rounded-xl border border-[#E5E5DA] bg-white px-4 py-3.5 shadow-sm focus-within:border-[#8AA08D]">
//                 <Search className="shrink-0 text-[#8A968A]" size={19} />
//                 <input
//                   type="search"
//                   value={search}
//                   onChange={(e) => {
//                     setSearch(e.target.value);
//                     setActiveCategory("All Books");
//                   }}
//                   placeholder="Search books, authors, topics..."
//                   className="w-full bg-transparent text-sm text-[#244638] outline-none placeholder:text-[#A3AAA0]"
//                 />
//                 {search && (
//                   <button
//                     onClick={() => setSearch("")}
//                     aria-label="Clear search"
//                     className="text-[#8A968A] hover:text-[#244638]"
//                   >
//                     <X size={17} />
//                   </button>
//                 )}
//               </div>

//               <div className="mt-5 flex flex-wrap gap-5 text-xs text-[#788477]">
//                 <span className="flex items-center gap-1.5">
//                   <BookOpen size={14} /> {books.length} Books
//                 </span>
//                 <span className="flex items-center gap-1.5">
//                   <Bookmark size={14} /> {savedBooks.length} Saved
//                 </span>
//                 <span className="flex items-center gap-1.5">
//                   <Sparkles size={14} /> Discover something new
//                 </span>
//               </div>
//             </div>

//             <div className="relative hidden h-[300px] items-center justify-center md:flex lg:h-[350px]">
//               <div className="absolute h-64 w-64 rounded-full bg-[#E3E8DB] blur-2xl" />
//               <div className="relative flex -rotate-6 items-center gap-3">
//                 <div className="w-32 rotate-[-10deg] rounded-lg shadow-xl">
//                   <div className="aspect-[2/3] overflow-hidden rounded-lg">
//                     <div className="flex h-full items-center justify-center bg-[#C7D2BE] p-4 text-center font-serif text-2xl font-bold text-[#244638]">
//                       The Art of Reading
//                     </div>
//                   </div>
//                 </div>
//                 <div className="z-10 w-36 translate-y-[-15px] rounded-lg shadow-2xl">
//                   <div className="flex aspect-[2/3] items-center justify-center rounded-lg bg-[#244638] p-4 text-center font-serif text-2xl font-bold text-[#F2F2E9]">
//                     Stories That Stay
//                   </div>
//                 </div>
//                 <div className="w-32 rotate-[10deg] rounded-lg shadow-xl">
//                   <div className="flex aspect-[2/3] items-center justify-center rounded-lg bg-[#C58C62] p-4 text-center font-serif text-xl font-bold text-white">
//                     A World of Ideas
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
//         {/* Categories */}
//         {/* <section>
//           <SectionHeading
//             title="Browse Categories"
//             description="Explore books based on what interests you."
//           />

//           <div className="flex gap-2 overflow-x-auto pb-2">
//             {categories.map((category) => (
//               <button
//                 key={category}
//                 onClick={() => setActiveCategory(category)}
//                 className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
//                   activeCategory === category
//                     ? "border-[#244638] bg-[#244638] text-white"
//                     : "border-[#E4E5DA] bg-white text-[#647367] hover:border-[#244638] hover:text-[#244638]"
//                 }`}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>
//         </section> */}
        






// <section>
//   <SectionHeading
//     title="Browse Categories"
//     description="Explore books based on what interests you."
//   />

//   {/* Category Slider */}
//   <div
//     ref={categoryScrollRef}
//     className="mt-5 flex gap-2 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
//   >
//     {categories.map((category) => (
//       <button
//         key={category}
//         type="button"
//         onClick={() => setActiveCategory(category)}
//         className={`shrink-0 rounded-full border px-5 py-2.5 text-xs font-semibold transition ${
//           activeCategory === category
//             ? "border-[#244638] bg-[#244638] text-white"
//             : "border-[#E4E5DA] bg-white text-[#647367] hover:border-[#244638] hover:text-[#244638]"
//         }`}
//       >
//         {category}
//       </button>
//     ))}
//   </div>

//   {/* Bottom Navigation Arrows */}
//   <div className="mt-3 flex items-center justify-between">

//     <button
//       type="button"
//       onClick={() => scrollCategories("left")}
//       aria-label="Previous categories"
//       className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E5DA] bg-white text-[#244638] transition hover:bg-[#244638] hover:text-white"
//     >
//       <ChevronLeft size={18} />
//     </button>

//     <button
//       type="button"
//       onClick={() => scrollCategories("right")}
//       aria-label="Next categories"
//       className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E5DA] bg-white text-[#244638] transition hover:bg-[#244638] hover:text-white"
//     >
//       <ChevronRight size={18} />
//     </button>

//   </div>
// </section>



//         {/* Featured Books */}
//         {!loading && featuredBooks.length > 0 && (
//           <section>
//             <SectionHeading
//               title="Featured Collection"
//               description="Handpicked reads worth your time."
//             />

//             <div className="grid gap-6 overflow-hidden rounded-2xl bg-[#E9EEE7] p-5 sm:p-7 md:grid-cols-[1fr_1.5fr] md:items-center">
//               <div className="flex items-center justify-center gap-4">
//                 {featuredBooks.slice(0, 2).map((book) => (
//                   <Link
//                     key={book.bookId}
//                     href={`/books/${encodeURIComponent(book.bookId)}`}
//                     className="w-28 transition hover:-translate-y-1 sm:w-36"
//                   >
//                     <BookCover book={book} className="shadow-lg" />
//                   </Link>
//                 ))}
//               </div>

//               <div className="py-2">
//                 <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-[#9A744F]">
//                   <Sparkles size={13} /> Editor's selection
//                 </span>

//                 <h2 className="mt-3 text-2xl font-semibold tracking-tight text-[#244638] sm:text-3xl">
//                   Stories and ideas that inspire.
//                 </h2>

//                 <p className="mt-3 max-w-md text-sm leading-6 text-[#69796C]">
//                   Explore our handpicked collection of books selected to
//                   inform, inspire and expand your perspective.
//                 </p>

//                 <button
//                   onClick={() => {
//                     setActiveCategory("All Books");
//                     setSearch("");
//                     document
//                       .getElementById("all-books")
//                       ?.scrollIntoView({ behavior: "smooth" });
//                   }}
//                   className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#244638] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#365D49]"
//                 >
//                   Explore Collection <ArrowRight size={16} />
//                 </button>
//               </div>
//             </div>
//           </section>
//         )}

//         {/* Recently Added */}
//         {!loading && !search && activeCategory === "All Books" && recentlyAdded.length > 0 && (
//           <section>
//             <SectionHeading
//               title="Recently Added"
//               description="The latest additions to our collection."
//               href="#all-books"
//             />

//             <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6">
//               {recentlyAdded.map((book) => (
//                 <BookCard
//                   key={book.bookId}
//                   book={book}
//                   saved={savedBooks.includes(book.bookId)}
//                   onToggleSave={toggleSave}
//                 />
//               ))}
//             </div>
//           </section>
//         )}

//         {/* Popular Books */}
//         {!loading && !search && activeCategory === "All Books" && popularBooks.length > 0 && (
//           <section>
//             <SectionHeading
//               title="Popular Reads"
//               description="Books selected by our community."
//             />

//             <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-6">
//               {popularBooks.slice(0, 6).map((book) => (
//                 <BookCard
//                   key={book.bookId}
//                   book={book}
//                   saved={savedBooks.includes(book.bookId)}
//                   onToggleSave={toggleSave}
//                 />
//               ))}
//             </div>
//           </section>
//         )}

//         {/* All Books */}
//         <section id="all-books" className="scroll-mt-8">
//           <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
//             <div>
//               <h2 className="text-xl font-semibold tracking-tight text-[#244638] sm:text-2xl">
//                 {search || activeCategory !== "All Books"
//                   ? "Search Results"
//                   : "Explore All Books"}
//               </h2>
//               <p className="mt-1 text-sm text-[#838B82]">
//                 {loading
//                   ? "Loading books..."
//                   : `${filteredBooks.length} books available`}
//               </p>
//             </div>

//             <div className="flex flex-wrap items-center gap-2">
//               <div className="flex items-center gap-2 rounded-lg border border-[#E5E5DC] bg-white px-3 py-2">
//                 <SlidersHorizontal size={15} className="text-[#718071]" />
//                 <select
//                   value={format}
//                   onChange={(e) => setFormat(e.target.value)}
//                   className="bg-transparent text-xs font-medium text-[#526458] outline-none"
//                 >
//                   <option>All Formats</option>
//                   <option value="PDF">PDF</option>
//                   <option value="EPUB">EPUB</option>
//                 </select>
//               </div>

//               <select
//                 value={sort}
//                 onChange={(e) => setSort(e.target.value as SortOption)}
//                 className="rounded-lg border border-[#E5E5DC] bg-white px-3 py-2 text-xs font-medium text-[#526458] outline-none"
//               >
//                 <option value="newest">Newest First</option>
//                 <option value="oldest">Oldest First</option>
//                 <option value="az">A - Z</option>
//                 <option value="za">Z - A</option>
//               </select>
//             </div>
//           </div>

//           {/* Loading */}
//           {loading && (
//             <div className="flex min-h-64 items-center justify-center">
//               <div className="flex flex-col items-center gap-3 text-[#66816E]">
//                 <Loader2 className="h-8 w-8 animate-spin" />
//                 <p className="text-sm">Loading your library...</p>
//               </div>
//             </div>
//           )}

//           {/* Error */}
//           {!loading && error && (
//             <div className="rounded-2xl border border-red-100 bg-red-50 p-8 text-center">
//               <AlertCircle className="mx-auto h-8 w-8 text-red-500" />
//               <h3 className="mt-3 font-semibold text-red-800">
//                 Unable to load books
//               </h3>
//               <p className="mt-2 text-sm text-red-600">{error}</p>
//               <button
//                 onClick={() => window.location.reload()}
//                 className="mt-4 rounded-lg bg-[#244638] px-5 py-2.5 text-sm font-semibold text-white"
//               >
//                 Try Again
//               </button>
//             </div>
//           )}

//           {/* Empty State */}
//           {!loading && !error && filteredBooks.length === 0 && (
//             <div className="rounded-2xl border border-dashed border-[#D9DED3] bg-white px-5 py-16 text-center">
//               <BookMarked className="mx-auto h-10 w-10 text-[#9AA897]" />
//               <h3 className="mt-4 text-lg font-semibold text-[#244638]">
//                 No books found
//               </h3>
//               <p className="mt-2 text-sm text-[#838B82]">
//                 Try another search or change your filters.
//               </p>
//               <button
//                 onClick={clearFilters}
//                 className="mt-5 rounded-lg bg-[#244638] px-5 py-2.5 text-sm font-semibold text-white"
//               >
//                 Clear Filters
//               </button>
//             </div>
//           )}

//           {/* Book Grid */}
//           {!loading && !error && filteredBooks.length > 0 && (
//             <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5 xl:grid-cols-6">
//               {filteredBooks.map((book) => (
//                 <BookCard
//                   key={book.bookId}
//                   book={book}
//                   saved={savedBooks.includes(book.bookId)}
//                   onToggleSave={toggleSave}
//                 />
//               ))}
//             </div>
//           )}
//         </section>

//         {/* Bottom CTA */}
//         <section className="overflow-hidden rounded-2xl bg-[#244638] px-6 py-10 text-center text-white sm:px-10 sm:py-14">
//           <div className="mx-auto max-w-xl">
//             <Sparkles className="mx-auto h-7 w-7 text-[#D6AA7E]" />
//             <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
//               Every book opens a new world.
//             </h2>
//             <p className="mt-3 text-sm leading-6 text-[#D0DCD1]">
//               Take a moment, find a story, learn something new and make
//               reading part of your everyday life.
//             </p>
//             <button
//               onClick={() => {
//                 document
//                   .getElementById("all-books")
//                   ?.scrollIntoView({ behavior: "smooth" });
//               }}
//               className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#F2F2E9] px-6 py-3 text-sm font-semibold text-[#244638] transition hover:bg-white"
//             >
//               Explore the Library <ArrowRight size={16} />
//             </button>
//           </div>
//         </section>
//       </div>
//     </main>
//   );
// }





"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  Clock3,
  Trash2,
} from "lucide-react";

type Book = {
  bookId: string;
  title: string;
  author?: string;
  category?: string;
  format: "PDF" | "EPUB";
  coverStorageKey?: string;
  addedAt?: string;
};

type Progress = {
  bookId: string;
  currentPage: number;
  totalPages: number;
  progress: number;
  status: "reading" | "completed";
};

export default function LibraryPage() {
  const router = useRouter();

  const [books, setBooks] = useState<Book[]>([]);
  const [progress, setProgress] = useState<Progress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // async function loadLibrary() {
  //   try {
  //     setLoading(true);
  //     setError("");

  //     const [libraryResponse, progressResponse] = await Promise.all([
  //       fetch("/api/library", {
  //         credentials: "same-origin",
  //         cache: "no-store",
  //       }),
  //       fetch("/api/reading-progress", {
  //         credentials: "same-origin",
  //         cache: "no-store",
  //       }),
  //     ]);

  //     if (libraryResponse.status === 401 || progressResponse.status === 401) {
  //       router.replace("/login");
  //       return;
  //     }

  //     const libraryData = await libraryResponse.json();
  //     const progressData = await progressResponse.json();

  //     if (!libraryResponse.ok || !progressResponse.ok) {
  //       throw new Error("Unable to load your Library.");
  //     }

  //     setBooks(libraryData.books || []);
  //     setProgress(progressData.progress || []);
  //   } catch (err) {
  //     setError(
  //       err instanceof Error ? err.message : "Something went wrong."
  //     );
  //   } finally {
  //     setLoading(false);
  //   }
  // }




// async function loadLibrary() {
//   try {
//     setLoading(true);
//     setError("");

//     const [libraryResponse, progressResponse] = await Promise.all([
//       fetch("/api/library", {
//         credentials: "same-origin",
//         cache: "no-store",
//       }),
//       fetch("/api/reading-progress", {
//         credentials: "same-origin",
//         cache: "no-store",
//       }),
//     ]);

//     if (
//       libraryResponse.status === 401 ||
//       progressResponse.status === 401
//     ) {
//       router.replace("/login");
//       return;
//     }

//     async function readResponse(response: Response) {
//       const text = await response.text();

//       try {
//         return text ? JSON.parse(text) : {};
//       } catch {
//         throw new Error(
//           `Invalid API response (${response.status}).`
//         );
//       }
//     }

//     const libraryData = await readResponse(libraryResponse);
//     const progressData = await readResponse(progressResponse);

//     if (!libraryResponse.ok) {
//       throw new Error(
//         libraryData.message || "Unable to load your Library."
//       );
//     }

//     if (!progressResponse.ok) {
//       throw new Error(
//         progressData.message || "Unable to load reading progress."
//       );
//     }

//     setBooks(
//       Array.isArray(libraryData.books) ? libraryData.books : []
//     );

//     setProgress(
//       Array.isArray(progressData.progress)
//         ? progressData.progress
//         : []
//     );
//   } catch (err) {
//     setError(
//       err instanceof Error ? err.message : "Something went wrong."
//     );
//   } finally {
//     setLoading(false);
//   }
// }




// async function loadLibrary() {
//   try {
//     setLoading(true);
//     setError("");

//     const libraryResponse = await fetch("/api/library", {
//       credentials: "same-origin",
//       cache: "no-store",
//     });

//     if (libraryResponse.status === 401) {
//       router.replace("/login");
//       return;
//     }

//     const libraryText = await libraryResponse.text();
//     const libraryData = libraryText
//       ? JSON.parse(libraryText)
//       : {};

//     if (!libraryResponse.ok) {
//       throw new Error(
//         libraryData.message || "Unable to load your Library."
//       );
//     }

//     setBooks(
//       Array.isArray(libraryData.books)
//         ? libraryData.books
//         : []
//     );

//     // Reading progress is optional.
//     try {
//       const progressResponse = await fetch(
//         "/api/reading-progress",
//         {
//           credentials: "same-origin",
//           cache: "no-store",
//         }
//       );

//       if (progressResponse.status === 401) {
//         router.replace("/login");
//         return;
//       }
//       if (progressResponse.status === 401) {
//   router.replace("/login");
//   return;
// }

//       const progressText = await progressResponse.text();
//       const progressData = progressText
//         ? JSON.parse(progressText)
//         : {};

//       if (progressResponse.ok) {
//         setProgress(
//           Array.isArray(progressData.progress)
//             ? progressData.progress
//             : []
//         );
//       } else {
//         setProgress([]);
//         console.error(
//           "Reading progress API:",
//           progressData.message
//         );
//       }
//     } catch (progressError) {
//       console.error("Progress loading failed:", progressError);
//       setProgress([]);
//     }
//   } catch (err) {
//     setError(
//       err instanceof Error
//         ? err.message
//         : "Something went wrong."
//     );
//   } finally {
//     setLoading(false);
//   }
// }

// useEffect(() => {
//   loadLibrary();
// }, []);



async function loadLibrary() {
  try {
    setLoading(true);
    setError("");

    // Load saved books
    const libraryResponse = await fetch("/api/library", {
      method: "GET",
      credentials: "same-origin",
      cache: "no-store",
    });

    // Not logged in: show empty library, don't redirect
    if (libraryResponse.status === 401) {
      setBooks([]);
      setProgress([]);
      return;
    }

    if (!libraryResponse.ok) {
      const errorData = await libraryResponse.json().catch(() => ({}));

      throw new Error(
        errorData.message || "Unable to load your Library."
      );
    }

    const libraryData = await libraryResponse.json();

    setBooks(
      Array.isArray(libraryData.books)
        ? libraryData.books
        : []
    );

    // Reading progress is optional
    try {
      const progressResponse = await fetch(
        "/api/reading-progress",
        {
          method: "GET",
          credentials: "same-origin",
          cache: "no-store",
        }
      );

      if (progressResponse.status === 401) {
        setProgress([]);
        return;
      }

      if (!progressResponse.ok) {
        setProgress([]);
        console.error("Reading progress API failed");
        return;
      }

      const progressData = await progressResponse.json();

      setProgress(
        Array.isArray(progressData.progress)
          ? progressData.progress
          : []
      );
    } catch (progressError) {
      console.error("Progress loading failed:", progressError);
      setProgress([]);
    }
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Something went wrong."
    );
  } finally {
    setLoading(false);
  }
}

useEffect(() => {
  loadLibrary();
}, []);



  // useEffect(() => {
  //   loadLibrary();
  // }, []);

  // async function removeBook(bookId: string) {
  //   try {
  //     const response = await fetch("/api/library", {
  //       method: "DELETE",
  //       credentials: "same-origin",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ bookId }),
  //     });

  //     if (response.status === 401) {
  //       router.replace("/login");
  //       return;
  //     }

  //     if (!response.ok) {
  //       throw new Error("Could not remove this book.");
  //     }

  //     setBooks((previous) =>
  //       previous.filter((book) => book.bookId !== bookId)
  //     );
  //   } catch (err) {
  //     setError(
  //       err instanceof Error ? err.message : "Unable to remove book."
  //     );
  //   }
  // }



async function removeBook(bookId: string) {
  try {
    const response = await fetch("/api/library", {
      method: "DELETE",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ bookId }),
    });

    const text = await response.text();
    const data = text ? JSON.parse(text) : {};

    // if (response.status === 401) {
    //   router.replace("/login");
    //   return;
    // }

    if (response.status === 401) {
  setError("Please login to remove books from your Library.");
  return;
}

    if (!response.ok) {
      throw new Error(
        data.message || "Could not remove this book."
      );
    }

    setBooks((previous) =>
      previous.filter((book) => book.bookId !== bookId)
    );

    setProgress((previous) =>
      previous.filter((item) => item.bookId !== bookId)
    );
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Unable to remove book."
    );
  }
}


  const progressMap = new Map(
    progress.map((item) => [item.bookId, item])
  );

  const currentlyReading = books.filter(
    (book) => progressMap.get(book.bookId)?.status === "reading"
  );

  const completed = books.filter(
    (book) => progressMap.get(book.bookId)?.status === "completed"
  );

  if (loading) {
    return (
      // <main className="min-h-screen bg-[#FAF9F5] p-8 text-[#203B30]">
      //   Loading your Library...
      // </main>

      <main className="min-h-screen theme-bg theme-text p-4 sm:p-8">
  <div className="mx-auto max-w-7xl animate-pulse space-y-8">

    {/* Heading */}
    <div className="space-y-3">
      <div className="h-8 w-48 rounded-lg bg-[var(--surface-secondary)]" />
      <div className="h-4 w-64 max-w-full rounded bg-[var(--surface-secondary)]" />
    </div>

    {/* Search and Filters */}
    <div className="flex flex-wrap gap-3">
      <div className="h-11 min-w-[200px] flex-1 rounded-xl bg-[var(--surface-secondary)]" />
      <div className="h-11 w-28 rounded-xl bg-[var(--surface-secondary)]" />
    </div>

    {/* Book Cards */}
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {[1, 2, 3, 4, 5].map((item) => (
        <div key={item} className="space-y-3">
          <div className="aspect-[3/4] rounded-xl bg-[var(--surface-secondary)]" />
          <div className="h-4 w-3/4 rounded bg-[var(--surface-secondary)]" />
          <div className="h-3 w-1/2 rounded bg-[var(--surface-secondary)]" />
        </div>
      ))}
    </div>

  </div>
</main>
    );
  }

  return (
//     <main className="min-h-screen bg-[#FAF9F5] pb-24 text-[#203B30]">
//       <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
//         <div className="mb-10">
//           <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A77B45]">
//             Your personal space
//           </p>

//           <h1 className="mt-3 text-4xl font-semibold">
//             My Library
//           </h1>

//           <p className="mt-3 text-sm text-[#718078]">
//             Your saved books and reading activity in one place.
//           </p>
//         </div>

//         {error && (
//           <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
//             {error}
//           </div>
//         )}

//         <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-3">
//           <Stat
//             label="Saved Books"
//             value={books.length}
//             icon={<Bookmark size={20} />}
//           />
//           <Stat
//             label="Currently Reading"
//             value={currentlyReading.length}
//             icon={<Clock3 size={20} />}
//           />
//           <Stat
//             label="Completed"
//             value={completed.length}
//             icon={<CheckCircle2 size={20} />}
//           />
//         </div>

//         <BookSection
//           title="Continue Reading"
//           books={currentlyReading}
//           progressMap={progressMap}
//           onRemove={removeBook}
//         />

//         <BookSection
//           title="Completed Books"
//           books={completed}
//           progressMap={progressMap}
//           onRemove={removeBook}
//         />

//         <BookSection
//           title="Saved Books"
//           books={books.filter(
//             (book) => !progressMap.has(book.bookId)
//           )}
//           progressMap={progressMap}
//           onRemove={removeBook}
//         />

// {!loading && !error && books.length === 0 && (
//   <div className="rounded-3xl border border-dashed border-[#D8DED5] bg-white p-12 text-center">
//     <BookOpen className="mx-auto text-[#66876B]" size={36} />

//     <h2 className="mt-4 text-xl font-semibold text-[#244B3A]">
//       Your Library is empty
//     </h2>

//     <p className="mt-2 text-sm text-[#718078]">
//       Save a book from the catalogue to see it here.
//     </p>

//     <Link
//       href="/"
//       className="mt-6 inline-flex rounded-full bg-[#244B3A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#193B2D]"
//     >
//       Explore Books
//     </Link>
//   </div>
// )}


//       </div>
//     </main>
<main className="min-h-screen theme-bg theme-text pb-24">
  <div className="mx-auto max-w-7xl px-5 py-10 md:px-8">
    <div className="mb-10">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
        Your personal space
      </p>

      <h1 className="mt-3 text-4xl font-semibold theme-heading">
        My Library
      </h1>

      <p className="mt-3 text-sm text-[var(--muted)]">
        Your saved books and reading activity in one place.
      </p>
    </div>

    {error && (
      <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
        {error}
      </div>
    )}

    <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-3">
      <Stat
        label="Saved Books"
        value={books.length}
        icon={<Bookmark size={20} />}
      />
      <Stat
        label="Currently Reading"
        value={currentlyReading.length}
        icon={<Clock3 size={20} />}
      />
      <Stat
        label="Completed"
        value={completed.length}
        icon={<CheckCircle2 size={20} />}
      />
    </div>

    <BookSection
      title="Continue Reading"
      books={currentlyReading}
      progressMap={progressMap}
      onRemove={removeBook}
    />

    <BookSection
      title="Completed Books"
      books={completed}
      progressMap={progressMap}
      onRemove={removeBook}
    />

    <BookSection
      title="Saved Books"
      books={books.filter(
        (book) => !progressMap.has(book.bookId)
      )}
      progressMap={progressMap}
      onRemove={removeBook}
    />

    {!loading && !error && books.length === 0 && (
      <div className="rounded-3xl border border-dashed theme-border theme-surface p-12 text-center">
        <BookOpen className="mx-auto text-[var(--primary)]" size={36} />

        <h2 className="mt-4 text-xl font-semibold theme-heading">
          Your Library is empty
        </h2>

        <p className="mt-2 text-sm text-[var(--muted)]">
          Save a book from the catalogue to see it here.
        </p>

        <Link
          href="/"
          className="mt-6 inline-flex rounded-full bg-[#244B3A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#193B2D]"
        >
          Explore Books
        </Link>
      </div>
    )}
  </div>
</main>
  );
}

// function Stat({
//   label,
//   value,
//   icon,
// }: {
//   label: string;
//   value: number;
//   icon: React.ReactNode;
// }) {


function Stat({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: ReactNode;
}) {
  return (
    // <div className="rounded-2xl border border-[#E8E5DC] bg-white p-5">
    //   <div className="mb-4 text-[#66876B]">{icon}</div>
    //   <p className="text-3xl font-semibold">{value}</p>
    //   <p className="mt-1 text-xs text-[#718078]">{label}</p>
    // </div>

      <div className="rounded-2xl border theme-border theme-card p-5">
      <div className="mb-4 text-[var(--primary)]">{icon}</div>

      <p className="text-3xl font-semibold theme-heading">
        {value}
      </p>

      <p className="mt-1 text-xs text-[var(--muted)]">
        {label}
      </p>
    </div>
  );
}

function BookSection({
  title,
  books,
  progressMap,
  onRemove,
}: {
  title: string;
  books: Book[];
  progressMap: Map<string, Progress>;
  onRemove: (id: string) => void;
}) {
  if (!books.length) return null;

  return (
//     <section className="mb-12">
//       <h2 className="mb-5 text-2xl font-semibold">{title}</h2>

//       <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//         {books.map((book) => {
//           const reading = progressMap.get(book.bookId);

//           return (
//             <article
//               key={book.bookId}
//               className="overflow-hidden rounded-2xl border border-[#E8E5DC] bg-white">
//   <div className="flex gap-4 p-4">
//   <Link
//     href={`/books/${encodeURIComponent(book.bookId)}`}
//     className="shrink-0"
//   >
//     <img
//       src={`/api/books/${encodeURIComponent(book.bookId)}/cover`}
//       alt={book.title}
//       className="h-36 w-24 rounded-lg bg-[#F0F0E9] object-cover"
//     />
//   </Link>

//   <div className="min-w-0 flex-1">
//     <p className="text-xs uppercase tracking-wider text-[#A77B45]">
//       {book.category || book.format}
//     </p>

//     <Link href={`/books/${encodeURIComponent(book.bookId)}`}>
//       <h3 className="mt-2 line-clamp-2 font-semibold hover:text-[#66876B]">
//         {book.title}
//       </h3>
//     </Link>

//     <p className="mt-1 text-sm text-[#718078]">
//       {book.author || "Unknown author"}
//     </p>

//     {reading && (
//       <p className="mt-3 text-xs text-[#66876B]">
//         {reading.status === "completed"
//           ? "Completed"
//           : `Page ${reading.currentPage} of ${reading.totalPages}`}
//       </p>
//     )}
//   </div>
// </div>

//               {reading && (
//                 <div className="mx-4 mb-3 h-1.5 overflow-hidden rounded-full bg-[#E8EDE6]">
//                   <div
//                     className="h-full rounded-full bg-[#66876B]"
//                     style={{ width: `${reading.progress}%` }}
//                   />
//                 </div>
//               )}

//               <div className="flex items-center justify-between border-t border-[#EEECE5] p-4">
//                 <Link
//                   href={`/read/${encodeURIComponent(book.bookId)}`}
//                   className="rounded-full bg-[#244B3A] px-4 py-2 text-sm font-medium text-white"
//                 >
//                   {reading?.status === "completed"
//                     ? "Read Again"
//                     : reading
//                       ? "Continue"
//                       : "Start Reading"}
//                 </Link>

//                 <button
//                   onClick={() => onRemove(book.bookId)}
//                   aria-label={`Remove ${book.title}`}
//                   className="rounded-full p-2 text-[#899084] hover:bg-red-50 hover:text-red-600"
//                 >
//                   <Trash2 size={17} />
//                 </button>
//               </div>
//             </article>
//           );
//         })}
//       </div>
//     </section>


    <section className="mb-12">
      <h2 className="mb-5 text-2xl font-semibold theme-heading">
        {title}
      </h2>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book) => {
          const reading = progressMap.get(book.bookId);

          return (
            <article
              key={book.bookId}
              className="overflow-hidden rounded-2xl border theme-border theme-card theme-text"
            >
              <div className="flex gap-4 p-4">
                <Link
                  href={`/books/${encodeURIComponent(book.bookId)}`}
                  className="shrink-0"
                >
                  <img
                    src={`/api/books/${encodeURIComponent(book.bookId)}/cover`}
                    alt={book.title}
                    className="h-36 w-24 rounded-lg bg-[var(--surface-secondary)] object-cover"
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <p className="text-xs uppercase tracking-wider text-[var(--accent)]">
                    {book.category || book.format}
                  </p>

                  <Link href={`/books/${encodeURIComponent(book.bookId)}`}>
                    <h3 className="mt-2 line-clamp-2 font-semibold theme-heading hover:text-[var(--accent)]">
                      {book.title}
                    </h3>
                  </Link>

                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {book.author || "Unknown author"}
                  </p>

                  {reading && (
                    <p className="mt-3 text-xs text-[var(--primary)]">
                      {reading.status === "completed"
                        ? "Completed"
                        : `Page ${reading.currentPage} of ${reading.totalPages}`}
                    </p>
                  )}
                </div>
              </div>

              {reading && (
                <div className="mx-4 mb-3 h-1.5 overflow-hidden rounded-full bg-[var(--surface-secondary)]">
                  <div
                    className="h-full rounded-full bg-[var(--primary)]"
                    style={{ width: `${reading.progress}%` }}
                  />
                </div>
              )}

              <div className="flex items-center justify-between border-t theme-border p-4">
                <Link
                  href={`/read/${encodeURIComponent(book.bookId)}`}
                  className="rounded-full bg-[#244B3A] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#193B2D]"
                >
                  {reading?.status === "completed"
                    ? "Read Again"
                    : reading
                      ? "Continue"
                      : "Start Reading"}
                </Link>

                <button
                  onClick={() => onRemove(book.bookId)}
                  aria-label={`Remove ${book.title}`}
                  className="rounded-full p-2 text-[var(--muted)] transition hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>

  );
}

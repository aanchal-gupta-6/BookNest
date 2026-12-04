// "use client";

// // import Image from "next/image";

// // export default function Home() {
// //   return (
// //    <>
   
// //    </>
// //   );
// // }



// "use client";

// import { useMemo, useState } from "react";

// const books = [
//   {
//     id: 1,
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     category: "Classic",
//     description: "A timeless story of love, family, and first impressions.",
//     cover: "from-rose-200 via-orange-100 to-amber-50",
//     symbol: "✿",
//     color: "text-rose-900",
//   },
//   {
//     id: 2,
//     title: "Alice's Adventures in Wonderland",
//     author: "Lewis Carroll",
//     category: "Fantasy",
//     description: "Follow Alice into a wonderfully strange world.",
//     cover: "from-violet-300 via-purple-200 to-pink-100",
//     symbol: "♧",
//     color: "text-purple-950",
//   },
//   {
//     id: 3,
//     title: "The Adventures of Sherlock Holmes",
//     author: "Arthur Conan Doyle",
//     category: "Mystery",
//     description: "Uncover clues and solve unforgettable mysteries.",
//     cover: "from-emerald-900 via-teal-800 to-stone-700",
//     symbol: "⌕",
//     color: "text-amber-100",
//   },
//   {
//     id: 4,
//     title: "Frankenstein",
//     author: "Mary Shelley",
//     category: "Classic",
//     description: "A haunting tale about ambition and humanity.",
//     cover: "from-slate-800 via-indigo-950 to-slate-950",
//     symbol: "☾",
//     color: "text-slate-100",
//   },
//   {
//     id: 5,
//     title: "The Secret Garden",
//     author: "Frances Hodgson Burnett",
//     category: "Adventure",
//     description: "Discover a hidden garden and the magic of friendship.",
//     cover: "from-lime-200 via-green-200 to-emerald-300",
//     symbol: "❀",
//     color: "text-green-950",
//   },
//   {
//     id: 6,
//     title: "Dracula",
//     author: "Bram Stoker",
//     category: "Mystery",
//     description: "Enter a gothic world of suspense and shadows.",
//     cover: "from-red-950 via-slate-900 to-black",
//     symbol: "♜",
//     color: "text-red-100",
//   },
// ];

// const categories = ["All Books", "Classic", "Fantasy", "Mystery", "Adventure"];

// export default function Home() {
//   const [query, setQuery] = useState("");
//   const [category, setCategory] = useState("All Books");

//   const filteredBooks = useMemo(() => {
//     const term = query.trim().toLowerCase();

//     return books.filter((book) => {
//       const matchesCategory =
//         category === "All Books" || book.category === category;

//       const matchesSearch =
//         !term ||
//         `${book.title} ${book.author} ${book.category}`
//           .toLowerCase()
//           .includes(term);

//       return matchesCategory && matchesSearch;
//     });
//   }, [query, category]);

//   return (
//     <main className="min-h-screen bg-[#faf9f6] text-stone-900">
//       <header className="border-b border-stone-200 bg-white">
//         <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5">
//           <a href="#" className="text-2xl font-black tracking-tight">
//             {/* <span className="text-emerald-800">Open</span> Shelf */}
//             <span className="text-emerald-800">Book</span>Nest
//             <span className="ml-1 text-emerald-700">.</span>
//           </a>

//           <nav className="hidden items-center gap-7 text-sm text-stone-600 md:flex">
//             <a href="#library" className="hover:text-emerald-800">
//               Explore books
//             </a>
//             <a href="#about" className="hover:text-emerald-800">
//               About
//             </a>
//           </nav>

//           <a
//             href="#library"
//             className="rounded-full bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-900"
//           >
//             Start reading
//           </a>
//         </div>
//       </header>

//       <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:py-24">
//         <div>
//           <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-emerald-800">
//             Your next chapter starts here
//           </p>

//           <h1 className="max-w-xl text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl">
//             Great stories.
//             <br />
//             <span className="font-serif italic text-emerald-800">
//               Open to everyone.
//             </span>
//           </h1>

//           <p className="mt-6 max-w-lg text-lg leading-8 text-stone-600">
//             Discover fascinating books, find your next favorite story, and
//             enjoy reading in one welcoming digital library.
//           </p>

//           <form
//             onSubmit={(event) => {
//               event.preventDefault();
//               document
//                 .getElementById("library")
//                 ?.scrollIntoView({ behavior: "smooth" });
//             }}
//             className="mt-8 flex max-w-lg gap-2 rounded-2xl border border-stone-200 bg-white p-2 shadow-sm"
//           >
//             <span className="flex items-center pl-3 text-xl text-stone-400">
//               ⌕
//             </span>
//             <input
//               value={query}
//               onChange={(event) => setQuery(event.target.value)}
//               placeholder="Search books or authors..."
//               aria-label="Search books or authors"
//               className="min-w-0 flex-1 bg-transparent px-2 py-3 text-sm outline-none placeholder:text-stone-400"
//             />
//             <button className="rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-900">
//               Search
//             </button>
//           </form>

//           <p className="mt-4 text-sm text-stone-500">
//             A growing library for curious minds.
//           </p>
//         </div>

//         <div className="relative mx-auto w-full max-w-lg">
//           <div className="absolute inset-8 rounded-full bg-emerald-100 blur-3xl" />
//           <div className="relative grid grid-cols-2 items-center gap-4">
//             {books.slice(0, 4).map((book, index) => (
//               <div
//                 key={book.id}
//                 className={`overflow-hidden rounded-xl bg-gradient-to-br ${book.cover} p-5 shadow-xl ring-1 ring-black/5 ${
//                   index % 2 === 0 ? "rotate-[-3deg]" : "rotate-[3deg]"
//                 } ${index === 1 || index === 2 ? "mt-8" : ""}`}
//               >
//                 <div
//                   className={`flex aspect-[3/4] flex-col items-center justify-center border border-current/20 p-3 text-center ${book.color}`}
//                 >
//                   <span className="mb-5 text-4xl">{book.symbol}</span>
//                   <span className="font-serif text-lg font-bold leading-tight">
//                     {book.title}
//                   </span>
//                   <span className="mt-3 text-xs">{book.author}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section id="library" className="mx-auto max-w-7xl scroll-mt-8 px-5 pb-20">
//         <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
//           <div>
//             <p className="text-sm font-bold uppercase tracking-widest text-emerald-800">
//               Find your next favorite
//             </p>
//             <h2 className="mt-2 text-3xl font-semibold tracking-tight">
//               Explore the library
//             </h2>
//             <p className="mt-2 text-stone-600">
//               Browse stories, discover authors, and follow your curiosity.
//             </p>
//           </div>
//           <p className="text-sm text-stone-500">
//             {filteredBooks.length} books found
//           </p>
//         </div>

//         <div className="mt-7 flex flex-wrap gap-2">
//           {categories.map((item) => (
//             <button
//               key={item}
//               onClick={() => setCategory(item)}
//               aria-pressed={category === item}
//               className={`rounded-full px-4 py-2.5 text-sm font-medium transition ${
//                 category === item
//                   ? "bg-emerald-800 text-white"
//                   : "border border-stone-200 bg-white text-stone-600 hover:border-emerald-700 hover:text-emerald-800"
//               }`}
//             >
//               {item}
//             </button>
//           ))}
//         </div>

//         {filteredBooks.length > 0 ? (
//           <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
//             {filteredBooks.map((book) => (
//               <article key={book.id} className="group min-w-0">
//                 <div
//                   className={`relative overflow-hidden rounded-xl bg-gradient-to-br ${book.cover} p-3 shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg`}
//                 >
//                   <div
//                     className={`flex aspect-[3/4] flex-col items-center justify-center border border-current/20 px-2 text-center ${book.color}`}
//                   >
//                     <span className="mb-4 text-3xl">{book.symbol}</span>
//                     <h3 className="font-serif text-base font-bold leading-tight sm:text-lg">
//                       {book.title}
//                     </h3>
//                     <p className="mt-3 text-xs">{book.author}</p>
//                   </div>
//                 </div>

//                 <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-emerald-800">
//                   {book.category}
//                 </p>
//                 <h3 className="mt-1 font-semibold leading-snug">
//                   {book.title}
//                 </h3>
//                 <p className="mt-1 text-sm text-stone-500">{book.author}</p>
//                 <p className="mt-2 text-sm leading-6 text-stone-600">
//                   {book.description}
//                 </p>
//                 {/* <button
//                   onClick={() =>
//                     alert(
//                       "Online reader is the next development step. Selected book: " +
//                         book.title
//                     )
//                   }
//                   className="mt-4 text-sm font-bold text-emerald-800 hover:text-emerald-950"
//                 >
//                   View book →
//                 </button> */}

//                   <a
//   href={`/read/${book.id}`}
//   className="mt-4 inline-block text-sm font-bold text-emerald-800 hover:text-emerald-950"
// >
//   Read book →
// </a>

//               </article>
//             ))}
//           </div>
//         ) : (
//           <div className="mt-10 rounded-2xl border border-dashed border-stone-300 bg-white px-5 py-16 text-center">
//             <p className="text-xl font-semibold">No books found</p>
//             <p className="mt-2 text-stone-600">
//               Try another title, author, or category.
//             </p>
//             <button
//               onClick={() => {
//                 setQuery("");
//                 setCategory("All Books");
//               }}
//               className="mt-5 font-semibold text-emerald-800"
//             >
//               Clear filters
//             </button>
//           </div>
//         )}
//       </section>

//       <footer
//         id="about"
//         className="border-t border-stone-200 bg-white px-5 py-8"
//       >
//         <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 text-sm text-stone-500 sm:flex-row">
//           <p>
//             <span className="font-bold text-emerald-800">OpenShelf</span> — A
//             library for everyone.
//           </p>
//           <p>Read freely. Discover endlessly.</p>
//         </div>
//       </footer>
//     </main>
//   );
// }



// "use client";

// import { useMemo,useRef, useState } from "react";
// import {
//   House,
//   Search,
//   LibraryBig,
//   Bookmark,
//   UserRound,
// } from "lucide-react";

// const books = [
//   {
//     id: 1,
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     category: "Romance",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
//     description: "A timeless classic about love and society.",
//   },
//   {
//     id: 2,
//     title: "Alice in Wonderland",
//     author: "Lewis Carroll",
//     category: "Fantasy",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780141321073-L.jpg",
//     description: "A magical journey into a curious world.",
//   },
//   {
//     id: 3,
//     title: "Frankenstein",
//     author: "Mary Shelley",
//     category: "Fiction",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg",
//     description: "A classic tale of ambition and consequence.",
//   },
//   {
//     id: 4,
//     title: "The Adventures of Sherlock Holmes",
//     author: "Arthur Conan Doyle",
//     category: "Mystery",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780140439083-L.jpg",
//     description: "Solve mysteries with the legendary detective.",
//   },
// ];

// const categories = ["All Books", "Fiction", "Fantasy", "Mystery", "Romance"];

// export default function Home() {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All Books");
//   const [saved, setSaved] = useState<number[]>([]);

  

//   const searchRef = useRef<HTMLInputElement>(null);

// const [activeNav, setActiveNav] = useState("home");

//   // const filteredBooks = useMemo(() => {
//   //   return books.filter((book) => {
//   //     const matchesSearch = `${book.title} ${book.author}`
//   //       .toLowerCase()
//   //       .includes(search.toLowerCase());

//   //     const matchesCategory =
//   //       category === "All Books" || book.category === category;

//   //     return matchesSearch && matchesCategory;
//   //   });
//   // }, [search, category]);

//   const filteredBooks = useMemo(() => {
//   return books.filter((book) => {
//     const matchesSearch = `${book.title} ${book.author}`
//       .toLowerCase()
//       .includes(search.toLowerCase());

//     const matchesCategory =
//       category === "All Books" || book.category === category;

//     const matchesSaved =
//       activeNav !== "saved" || saved.includes(book.id);

//     return matchesSearch && matchesCategory && matchesSaved;
//   });
// }, [search, category, activeNav, saved]);

//   return (
//     // <main className="min-h-screen bg-[#F7F5F0] text-[#243D30]">
//     <main className="min-h-screen bg-[#F7F5F0] pb-20 text-[#243D30] md:pb-0">
//       {/* Navbar */}
//       <header className="border-b border-[#E6E3DA] bg-[#F7F5F0]">
//         <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
//           <a href="#" className="flex items-center gap-3">
//             <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#244B3A] text-xl text-white">
//               📖
//             </span>
//             <span>
//               <span className="block text-2xl font-bold tracking-tight">
//                 BookNest
//               </span>
//               <span className="text-[10px] tracking-[0.2em] text-[#77766F]">
//                 YOUR READING SPACE
//               </span>
//             </span>
//           </a>

//           <div className="hidden items-center gap-8 text-sm font-medium md:flex">
//             <a href="#home" className="hover:text-[#72916D]">
//               Home
//             </a>
//             <a href="#library" className="hover:text-[#72916D]">
//               Explore
//             </a>
//             <a href="#library" className="hover:text-[#72916D]">
//               Library
//             </a>
//           </div>

//           <button
//             onClick={() =>
//               alert("Login feature will be added in a future step!")
//             }
//             className="rounded-full bg-[#244B3A] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#35634D]"
//           >
//             Sign in
//           </button>
//         </nav>
//       </header>

//       {/* Hero */}
//       <section
//         id="home"
//         className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-24"
//       >
//         <div>
//           <p className="mb-5 text-xs font-semibold tracking-[0.22em] text-[#668168]">
//             YOUR PERSONAL READING SPACE
//           </p>

//           <h1 className="max-w-xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
//             Get lost in a <span className="text-[#779477]">good book.</span>
//           </h1>

//           <p className="mt-6 max-w-lg text-base leading-7 text-[#77766F] md:text-lg">
//             Discover beautiful stories, explore new worlds, and find your next
//             favourite read. Your next chapter starts here.
//           </p>

//           <a
//             href="#library"
//             className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#244B3A] px-7 py-4 font-medium text-white transition hover:bg-[#35634D]"
//           >
//             Explore the library <span aria-hidden="true">→</span>
//           </a>

//           <div className="mt-10 flex gap-8 text-sm text-[#77766F]">
//             <div>
//               <p className="text-2xl font-semibold text-[#244B3A]">4+</p>
//               <p>Featured books</p>
//             </div>
//             <div>
//               <p className="text-2xl font-semibold text-[#244B3A]">5</p>
//               <p>Categories</p>
//             </div>
//             <div>
//               <p className="text-2xl font-semibold text-[#244B3A]">EPUB</p>
//               <p>Reading format</p>
//             </div>
//           </div>
//         </div>

//         <div className="relative mx-auto w-full max-w-lg">
//           <div className="absolute inset-5 rounded-[40%] bg-[#E4EADD] blur-2xl" />
//           <div className="relative grid grid-cols-2 items-center gap-4 p-5">
//             <div className="mt-12 rotate-[-7deg] overflow-hidden rounded-2xl bg-white p-2 shadow-xl">
//               <img
//                 src={books[0].cover}
//                 alt="Pride and Prejudice book cover"
//                 className="h-64 w-full rounded-xl object-cover"
//               />
//             </div>
//             <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-xl">
//               <img
//                 src={books[1].cover}
//                 alt="Alice in Wonderland book cover"
//                 className="h-72 w-full rounded-xl object-cover"
//               />
//             </div>
//             <div className="col-span-2 mx-auto -mt-1 rounded-full border border-[#DDE4D7] bg-white/90 px-5 py-3 text-sm shadow-sm">
//               ✨ A little reading, every day.
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Library */}
//       <section id="library" className="bg-white py-16 md:py-20">
//         <div className="mx-auto max-w-7xl px-5 md:px-8">
//           <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
//             <div>
//               <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#779477]">
//                 FIND YOUR NEXT STORY
//               </p>
//               <h2 className="text-3xl font-semibold md:text-4xl">
//                 Explore the library
//               </h2>
//               <p className="mt-3 text-[#77766F]">
//                 Stories worth staying up late for.
//               </p>
//             </div>

//             <div className="flex w-full items-center gap-3 rounded-full border border-[#E6E3DA] bg-[#F7F5F0] px-5 py-3 md:max-w-sm">
//               <span aria-hidden="true">⌕</span>
//               {/* <input
//                 value={search}
//                 onChange={(event) => setSearch(event.target.value)}
//                 placeholder="Search books or authors..."
//                 aria-label="Search books or authors"
//                 className="w-full bg-transparent text-sm outline-none placeholder:text-[#99968D]"
//               /> */}

//               <input
//   ref={searchRef}
//   value={search}
//   onChange={(event) => setSearch(event.target.value)}
//   placeholder="Search books or authors..."
//   aria-label="Search books or authors"
//   className="w-full bg-transparent text-sm outline-none placeholder:text-[#99968D]"
// />
//               {search && (
//                 <button
//                   onClick={() => setSearch("")}
//                   aria-label="Clear search"
//                   className="text-[#77766F]"
//                 >
//                   ×
//                 </button>
//               )}  
//             </div>
//           </div>

//           {/* Categories */}
//           <div className="mt-8 flex gap-3 overflow-x-auto pb-2">
//             {categories.map((item) => (
//               <button
//                 key={item}
//                 onClick={() => setCategory(item)}
//                 className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm transition ${
//                   category === item
//                     ? "bg-[#244B3A] text-white"
//                     : "border border-[#E6E3DA] bg-white text-[#5E665E] hover:bg-[#F1F3EC]"
//                 }`}
//               >
//                 {item}
//               </button>
//             ))}
//           </div>

//           {/* Book Cards */}
//           <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-2 md:grid-cols-4 md:gap-7">
//             {filteredBooks.map((book) => (
//               <article key={book.id} className="group min-w-0">
//                 <div className="relative overflow-hidden rounded-2xl bg-[#F0EEE8] p-3">
//                   <img
//                     src={book.cover}
//                     alt={`${book.title} cover`}
//                     loading="lazy"
//                     className="h-56 w-full rounded-xl object-cover shadow-sm transition duration-300 group-hover:scale-[1.03] sm:h-72"
//                   />

//                   <button
//                     onClick={() =>
//                       setSaved((previous) =>
//                         previous.includes(book.id)
//                           ? previous.filter((id) => id !== book.id)
//                           : [...previous, book.id]
//                       )
//                     }
//                     aria-label={
//                       saved.includes(book.id)
//                         ? "Remove from saved books"
//                         : "Save book"
//                     }
//                     className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg shadow-sm transition hover:bg-[#E8EDE3]"
//                   >
//                     {saved.includes(book.id) ? "♥" : "♡"}
//                   </button>
//                 </div>

//                 <div className="mt-4">
//                   <p className="text-xs font-medium uppercase tracking-wider text-[#779477]">
//                     {book.category}
//                   </p>
//                   <h3 className="mt-2 line-clamp-2 font-semibold leading-6">
//                     {book.title}
//                   </h3>
//                   <p className="mt-1 text-sm text-[#77766F]">
//                     {book.author}
//                   </p>
//                   <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#77766F]">
//                     {book.description}
//                   </p>

//                   <button
//                     onClick={() =>
//                       alert(
//                         "The EPUB reader will be connected in the next step."
//                       )
//                     }
//                     className="mt-4 w-full rounded-full border border-[#244B3A] px-4 py-2.5 text-sm font-medium text-[#244B3A] transition hover:bg-[#244B3A] hover:text-white"
//                   >
//                     Read book →
//                   </button>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {filteredBooks.length === 0 && (
//             <div className="py-20 text-center">
//               <p className="text-xl font-semibold">No books found</p>
//               <p className="mt-2 text-sm text-[#77766F]">
//                 Try another title, author, or category.
//               </p>
//               <button
//                 onClick={() => {
//                   setSearch("");
//                   setCategory("All Books");
//                 }}
//                 className="mt-5 rounded-full bg-[#244B3A] px-5 py-3 text-sm text-white"
//               >
//                 Clear filters
//               </button>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-[#244B3A] px-5 py-12 text-white md:px-8">
//         <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
//           <div>
//             <h2 className="text-2xl font-semibold">BookNest 📚</h2>
//             <p className="mt-2 text-sm text-[#D7E0D5]">
//               A quiet corner for curious minds.
//             </p>
//           </div>
//           <p className="text-sm text-[#D7E0D5]">
//             © {new Date().getFullYear()} BookNest. Made for book lovers.
//           </p>
//         </div>
//       </footer>


          
// {/* Mobile Bottom Navigation */}


// <nav className="fixed bottom-0 left-0 right-0 z-[9999] border-t border-gray-200 bg-[#F7F5F0] pb-[env(safe-area-inset-bottom)] md:hidden">
//   <div className="grid grid-cols-5">
//     <button
//       type="button"
//       onClick={() => {
//         setActiveNav("home");
//         window.scrollTo({ top: 0, behavior: "smooth" });
//       }}
//       className="flex min-h-16 flex-col items-center justify-center gap-1"
//     >
//       <House size={23} />
//       <span className="text-xs">Home</span>
//     </button>

//     <button
//       type="button"
//       onClick={() => {
//         setActiveNav("search");
//         document.getElementById("library")?.scrollIntoView({
//           behavior: "smooth",
//         });
//         setTimeout(() => searchRef.current?.focus(), 500);
//       }}
//       className="flex min-h-16 flex-col items-center justify-center gap-1"
//     >
//       <Search size={23} />
//       <span className="text-xs">Search</span>
//     </button>

//     <button
//       type="button"
//       onClick={() => {
//         setActiveNav("library");
//         document.getElementById("library")?.scrollIntoView({
//           behavior: "smooth",
//         });
//       }}
//       className="flex min-h-16 flex-col items-center justify-center gap-1"
//     >
//       <LibraryBig size={23} />
//       <span className="text-xs">Library</span>
//     </button>

//     <button
//       type="button"
//       onClick={() => {
//         setActiveNav("saved");
//         document.getElementById("library")?.scrollIntoView({
//           behavior: "smooth",
//         });
//       }}
//       className="flex min-h-16 flex-col items-center justify-center gap-1"
//     >
//       <Bookmark size={23} />
//       <span className="text-xs">Saved</span>
//     </button>

//     <button
//       type="button"
//       onClick={() => {
//         setActiveNav("profile");
//         window.alert("Profile page coming soon!");
//       }}
//       className="flex min-h-16 flex-col items-center justify-center gap-1"
//     >
//       <UserRound size={23} />
//       <span className="text-xs">Profile</span>
//     </button>
//   </div>
// </nav>



//     </main>
//   );
// }



// "use client";

// import { useMemo, useRef, useState, useEffect } from "react";
// import {
//   House,
//   Search,
//   LibraryBig,
//   Bookmark,
//   UserRound,
// } from "lucide-react";

// const books = [
//   {
//     id: 1,
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     category: "Romance",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
//     description: "A timeless classic about love and society.",
//   },
//   {
//     id: 2,
//     title: "Alice in Wonderland",
//     author: "Lewis Carroll",
//     category: "Fantasy",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780141321073-L.jpg",
//     description: "A magical journey into a curious world.",
//   },
//   {
//     id: 3,
//     title: "Frankenstein",
//     author: "Mary Shelley",
//     category: "Fiction",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg",
//     description: "A classic tale of ambition and consequence.",
//   },
//   {
//     id: 4,
//     title: "The Adventures of Sherlock Holmes",
//     author: "Arthur Conan Doyle",
//     category: "Mystery",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780140439083-L.jpg",
//     description: "Solve mysteries with the legendary detective.",
//   },
// ];

// const categories = ["All Books", "Fiction", "Fantasy", "Mystery", "Romance"];

// export default function Home() {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All Books");
//   const [saved, setSaved] = useState<number[]>([]);
//   const [activeNav, setActiveNav] = useState("home");
//   const [currentYear, setCurrentYear] = useState<number | null>(null);

//   // Fix: Evaluate current year client-side to prevent Next.js prerender error
//   useEffect(() => {
//     setCurrentYear(new Date().getFullYear());
//   }, []);

//   const searchRef = useRef<HTMLInputElement>(null);

//   const filteredBooks = useMemo(() => {
//     return books.filter((book) => {
//       const matchesSearch = `${book.title} ${book.author}`
//         .toLowerCase()
//         .includes(search.toLowerCase());

//       const matchesCategory =
//         category === "All Books" || book.category === category;

//       const matchesSaved =
//         activeNav !== "saved" || saved.includes(book.id);

//       return matchesSearch && matchesCategory && matchesSaved;
//     });
//   }, [search, category, activeNav, saved]);

//   return (
//     <main className="min-h-screen bg-[#F7F5F0] pb-20 text-[#243D30] md:pb-0">
//       {/* Navbar */}
//       <header className="border-b border-[#E6E3DA] bg-[#F7F5F0]">
//         <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-8">
//           <a href="#" className="flex items-center gap-3">
//             <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#244B3A] text-xl text-white">
//               📖
//             </span>
//             <span>
//               <span className="block text-2xl font-bold tracking-tight">
//                 BookNest
//               </span>
//               <span className="text-[10px] tracking-[0.2em] text-[#77766F]">
//                 YOUR READING SPACE
//               </span>
//             </span>
//           </a>

//           <div className="hidden items-center gap-8 text-sm font-medium md:flex">
//             <a href="#home" className="hover:text-[#72916D]">
//               Home
//             </a>
//             <a href="#library" className="hover:text-[#72916D]">
//               Explore
//             </a>
//             <a href="#library" className="hover:text-[#72916D]">
//               Library
//             </a>
//           </div>

//           <button
//             onClick={() =>
//               alert("Login feature will be added in a future step!")
//             }
//             className="rounded-full bg-[#244B3A] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#35634D]"
//           >
//             Sign in
//           </button>
//         </nav>
//       </header>

//       {/* Hero */}
//       <section
//         id="home"
//         className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 md:grid-cols-2 md:px-8 md:py-24"
//       >
//         <div>
//           <p className="mb-5 text-xs font-semibold tracking-[0.22em] text-[#668168]">
//             YOUR PERSONAL READING SPACE
//           </p>

//           <h1 className="max-w-xl text-5xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
//             Get lost in a <span className="text-[#779477]">good book.</span>
//           </h1>

//           <p className="mt-6 max-w-lg text-base leading-7 text-[#77766F] md:text-lg">
//             Discover beautiful stories, explore new worlds, and find your next
//             favourite read. Your next chapter starts here.
//           </p>

//           <a
//             href="#library"
//             className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#244B3A] px-7 py-4 font-medium text-white transition hover:bg-[#35634D]"
//           >
//             Explore the library <span aria-hidden="true">→</span>
//           </a>

//           <div className="mt-10 flex gap-8 text-sm text-[#77766F]">
//             <div>
//               <p className="text-2xl font-semibold text-[#244B3A]">4+</p>
//               <p>Featured books</p>
//             </div>
//             <div>
//               <p className="text-2xl font-semibold text-[#244B3A]">5</p>
//               <p>Categories</p>
//             </div>
//             <div>
//               <p className="text-2xl font-semibold text-[#244B3A]">EPUB</p>
//               <p>Reading format</p>
//             </div>
//           </div>
//         </div>

//         <div className="relative mx-auto w-full max-w-lg">
//           <div className="absolute inset-5 rounded-[40%] bg-[#E4EADD] blur-2xl" />
//           <div className="relative grid grid-cols-2 items-center gap-4 p-5">
//             <div className="mt-12 rotate-[-7deg] overflow-hidden rounded-2xl bg-white p-2 shadow-xl">
//               <img
//                 src={books[0].cover}
//                 alt="Pride and Prejudice book cover"
//                 className="h-64 w-full rounded-xl object-cover"
//               />
//             </div>
//             <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-xl">
//               <img
//                 src={books[1].cover}
//                 alt="Alice in Wonderland book cover"
//                 className="h-72 w-full rounded-xl object-cover"
//               />
//             </div>
//             <div className="col-span-2 mx-auto -mt-1 rounded-full border border-[#DDE4D7] bg-white/90 px-5 py-3 text-sm shadow-sm">
//               ✨ A little reading, every day.
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Library */}
//       <section id="library" className="bg-white py-16 md:py-20">
//         <div className="mx-auto max-w-7xl px-5 md:px-8">
//           <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
//             <div>
//               <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-[#779477]">
//                 FIND YOUR NEXT STORY
//               </p>
//               <h2 className="text-3xl font-semibold md:text-4xl">
//                 {activeNav === "saved" ? "Your Saved Books" : "Explore the library"}
//               </h2>
//               <p className="mt-3 text-[#77766F]">
//                 {activeNav === "saved"
//                   ? "Books you have bookmarked for later."
//                   : "Stories worth staying up late for."}
//               </p>
//             </div>

//             <div className="flex w-full items-center gap-3 rounded-full border border-[#E6E3DA] bg-[#F7F5F0] px-5 py-3 md:max-w-sm">
//               <span aria-hidden="true">⌕</span>
//               {/* <input
//                 ref={searchRef}
//                 value={search}
//                 onChange={(event) => setSearch(event.target.value)}
//                 placeholder="Search books or authors..."
//                 aria-label="Search books or authors"
//                 className="w-full bg-transparent text-sm outline-none placeholder:text-[#99968D]"
//               /> */}

//               <input
//   ref={searchRef}
//   type="text"
//   inputMode="search"
//   enterKeyHint="search"
//   value={search}
//   onChange={(event) => setSearch(event.target.value)}
//   placeholder="Search books or authors..."
//   aria-label="Search books or authors"
//   className="w-full bg-transparent text-sm outline-none placeholder:text-[#99968D]"
// />
//               {search && (
//                 // <button
//                 //   onClick={() => setSearch("")}
//                 //   aria-label="Clear search"
//                 //   className="text-[#77766F]"
//                 // >
//                 //   ×
//                 // </button>
//                 <button
//             type="button"
//             onClick={() => {
//               setActiveNav("search");
              
//               // 1. Scroll instantly to avoid viewport glitching on mobile
//               document.getElementById("library")?.scrollIntoView({
//                 behavior: "auto",
//               });

//               // 2. Focus input safely after a short micro-delay
//               setTimeout(() => {
//                 searchRef.current?.focus();
//               }, 100);
//             }}
//             className={`flex flex-col items-center justify-center gap-1 w-full h-full ${
//               activeNav === "search" ? "text-[#244B3A] font-bold" : "text-[#77766F]"
//             }`}
//           >
//             <Search size={22} />
//             <span className="text-[10px]">Search</span>
//           </button>
//               )}
//             </div>
//           </div>

//          {/* Categories */}
//           {activeNav !== "saved" && (
//             <div className="mt-8 flex gap-3 overflow-x-auto pb-2 touch-pan-x">
//               {categories.map((item) => (
//                 <button
//                   key={item}
//                   type="button"
//                   onClick={() => {
//                     setCategory(item);
//                   }}
//                   className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm transition active:scale-95 cursor-pointer select-none ${
//                     category === item
//                       ? "bg-[#244B3A] text-white font-medium shadow-sm"
//                       : "border border-[#E6E3DA] bg-white text-[#5E665E] hover:bg-[#F1F3EC]"
//                   }`}
//                   style={{ WebkitTapHighlightColor: 'transparent' }}
//                 >
//                   {item}
//                 </button>
//               ))}
//             </div>
//           )}

//           {/* Book Cards */}
//           <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-2 md:grid-cols-4 md:gap-7">
//             {filteredBooks.map((book) => (
//               <article key={book.id} className="group min-w-0">
//                 <div className="relative overflow-hidden rounded-2xl bg-[#F0EEE8] p-3">
//                   <img
//                     src={book.cover}
//                     alt={`${book.title} cover`}
//                     loading="lazy"
//                     className="h-56 w-full rounded-xl object-cover shadow-sm transition duration-300 group-hover:scale-[1.03] sm:h-72"
//                   />

//                   <button
//                     onClick={() =>
//                       setSaved((previous) =>
//                         previous.includes(book.id)
//                           ? previous.filter((id) => id !== book.id)
//                           : [...previous, book.id]
//                       )
//                     }
//                     aria-label={
//                       saved.includes(book.id)
//                         ? "Remove from saved books"
//                         : "Save book"
//                     }
//                     className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg shadow-sm transition hover:bg-[#E8EDE3]"
//                   >
//                     {saved.includes(book.id) ? "♥" : "♡"}
//                   </button>
//                 </div>

//                 <div className="mt-4">
//                   <p className="text-xs font-medium uppercase tracking-wider text-[#779477]">
//                     {book.category}
//                   </p>
//                   <h3 className="mt-2 line-clamp-2 font-semibold leading-6">
//                     {book.title}
//                   </h3>
//                   <p className="mt-1 text-sm text-[#77766F]">
//                     {book.author}
//                   </p>
//                   <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#77766F]">
//                     {book.description}
//                   </p>

//                   <button
//                     onClick={() =>
//                       alert(
//                         "The EPUB reader will be connected in the next step."
//                       )
//                     }
//                     className="mt-4 w-full rounded-full border border-[#244B3A] px-4 py-2.5 text-sm font-medium text-[#244B3A] transition hover:bg-[#244B3A] hover:text-white"
//                   >
//                     Read book →
//                   </button>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {filteredBooks.length === 0 && (
//             <div className="py-20 text-center">
//               <p className="text-xl font-semibold">No books found</p>
//               <p className="mt-2 text-sm text-[#77766F]">
//                 {activeNav === "saved"
//                   ? "You haven't saved any books yet. Click the heart icon on any book to save it!"
//                   : "Try another title, author, or category."}
//               </p>
//               <button
//                 onClick={() => {
//                   setSearch("");
//                   setCategory("All Books");
//                   setActiveNav("library");
//                 }}
//                 className="mt-5 rounded-full bg-[#244B3A] px-5 py-3 text-sm text-white"
//               >
//                 Reset filters
//               </button>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-[#244B3A] px-5 py-12 text-white md:px-8">
//         <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-center">
//           <div>
//             <h2 className="text-2xl font-semibold">BookNest 📚</h2>
//             <p className="mt-2 text-sm text-[#D7E0D5]">
//               A quiet corner for curious minds.
//             </p>
//           </div>
//           <p className="text-sm text-[#D7E0D5]">
//             © {currentYear ?? ""} BookNest. Made for book lovers.
//           </p>
//         </div>
//       </footer>

//       {/* Mobile Bottom Navigation */}
//      {/* Mobile Bottom Navigation */}
//       <nav className="fixed bottom-0 left-0 right-0 z-[99999] border-t border-gray-200 bg-[#F7F5F0]/95 backdrop-blur-md pb-[max(env(safe-area-inset-bottom),12px)] pt-2 md:hidden">
//         <div className="grid grid-cols-5 px-2">
//           <button
//             type="button"
//             onClick={() => {
//               setActiveNav("home");
//               window.scrollTo({ top: 0, behavior: "smooth" });
//             }}
//             className={`flex min-h-12 flex-col items-center justify-center gap-1 transition active:scale-95 ${
//               activeNav === "home" ? "text-[#244B3A] font-bold" : "text-[#77766F]"
//             }`}
//           >
//             <House size={22} />
//             <span className="text-[10px]">Home</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => {
//               setActiveNav("search");
//               document.getElementById("library")?.scrollIntoView({
//                 behavior: "smooth",
//               });
//               setTimeout(() => searchRef.current?.focus(), 400);
//             }}
//             className={`flex min-h-12 flex-col items-center justify-center gap-1 transition active:scale-95 ${
//               activeNav === "search" ? "text-[#244B3A] font-bold" : "text-[#77766F]"
//             }`}
//           >
//             <Search size={22} />
//             <span className="text-[10px]">Search</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => {
//               setActiveNav("library");
//               document.getElementById("library")?.scrollIntoView({
//                 behavior: "smooth",
//               });
//             }}
//             className={`flex min-h-12 flex-col items-center justify-center gap-1 transition active:scale-95 ${
//               activeNav === "library" ? "text-[#244B3A] font-bold" : "text-[#77766F]"
//             }`}
//           >
//             <LibraryBig size={22} />
//             <span className="text-[10px]">Library</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => {
//               setActiveNav("saved");
//               document.getElementById("library")?.scrollIntoView({
//                 behavior: "smooth",
//               });
//             }}
//             className={`flex min-h-12 flex-col items-center justify-center gap-1 transition active:scale-95 ${
//               activeNav === "saved" ? "text-[#244B3A] font-bold" : "text-[#77766F]"
//             }`}
//           >
//             <Bookmark size={22} />
//             <span className="text-[10px]">Saved</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => {
//               setActiveNav("profile");
//               window.alert("Profile page coming soon!");
//             }}
//             className={`flex min-h-12 flex-col items-center justify-center gap-1 transition active:scale-95 ${
//               activeNav === "profile" ? "text-[#244B3A] font-bold" : "text-[#77766F]"
//             }`}
//           >
//             <UserRound size={22} />
//             <span className="text-[10px]">Profile</span>
//           {/* </button> */}
//         </div>
//       </nav>
//     </main>
//   );
// }




// "use client";

// import { useMemo, useRef, useState, useEffect } from "react";
// import Link from "next/link";
// import {
//   House,
//   Search,
//   LibraryBig,
//   Bookmark,
//   UserRound,
// } from "lucide-react";

// const books = [
//   {
//     id: 1,
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     category: "Romance",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
//     description: "A timeless classic about love and society.",
//   },
//   {
//     id: 2,
//     title: "Alice in Wonderland",
//     author: "Lewis Carroll",
//     category: "Fantasy",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780141321073-L.jpg",
//     description: "A magical journey into a curious world.",
//   },
//   {
//     id: 3,
//     title: "Frankenstein",
//     author: "Mary Shelley",
//     category: "Fiction",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780141439471-L.jpg",
//     description: "A classic tale of ambition and consequence.",
//   },
//   {
//     id: 4,
//     title: "The Adventures of Sherlock Holmes",
//     author: "Arthur Conan Doyle",
//     category: "Mystery",
//     cover:
//       "https://covers.openlibrary.org/b/isbn/9780140439083-L.jpg",
//     description: "Solve mysteries with the legendary detective.",
//   },
// ];

// const categories = ["All Books", "Fiction", "Fantasy", "Mystery", "Romance"];

// export default function Home() {
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All Books");
//   const [saved, setSaved] = useState<number[]>([]);
//   const [activeNav, setActiveNav] = useState("home");
//   const [currentYear, setCurrentYear] = useState<number | null>(null);

//   useEffect(() => {
//     setCurrentYear(new Date().getFullYear());
//   }, []);

//   const searchRef = useRef<HTMLInputElement>(null);

//   const filteredBooks = useMemo(() => {
//     return books.filter((book) => {
//       const matchesSearch = `${book.title} ${book.author}`
//         .toLowerCase()
//         .includes(search.toLowerCase());

//       const matchesCategory =
//         category === "All Books" || book.category === category;

//       const matchesSaved =
//         activeNav !== "saved" || saved.includes(book.id);

//       return matchesSearch && matchesCategory && matchesSaved;
//     });
//   }, [search, category, activeNav, saved]);

//   return (
//     <div className="min-h-screen bg-[#F7F5F0] text-[#243D30] flex flex-col selection:bg-[#244B3A] selection:text-white">
//       {/* Navbar */}
//       <header className="border-b border-[#E6E3DA] bg-[#F7F5F0] sticky top-0 z-30">
//         <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
//           <a href="#" className="flex items-center gap-3">
//             <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#244B3A] text-lg text-white">
//               📖
//             </span>
//             <span>
//               <span className="block text-xl font-bold tracking-tight">
//                 BookNest
//               </span>
//               <span className="text-[9px] tracking-[0.2em] text-[#77766F]">
//                 YOUR READING SPACE
//               </span>
//             </span>
//           </a>

//           <div className="hidden items-center gap-8 text-sm font-medium md:flex">
//             <a href="#home" className="hover:text-[#72916D]">
//               Home
//             </a>
//             <a href="#library" className="hover:text-[#72916D]">
//               Explore
//             </a>
//             <a href="#library" className="hover:text-[#72916D]">
//               Library
//             </a>
//           </div>

//           <button
//             type="button"
//             onClick={() =>
//               alert("Login feature will be added in a future step!")
//             }
//             className="rounded-full bg-[#244B3A] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#35634D] cursor-pointer"
//           >
//             Sign in
//           </button>
//         </nav>
//       </header>

//       {/* Main Container with generous bottom padding for mobile navigation */}
//       <main className="flex-1 pb-32 md:pb-0">
//         {/* Hero */}
//         <section
//           id="home"
//           className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-2 md:px-8 md:py-24"
//         >
//           <div>
//             <p className="mb-4 text-xs font-semibold tracking-[0.22em] text-[#668168]">
//               YOUR PERSONAL READING SPACE
//             </p>

//             <h1 className="max-w-xl text-4xl font-semibold leading-[1.12] tracking-tight md:text-7xl">
//               Get lost in a <span className="text-[#779477]">good book.</span>
//             </h1>

//             <p className="mt-4 max-w-lg text-base leading-7 text-[#77766F] md:text-lg">
//               Discover beautiful stories, explore new worlds, and find your next
//               favourite read. Your next chapter starts here.
//             </p>

//             <a
//               href="#library"
//               className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#244B3A] px-7 py-3.5 font-medium text-white transition hover:bg-[#35634D]"
//             >
//               Explore the library <span aria-hidden="true">→</span>
//             </a>

//             <div className="mt-8 flex gap-8 text-sm text-[#77766F]">
//               <div>
//                 <p className="text-2xl font-semibold text-[#244B3A]">4+</p>
//                 <p>Featured books</p>
//               </div>
//               <div>
//                 <p className="text-2xl font-semibold text-[#244B3A]">5</p>
//                 <p>Categories</p>
//               </div>
//               <div>
//                 <p className="text-2xl font-semibold text-[#244B3A]">EPUB</p>
//                 <p>Reading format</p>
//               </div>
//             </div>
//           </div>

//           <div className="relative mx-auto w-full max-w-lg">
//             <div className="absolute inset-5 rounded-[40%] bg-[#E4EADD] blur-2xl -z-10" />
//             <div className="relative grid grid-cols-2 items-center gap-4 p-5">
//               <div className="mt-12 rotate-[-7deg] overflow-hidden rounded-2xl bg-white p-2 shadow-xl">
//                 <img
//                   src={books[0].cover}
//                   alt="Pride and Prejudice book cover"
//                   className="h-56 w-full rounded-xl object-cover"
//                 />
//               </div>
//               <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-xl">
//                 <img
//                   src={books[1].cover}
//                   alt="Alice in Wonderland book cover"
//                   className="h-64 w-full rounded-xl object-cover"
//                 />
//               </div>
//               <div className="col-span-2 mx-auto -mt-1 rounded-full border border-[#DDE4D7] bg-white/90 px-5 py-3 text-sm shadow-sm">
//                 ✨ A little reading, every day.
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Library Section */}
//         <section id="library" className="bg-white py-14 md:py-20">
//           <div className="mx-auto max-w-7xl px-5 md:px-8">
//             <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
//               <div>
//                 <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[#779477]">
//                   FIND YOUR NEXT STORY
//                 </p>
//                 <h2 className="text-3xl font-semibold md:text-4xl">
//                   {activeNav === "saved" ? "Your Saved Books" : "Explore the library"}
//                 </h2>
//                 <p className="mt-2 text-[#77766F]">
//                   {activeNav === "saved"
//                     ? "Books you have bookmarked for later."
//                     : "Stories worth staying up late for."}
//                 </p>
//               </div>

//               {/* Search Bar */}
//               <div className="flex w-full items-center gap-3 rounded-full border border-[#E6E3DA] bg-[#F7F5F0] px-5 py-3 md:max-w-sm">
//                 <span aria-hidden="true">⌕</span>
//                 <input
//                   ref={searchRef}
//                   type="text"
//                   inputMode="search"
//                   value={search}
//                   onChange={(event) => setSearch(event.target.value)}
//                   placeholder="Search books or authors..."
//                   aria-label="Search books or authors"
//                   className="w-full bg-transparent text-sm outline-none placeholder:text-[#99968D]"
//                 />
//                 {search && (
//                   <button
//                     type="button"
//                     onClick={() => setSearch("")}
//                     aria-label="Clear search"
//                     className="text-[#77766F] p-1 cursor-pointer"
//                   >
//                     ×
//                   </button>
//                 )}
//               </div>
//             </div>

//             {/* Categories Filter */}
//             {activeNav !== "saved" && (
//               <div className="mt-6 flex gap-3 overflow-x-auto pb-2 scrollbar-none">
//                 {categories.map((item) => (
//                   <button
//                     key={item}
//                     type="button"
//                     onClick={() => setCategory(item)}
//                     className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm transition cursor-pointer shrink-0 ${
//                       category === item
//                         ? "bg-[#244B3A] text-white shadow-sm"
//                         : "border border-[#E6E3DA] bg-white text-[#5E665E] hover:bg-[#F1F3EC]"
//                     }`}
//                   >
//                     {item}
//                   </button>
//                 ))}
//               </div>
//             )}

//             {/* Book Cards Grid */}
//             <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-4 md:gap-7">
//               {filteredBooks.map((book) => (
//                 <article key={book.id} className="group min-w-0 flex flex-col justify-between">
//                   <div>
//                     <div className="relative overflow-hidden rounded-2xl bg-[#F0EEE8] p-2.5">
//                       <img
//                         src={book.cover}
//                         alt={`${book.title} cover`}
//                         loading="lazy"
//                         className="h-48 w-full rounded-xl object-cover shadow-sm transition duration-300 group-hover:scale-[1.03] sm:h-72"
//                       />

//                       <button
//                         type="button"
//                         onClick={() =>
//                           setSaved((previous) =>
//                             previous.includes(book.id)
//                               ? previous.filter((id) => id !== book.id)
//                               : [...previous, book.id]
//                           )
//                         }
//                         aria-label={
//                           saved.includes(book.id)
//                             ? "Remove from saved books"
//                             : "Save book"
//                         }
//                         className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg shadow-md transition hover:bg-[#E8EDE3] cursor-pointer"
//                       >
//                         {saved.includes(book.id) ? "♥" : "♡"}
//                       </button>
//                     </div>

//                     <div className="mt-3">
//                       <p className="text-[10px] font-medium uppercase tracking-wider text-[#779477]">
//                         {book.category}
//                       </p>
//                       <h3 className="mt-1 line-clamp-2 font-semibold text-sm sm:text-base leading-snug">
//                         {book.title}
//                       </h3>
//                       <p className="mt-0.5 text-xs sm:text-sm text-[#77766F]">
//                         {book.author}
//                       </p>
//                     </div>
//                   </div>

//                   <Link
//                     href={`/reader/${book.id}`}
//                     className="mt-3 flex items-center justify-center w-full rounded-full border border-[#244B3A] px-3 py-2 text-xs sm:text-sm font-medium text-[#244B3A] transition hover:bg-[#244B3A] hover:text-white cursor-pointer"
//                   >
//                     Read book →
//                   </Link>
//                 </article>
//               ))}
//             </div>

//             {filteredBooks.length === 0 && (
//               <div className="py-16 text-center">
//                 <p className="text-lg font-semibold">No books found</p>
//                 <p className="mt-1 text-sm text-[#77766F]">
//                   {activeNav === "saved"
//                     ? "You haven't saved any books yet. Tap the heart icon on any book to save it!"
//                     : "Try another title, author, or category."}
//                 </p>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSearch("");
//                     setCategory("All Books");
//                     setActiveNav("library");
//                   }}
//                   className="mt-4 rounded-full bg-[#244B3A] px-5 py-2.5 text-sm text-white cursor-pointer"
//                 >
//                   Reset filters
//                 </button>
//               </div>
//             )}
//           </div>
//         </section>

//         {/* Footer */}
//         <footer className="bg-[#244B3A] px-5 py-10 text-white md:px-8">
//           <div className="mx-auto max-w-7xl flex flex-col justify-between gap-4 md:flex-row md:items-center">
//             <div>
//               <h2 className="text-xl font-semibold">BookNest 📚</h2>
//               <p className="mt-1 text-xs text-[#D7E0D5]">
//                 A quiet corner for curious minds.
//               </p>
//             </div>
//             <p className="text-xs text-[#D7E0D5]">
//               © {currentYear ?? ""} BookNest. Made for book lovers.
//             </p>
//           </div>
//         </footer>
//       </main>

//       {/* Mobile Bottom Navigation Bar - Strict z-index and touch registration */}
//       <nav 
//         className="fixed bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-[#F7F5F0] shadow-2xl md:hidden"
//         style={{ paddingBottom: 'env(safe-area-inset-bottom, 12px)' }}
//       >
//         <div className="grid grid-cols-5 h-16">
//           <button
//             type="button"
//             onClick={() => {
//               setActiveNav("home");
//               window.scrollTo({ top: 0, behavior: "smooth" });
//             }}
//             className={`flex flex-col items-center justify-center gap-1 cursor-pointer active:bg-gray-200/50 ${
//               activeNav === "home" ? "text-[#244B3A] font-bold" : "text-[#77766F]"
//             }`}
//           >
//             <House size={20} />
//             <span className="text-[10px]">Home</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => {
//               setActiveNav("search");
//               document.getElementById("library")?.scrollIntoView({
//                 behavior: "smooth",
//               });
//               setTimeout(() => searchRef.current?.focus(), 150);
//             }}
//             className={`flex flex-col items-center justify-center gap-1 cursor-pointer active:bg-gray-200/50 ${
//               activeNav === "search" ? "text-[#244B3A] font-bold" : "text-[#77766F]"
//             }`}
//           >
//             <Search size={20} />
//             <span className="text-[10px]">Search</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => {
//               setActiveNav("library");
//               document.getElementById("library")?.scrollIntoView({
//                 behavior: "smooth",
//               });
//             }}
//             className={`flex flex-col items-center justify-center gap-1 cursor-pointer active:bg-gray-200/50 ${
//               activeNav === "library" ? "text-[#244B3A] font-bold" : "text-[#77766F]"
//             }`}
//           >
//             <LibraryBig size={20} />
//             <span className="text-[10px]">Library</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => {
//               setActiveNav("saved");
//               document.getElementById("library")?.scrollIntoView({
//                 behavior: "smooth",
//               });
//             }}
//             className={`flex flex-col items-center justify-center gap-1 cursor-pointer active:bg-gray-200/50 ${
//               activeNav === "saved" ? "text-[#244B3A] font-bold" : "text-[#77766F]"
//             }`}
//           >
//             <Bookmark size={20} />
//             <span className="text-[10px]">Saved</span>
//           </button>

//           <button
//             type="button"
//             onClick={() => {
//               setActiveNav("profile");
//               window.alert("Profile page coming soon!");
//             }}
//             className={`flex flex-col items-center justify-center gap-1 cursor-pointer active:bg-gray-200/50 ${
//               activeNav === "profile" ? "text-[#244B3A] font-bold" : "text-[#77766F]"
//             }`}
//           >
//             <UserRound size={20} />
//             <span className="text-[10px]">Profile</span>
//           </button>
//         </div>
//       </nav>
//     </div>
//   );
// }


//correct code =================================

// "use client";

// import { useMemo, useRef, useState, useEffect } from "react";
// import Link from "next/link";
// import {
//   House,
//   Search,
//   LibraryBig,
//   Bookmark,
//   UserRound,
// } from "lucide-react";

// type Book = {
//   id: number;
//   title: string;
//   author: string;
//   category: string;
//   cover: string;
//   description: string;
// };

// const categories = [
//   "All Books",
//   "Fiction",
//   "Fantasy",
//   "Mystery",
//   "Romance",
// ];

// export default function Home() {
//   const [books, setBooks] = useState<Book[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All Books");
//   const [saved, setSaved] = useState<number[]>([]);
//   const [activeNav, setActiveNav] = useState("home");
//   const [currentYear, setCurrentYear] = useState<number | null>(null);

//   const searchRef = useRef<HTMLInputElement>(null);

//   useEffect(() => {
//     setCurrentYear(new Date().getFullYear());
//   }, []);

//   useEffect(() => {
//     let cancelled = false;

//     async function loadBooks() {
//       try {
//         // const response = await fetch("/api/books");

//         // if (!response.ok) {
//         //   throw new Error("Failed to fetch books");
//         // }

//         // const data = await response.json();
//         const response = await fetch("/api/books");

// if (!response.ok) {
//   throw new Error(`Failed to fetch books: ${response.status}`);
// }

// const data: unknown = await response.json();

//         // if (!Array.isArray(data.books)) {
//         //   throw new Error("Invalid books response");
//         // }

//         // if (!cancelled) {
//         //   setBooks(data.books);
//         //   setError("");
//         // }
//         if (
//   typeof data !== "object" ||
//   data === null ||
//   !("books" in data) ||
//   !Array.isArray(data.books)
// ) {
//   throw new Error("Invalid books response");
// }
// if (!cancelled) {
//   setBooks(data.books as Book[]);
//   setError("");
// }
//       } catch {
//         if (!cancelled) {
//           setError("Books load nahi hui. API check karo.");
//         }
//       } finally {
//         if (!cancelled) {
//           setLoading(false);
//         }
//       }
//     }

//     loadBooks();

//     return () => {
//       cancelled = true;
//     };
//   }, []);

//   const filteredBooks = useMemo(() => {
//     return books.filter((book) => {
//       const matchesSearch =
//         `${book.title} ${book.author}`
//           .toLowerCase()
//           .includes(search.toLowerCase());

//       const matchesCategory =
//         category === "All Books" || book.category === category;

//       const matchesSaved =
//         activeNav !== "saved" || saved.includes(book.id);

//       return matchesSearch && matchesCategory && matchesSaved;
//     });
//   }, [books, search, category, activeNav, saved]);

//   const openLibrary = (focusSearch = false) => {
//   setActiveNav("home");

//   document.getElementById("library")?.scrollIntoView({
//     behavior: "smooth",
//   });

//   if (focusSearch) {
//     searchRef.current?.focus();
//   }
// };

//   return (
//     <main className="min-h-screen bg-[#F7F5F0] text-[#243D30]">
//       <header className="sticky top-0 z-30 border-b bg-[#F7F5F0] p-5">
//         <nav className="mx-auto flex max-w-7xl items-center justify-between">
//           <Link href="/" className="text-2xl font-bold">
//             📖 BookNest
//           </Link>

//           <Link
//             href="/login"
//             className="rounded-full bg-[#244B3A] px-5 py-2 text-white"
//              >
//             Sign in
//           </Link>
//         </nav>
//       </header>

//       <section id="home" className="mx-auto max-w-7xl px-5 py-16">
//         <p className="text-sm font-semibold tracking-widest text-[#779477]">
//           YOUR PERSONAL READING SPACE
//         </p>

//         <h1 className="mt-4 text-4xl font-bold md:text-6xl">
//           Get lost in a{" "}
//           <span className="text-[#779477]">good book.</span>
//         </h1>

//         <p className="mt-4 text-[#77766F]">
//           Discover beautiful stories and find your next favourite read.
//         </p>

//         <a
//           href="#library"
//           className="mt-6 inline-block rounded-full bg-[#244B3A] px-6 py-3 text-white"
//         >
//           Explore the library →
//         </a>

//         <p className="mt-6 text-sm text-[#77766F]">
//           {loading ? "Loading books..." : `${books.length} books available`}
//         </p>
//       </section>

//       <section id="library" className="bg-white px-5 py-12">
//         <div className="mx-auto max-w-7xl">
//           <h2 className="text-3xl font-bold">Explore the library</h2>

//           <div className="mt-6 flex items-center gap-3 rounded-full border p-3 md:max-w-md">
//             <Search size={20} />

//             <input
//               ref={searchRef}
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               placeholder="Search books or authors..."
//               className="w-full bg-transparent outline-none"
//             />
//           </div>

//           <div className="mt-5 flex gap-3 overflow-x-auto">
//             {categories.map((item) => (
//               <button
//                 key={item}
//                 onClick={() => setCategory(item)}
//                 className={`shrink-0 rounded-full border px-4 py-2 ${
//                   category === item
//                     ? "bg-[#244B3A] text-white"
//                     : "bg-white text-[#243D30]"
//                 }`}
//               >
//                 {item}
//               </button>
//             ))}
//           </div>

//           {loading && <p className="mt-8">Loading books...</p>}

//           {!loading && error && (
//             <p role="alert" className="mt-8 text-red-600">
//               {error}
//             </p>
//           )}

//           {!loading && !error && (
//             <div className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
//               {filteredBooks.map((book) => (
//                 <article key={book.id} className="min-w-0">
//                   <div className="relative rounded-xl bg-[#F0EEE8] p-2">
//                     <img
//                       src={book.cover || "/book-placeholder.png"}
//                       alt={`${book.title} cover`}
//                       className="h-56 w-full rounded-lg object-cover"
//                     />

//                     {/* <button
//                       onClick={() =>
//                         setSaved((previous) =>
//                           previous.includes(book.id)
//                             ? previous.filter((id) => id !== book.id)
//                             : [...previous, book.id]
//                         )
//                       }
//                       aria-label="Save book"
//                       className="absolute right-4 top-4 rounded-full bg-white p-2"
//                     >
//                       {saved.includes(book.id) ? "♥" : "♡"}
//                     </button> */}

//                     <button
//   onClick={() =>
//     setSaved((previous) =>
//       previous.includes(book.id)
//         ? previous.filter((id) => id !== book.id)
//         : [...previous, book.id]
//     )
//   }
//   aria-label={
//     saved.includes(book.id)
//       ? `Remove ${book.title} from saved books`
//       : `Save ${book.title}`
//   }
//   aria-pressed={saved.includes(book.id)}
//   className="absolute right-4 top-4 rounded-full bg-white p-2"
// >
//   {saved.includes(book.id) ? "♥" : "♡"}
// </button>
//                   </div>

//                   <p className="mt-3 text-xs uppercase text-[#779477]">
//                     {book.category}
//                   </p>

//                   <h3 className="mt-1 font-semibold">{book.title}</h3>
//                   <p className="text-sm text-[#77766F]">{book.author}</p>

//                   <Link
//                     href={`/reader/${book.id}`}
//                     className="mt-3 block rounded-full border border-[#244B3A] p-2 text-center text-sm"
//                   >
//                     Read book →
//                   </Link>
//                 </article>
//               ))}
//             </div>
//           )}

//           {!loading && !error && filteredBooks.length === 0 && (
//             <p className="py-12 text-center">No books found.</p>
//           )}
//         </div>
//       </section>

//       <footer className="bg-[#244B3A] p-8 text-center text-white">
//         © {currentYear ?? ""} BookNest. Made for book lovers.
//       </footer>

//       <nav className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-5 border-t bg-[#F7F5F0] py-3 md:hidden">
//         <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
//           <House className="mx-auto" size={20} />
//           <span className="text-xs">Home</span>
//         </button>

//         {/* <button
//           onClick={() => {
//             document.getElementById("library")?.scrollIntoView();
//             searchRef.current?.focus();
//           }}
//         >
//           <Search className="mx-auto" size={20} />
//           <span className="text-xs">Search</span>
//         </button>

//         <button
//           onClick={() =>
//             document.getElementById("library")?.scrollIntoView()
//           }
//         >
//           <LibraryBig className="mx-auto" size={20} />
//           <span className="text-xs">Library</span>
//         </button>

//         <button
//           onClick={() => {
//             setActiveNav("saved");
//             document.getElementById("library")?.scrollIntoView();
//           }}
//         >
//           <Bookmark className="mx-auto" size={20} />
//           <span className="text-xs">Saved</span>
//         </button> */}

//         <button onClick={() => openLibrary(true)}>
//   <Search className="mx-auto" size={20} />
//   <span className="text-xs">Search</span>
// </button>

// <button onClick={() => openLibrary()}>
//   <LibraryBig className="mx-auto" size={20} />
//   <span className="text-xs">Library</span>
// </button>

// <button
//   onClick={() => {
//     setActiveNav("saved");
//     document.getElementById("library")?.scrollIntoView({
//       behavior: "smooth",
//     });
//   }}
// >
//   <Bookmark className="mx-auto" size={20} />
//   <span className="text-xs">Saved</span>
// </button>

//         <button onClick={() => alert("Profile coming soon!")}>
//           <UserRound className="mx-auto" size={20} />
//           <span className="text-xs">Profile</span>
//         </button>
//       </nav>
//     </main>
//   );
// }



// "use client";

// import { useEffect, useMemo, useRef, useState } from "react";
// import Link from "next/link";
// import {
//   House,
//   Search,
//   LibraryBig,
//   Bookmark,
//   UserRound,
//   Plus,
//   SlidersHorizontal,
//   BookOpen,
//   Sparkles,
//   ArrowRight,
//   X,
//   Heart,
// } from "lucide-react";

// type Book = {
//   id: number;
//   title: string;
//   author: string;
//   category: string;
//   cover: string;
//   description: string;
//   content?: string;
//   format?: "text" | "pdf" | "epub";
//   status?: "draft" | "published";
// };

// const categories = [
//   "All Books",
//   "Fiction",
//   "Fantasy",
//   "Mystery",
//   "Romance",
//   "Science",
//   "Technology",
//   "Business",
//   "Education",
// ];

// type SortOption = "recent" | "title" | "author";

// export default function Home() {
//   const [books, setBooks] = useState<Book[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");
//   const [category, setCategory] = useState("All Books");
//   const [saved, setSaved] = useState<number[]>([]);
//   const [activeNav, setActiveNav] = useState("home");
//   const [sortBy, setSortBy] = useState<SortOption>("recent");
//   const [currentYear, setCurrentYear] = useState<number | null>(null);
//   const [showFilters, setShowFilters] = useState(false);

//   const searchRef = useRef<HTMLInputElement>(null);

//   useEffect(() => {
//     setCurrentYear(new Date().getFullYear());

//     try {
//       const stored = localStorage.getItem("booknest-saved-books");
//       if (stored) {
//         const parsed: unknown = JSON.parse(stored);

//         if (
//           Array.isArray(parsed) &&
//           parsed.every((id) => typeof id === "number")
//         ) {
//           setSaved(parsed);
//         }
//       }
//     } catch {
//       // Ignore invalid local saved-book data.
//     }
//   }, []);

//   useEffect(() => {
//     const controller = new AbortController();

//     async function loadBooks() {
//       try {
//         setLoading(true);
//         setError("");

//         const response = await fetch("/api/books", {
//           signal: controller.signal,
//         });

//         if (!response.ok) {
//           throw new Error(`Request failed (${response.status})`);
//         }

//         const data: unknown = await response.json();

//         if (
//           typeof data !== "object" ||
//           data === null ||
//           !("books" in data) ||
//           !Array.isArray(data.books)
//         ) {
//           throw new Error("Invalid books response");
//         }

//         const validBooks = (data.books as Book[]).filter(
//           (book) =>
//             book &&
//             typeof book.id === "number" &&
//             typeof book.title === "string" &&
//             typeof book.author === "string"
//         );

//         if (!controller.signal.aborted) {
//           setBooks(validBooks);
//         }
//       } catch (err) {
//         if (
//           err instanceof Error &&
//           err.name === "AbortError"
//         ) {
//           return;
//         }

//         if (!controller.signal.aborted) {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "Unable to load your library."
//           );
//         }
//       } finally {
//         if (!controller.signal.aborted) {
//           setLoading(false);
//         }
//       }
//     }

//     loadBooks();

//     return () => controller.abort();
//   }, []);

//   function toggleSaved(id: number) {
//     setSaved((previous) => {
//       const next = previous.includes(id)
//         ? previous.filter((item) => item !== id)
//         : [...previous, id];

//       try {
//         localStorage.setItem(
//           "booknest-saved-books",
//           JSON.stringify(next)
//         );
//       } catch {
//         // Saved state still works for this session.
//       }

//       return next;
//     });
//   }

//   const publishedBooks = useMemo(
//     () => books.filter((book) => book.status !== "draft"),
//     [books]
//   );

//   const availableCategories = useMemo(() => {
//     const values = publishedBooks
//       .map((book) => book.category)
//       .filter((value): value is string => Boolean(value));

//     return [
//       "All Books",
//       ...Array.from(new Set([...categories.slice(1), ...values])),
//     ];
//   }, [publishedBooks]);

//   const filteredBooks = useMemo(() => {
//     const result = publishedBooks.filter((book) => {
//       const query = search.trim().toLowerCase();

//       const matchesSearch =
//         !query ||
//         `${book.title} ${book.author} ${book.category} ${book.description || ""}`
//           .toLowerCase()
//           .includes(query);

//       const matchesCategory =
//         category === "All Books" || book.category === category;

//       const matchesSaved =
//         activeNav !== "saved" || saved.includes(book.id);

//       return matchesSearch && matchesCategory && matchesSaved;
//     });

//     return [...result].sort((a, b) => {
//       if (sortBy === "title") {
//         return a.title.localeCompare(b.title);
//       }

//       if (sortBy === "author") {
//         return a.author.localeCompare(b.author);
//       }

//       // The API currently has no createdAt field.
//       // Preserve API order as the default.
//       return publishedBooks.findIndex((book) => book.id === a.id) -
//         publishedBooks.findIndex((book) => book.id === b.id);
//     });
//   }, [
//     publishedBooks,
//     search,
//     category,
//     activeNav,
//     saved,
//     sortBy,
//   ]);

//   const featuredBook = publishedBooks[0];

//   function openLibrary(focusSearch = false) {
//     setActiveNav("home");

//     document.getElementById("library")?.scrollIntoView({
//       behavior: "smooth",
//     });

//     if (focusSearch) {
//       window.setTimeout(() => searchRef.current?.focus(), 300);
//     }
//   }

//   function openSaved() {
//     setActiveNav("saved");
//     document.getElementById("library")?.scrollIntoView({
//       behavior: "smooth",
//     });
//   }

//   return (
//     <main className="min-h-screen bg-[#F7F5F0] pb-24 text-[#243D30] md:pb-0">
//       {/* Header */}
//       <header className="sticky top-0 z-30 border-b border-[#E8E5DC] bg-[#F7F5F0]/95 px-4 py-4 backdrop-blur-md sm:px-6">
//         <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4">
//           <Link href="/" className="flex items-center gap-2 text-xl font-bold sm:text-2xl">
//             <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#244B3A] text-white">
//               <BookOpen size={22} />
//             </span>
//             BookNest
//           </Link>

//           <div className="hidden items-center gap-7 text-sm md:flex">
//             <button onClick={() => openLibrary()} className="hover:text-[#779477]">
//               Explore
//             </button>
//             <button onClick={openSaved} className="hover:text-[#779477]">
//               Saved books
//             </button>
//           </div>

//           <div className="flex items-center gap-2">
//             <Link
//               href="/admin/books"
//               className="hidden items-center gap-2 rounded-full border border-[#D8DCD3] px-4 py-2 text-sm font-medium hover:bg-white sm:flex"
//             >
//               <Plus size={16} />
//               Add book
//             </Link>

//             <Link
//               href="/login"
//               className="rounded-full bg-[#244B3A] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#193729]"
//             >
//               Sign in
//             </Link>
//           </div>
//         </nav>
//       </header>

//       {/* Hero */}
//       <section className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-20">
//         <div>
//           <p className="inline-flex items-center gap-2 rounded-full border border-[#DDE3D8] bg-white px-4 py-2 text-xs font-semibold tracking-widest text-[#58745D]">
//             <Sparkles size={15} />
//             YOUR PERSONAL READING SPACE
//           </p>

//           <h1 className="mt-6 max-w-2xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
//             A little time.
//             <br />
//             <span className="text-[#779477]">A whole new world.</span>
//           </h1>

//           <p className="mt-5 max-w-lg text-base leading-7 text-[#77766F] sm:text-lg">
//             Discover your next favourite story, explore new ideas,
//             and build a reading habit that stays with you.
//           </p>

//           <div className="mt-8 flex flex-wrap gap-3">
//             <button
//               onClick={() => openLibrary()}
//               className="rounded-full bg-[#244B3A] px-6 py-3.5 font-medium text-white transition hover:bg-[#193729]"
//             >
//               Explore library <ArrowRight className="ml-2 inline" size={18} />
//             </button>

//             <button
//               onClick={() => openLibrary(true)}
//               className="rounded-full border border-[#D8DCD3] bg-white px-6 py-3.5 font-medium transition hover:bg-[#F0EEE8]"
//             >
//               <Search className="mr-2 inline" size={17} />
//               Find a book
//             </button>
//           </div>

//           <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
//             <div>
//               <p className="text-2xl font-bold">{publishedBooks.length}</p>
//               <p className="mt-1 text-sm text-[#77766F]">Books to explore</p>
//             </div>
//             <div>
//               <p className="text-2xl font-bold">{availableCategories.length - 1}</p>
//               <p className="mt-1 text-sm text-[#77766F]">Genre options</p>
//             </div>
//             <div>
//               <p className="text-2xl font-bold">{saved.length}</p>
//               <p className="mt-1 text-sm text-[#77766F]">Your saved books</p>
//             </div>
//           </div>
//         </div>

//         {/* Featured book */}
//         <div className="relative">
//           <div className="absolute -right-3 top-5 h-40 w-40 rounded-full bg-[#DDE5D6] blur-3xl sm:-right-5" />

//           <div className="relative overflow-hidden rounded-[28px] border border-[#E5E1D8] bg-white p-5 shadow-sm sm:p-8">
//             <div className="flex items-center justify-between">
//               <span className="flex items-center gap-2 text-sm font-semibold">
//                 <Sparkles size={17} className="text-[#779477]" />
//                 Featured discovery
//               </span>
//               <span className="rounded-full bg-[#F0EEE8] px-3 py-1 text-xs">
//                 {featuredBook ? "Editor's pick" : "Coming soon"}
//               </span>
//             </div>

//             {featuredBook ? (
//               <div className="mt-6 flex items-center gap-5 sm:gap-7">
//                 <img
//                   src={featuredBook.cover || "/book-placeholder.png"}
//                   alt={`${featuredBook.title} cover`}
//                   className="h-52 w-36 shrink-0 rounded-xl bg-[#F0EEE8] object-cover shadow-md sm:h-64 sm:w-44"
//                 />

//                 <div className="min-w-0">
//                   <p className="text-xs font-semibold uppercase tracking-widest text-[#779477]">
//                     {featuredBook.category}
//                   </p>
//                   <h2 className="mt-3 text-xl font-bold leading-snug sm:text-2xl">
//                     {featuredBook.title}
//                   </h2>
//                   <p className="mt-2 text-sm text-[#77766F]">
//                     {featuredBook.author}
//                   </p>
//                   <p className="mt-4 line-clamp-3 text-sm leading-6 text-[#77766F]">
//                     {featuredBook.description || "Discover this book in the BookNest library."}
//                   </p>
//                   <Link
//                     href={`/read/${featuredBook.id}`}
//                     className="mt-5 inline-flex items-center rounded-full bg-[#244B3A] px-4 py-2.5 text-sm font-medium text-white"
//                   >
//                     Start reading <ArrowRight className="ml-2" size={16} />
//                   </Link>
//                 </div>
//               </div>
//             ) : (
//               <div className="py-14 text-center">
//                 <BookOpen className="mx-auto text-[#779477]" size={42} />
//                 <p className="mt-4 font-semibold">Your next read starts here</p>
//                 <p className="mt-2 text-sm text-[#77766F]">
//                   Add books to your library to feature them here.
//                 </p>
//                 <Link href="/admin/books" className="mt-4 inline-block underline">
//                   Add your first book
//                 </Link>
//               </div>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* Library */}
//       <section id="library" className="scroll-mt-24 bg-white px-5 py-12 sm:px-8 sm:py-16">
//         <div className="mx-auto max-w-7xl">
//           <div className="flex flex-wrap items-end justify-between gap-4">
//             <div>
//               <p className="text-xs font-semibold tracking-widest text-[#779477]">
//                 FIND YOUR NEXT READ
//               </p>
//               <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
//                 {activeNav === "saved" ? "Your saved books" : "Explore the library"}
//               </h2>
//               <p className="mt-3 text-sm text-[#77766F]">
//                 {activeNav === "saved"
//                   ? "The books you've bookmarked for later."
//                   : "Stories, knowledge, and inspiration in one place."}
//               </p>
//             </div>

//             <button
//               onClick={() => setShowFilters((value) => !value)}
//               className="flex items-center gap-2 rounded-full border border-[#D8DCD3] px-4 py-2.5 text-sm"
//             >
//               <SlidersHorizontal size={16} />
//               Filters
//             </button>
//           </div>

//           {/* Search */}
//           <div className="mt-7 flex items-center gap-3 rounded-2xl border border-[#E5E1D8] bg-[#FAF9F6] px-4 py-3.5 md:max-w-xl">
//             <Search size={20} className="shrink-0 text-[#779477]" />
//             <input
//               ref={searchRef}
//               value={search}
//               onChange={(event) => setSearch(event.target.value)}
//               placeholder="Search titles, authors, genres..."
//               className="w-full bg-transparent text-sm outline-none"
//             />
//             {search && (
//               <button
//                 onClick={() => setSearch("")}
//                 aria-label="Clear search"
//               >
//                 <X size={17} />
//               </button>
//             )}
//           </div>

//           {/* Categories */}
//           <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
//             {availableCategories.map((item) => (
//               <button
//                 key={item}
//                 onClick={() => setCategory(item)}
//                 className={`shrink-0 rounded-full border px-4 py-2 text-sm transition ${
//                   category === item
//                     ? "border-[#244B3A] bg-[#244B3A] text-white"
//                     : "border-[#E5E1D8] bg-white hover:bg-[#F7F5F0]"
//                 }`}
//               >
//                 {item}
//               </button>
//             ))}
//           </div>

//           {showFilters && (
//             <div className="mt-4 flex flex-wrap items-center gap-4 rounded-xl bg-[#F7F5F0] p-4">
//               <label className="text-sm font-medium">
//                 Sort by
//                 <select
//                   value={sortBy}
//                   onChange={(event) =>
//                     setSortBy(event.target.value as SortOption)
//                   }
//                   className="ml-3 rounded-lg border bg-white px-3 py-2 font-normal"
//                 >
//                   <option value="recent">Library order</option>
//                   <option value="title">Title A–Z</option>
//                   <option value="author">Author A–Z</option>
//                 </select>
//               </label>

//               <button
//                 onClick={() => {
//                   setSearch("");
//                   setCategory("All Books");
//                   setSortBy("recent");
//                   setActiveNav("home");
//                 }}
//                 className="text-sm underline"
//               >
//                 Reset filters
//               </button>
//             </div>
//           )}

//           <div className="mt-8 flex items-center justify-between">
//             <p className="text-sm text-[#77766F]">
//               {loading ? "Loading your collection..." : `${filteredBooks.length} books found`}
//             </p>

//             {activeNav === "saved" && (
//               <button
//                 onClick={() => setActiveNav("home")}
//                 className="text-sm underline"
//               >
//                 View all books
//               </button>
//             )}
//           </div>

//           {error && (
//             <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-700">
//               {error}
//               <button
//                 onClick={() => window.location.reload()}
//                 className="ml-3 underline"
//               >
//                 Retry
//               </button>
//             </div>
//           )}

//           {loading && (
//             <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
//               {Array.from({ length: 10 }).map((_, index) => (
//                 <div key={index} className="animate-pulse">
//                   <div className="aspect-\[3/4] rounded-xl bg-[#F0EEE8]" />
//                   <div className="mt-3 h-4 w-2/3 rounded bg-[#F0EEE8]" />
//                   <div className="mt-2 h-3 w-1/2 rounded bg-[#F0EEE8]" />
//                 </div>
//               ))}
//             </div>
//           )}

//           {!loading && !error && filteredBooks.length > 0 && (
//             <div className="mt-7 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 xl:grid-cols-5">
//               {filteredBooks.map((book) => (
//                 <article key={book.id} className="group min-w-0">
//                   <div className="relative overflow-hidden rounded-2xl bg-[#F0EEE8] p-2">
//                     <Link href={`/read/${book.id}`} aria-label={`Read ${book.title}`}>
//                       {/* <img
//                         src={book.cover || "/book-placeholder.png"}
//                         alt={`${book.title} cover`}
//                         loading="lazy"
//                         className="aspect-\[3/4] w-full rounded-xl object-cover transition duration-300 group-hover:scale-[1.02]"
//                       /> */}

//                       <img
//   src={typeof book.cover === "string" ? book.cover.trim() : ""}
//   alt={`${book.title} cover`}
//   loading="lazy"
//   className="h-56 w-full rounded-lg bg-[#F0EEE8] object-cover"
//   onLoad={(event) => {
//     console.log("Cover loaded:", book.title, event.currentTarget.currentSrc);
//   }}
//   onError={(event) => {
//     console.error("Cover failed:", {
//       title: book.title,
//       cover: book.cover,
//     });

//     // Display a placeholder without using the public folder.
//     event.currentTarget.onerror = null;
//     event.currentTarget.src =
//       "data:image/svg+xml," +
//       encodeURIComponent(`
//         <svg xmlns="http://www.w3.org/2000/svg" width="300" height="400">
//           <rect width="100%" height="100%" fill="#F0EEE8"/>
//           <text x="50%" y="48%" text-anchor="middle"
//             font-family="Arial" font-size="20" fill="#244B3A">BookNest</text>
//           <text x="50%" y="55%" text-anchor="middle"
//             font-family="Arial" font-size="13" fill="#77766F">Cover unavailable</text>
//         </svg>
//       `);
//   }}
// />
//                     </Link>

//                     <button
//                       onClick={() => toggleSaved(book.id)}
//                       aria-label={
//                         saved.includes(book.id)
//                           ? `Remove ${book.title} from saved books`
//                           : `Save ${book.title}`
//                       }
//                       aria-pressed={saved.includes(book.id)}
//                       className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 shadow-sm transition hover:scale-105"
//                     >
//                       <Heart
//                         size={18}
//                         fill={saved.includes(book.id) ? "#244B3A" : "none"}
//                         color={saved.includes(book.id) ? "#244B3A" : "#555B52"}
//                       />
//                         {/* <Bookmark
//                         size={17}
//                         fill={saved.includes(book.id) ? "#244B3A" : "none"}
//                         color="#244B3A"
//                       /> */}
//                     </button>

//                     <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#244B3A]">
//                       {(book.format || "text").toUpperCase()}
//                     </span>
//                   </div>

//                   <p className="mt-3 text-[11px] font-semibold uppercase tracking-wider text-[#779477]">
//                     {book.category}
//                   </p>

//                   <h3 className="mt-1 line-clamp-2 font-semibold leading-5">
//                     {book.title}
//                   </h3>

//                   <p className="mt-1 truncate text-sm text-[#77766F]">
//                     {book.author}
//                   </p>

//                   <Link
//                     href={`/read/${book.id}`}
//                     className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#D8DCD3] px-3 py-2.5 text-sm font-medium transition hover:border-[#244B3A] hover:bg-[#F7F5F0]"
//                   >
//                     Read book <ArrowRight size={15} />
//                   </Link>
//                 </article>
//               ))}
//             </div>
//           )}

//           {!loading && !error && filteredBooks.length === 0 && (
//             <div className="py-16 text-center">
//               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F0EEE8]">
//                 <BookOpen size={28} className="text-[#779477]" />
//               </div>
//               <h3 className="mt-5 text-xl font-bold">No books found</h3>
//               <p className="mt-2 text-sm text-[#77766F]">
//                 Try another search or change your category filter.
//               </p>
//               <button
//                 onClick={() => {
//                   setSearch("");
//                   setCategory("All Books");
//                   setActiveNav("home");
//                 }}
//                 className="mt-5 rounded-full bg-[#244B3A] px-5 py-3 text-sm text-white"
//               >
//                 Show all books
//               </button>
//             </div>
//           )}

//           <div className="mt-12 rounded-2xl bg-[#F7F5F0] p-6 sm:flex sm:items-center sm:justify-between sm:p-8">
//             <div>
//               <h3 className="text-xl font-bold">Growing your collection?</h3>
//               <p className="mt-2 text-sm text-[#77766F]">
//                 Add new titles to your BookNest library.
//               </p>
//             </div>
//             <Link
//               href="/admin/books"
//               className="mt-5 inline-flex items-center rounded-full bg-[#244B3A] px-5 py-3 text-sm font-medium text-white sm:mt-0"
//             >
//               <Plus className="mr-2" size={17} />
//               Add a book
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="bg-[#244B3A] px-5 py-10 text-white">
//         <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
//           <Link href="/" className="flex items-center gap-2 text-xl font-bold">
//             <BookOpen size={22} />
//             BookNest
//           </Link>
//           <p className="text-sm text-white/70">
//             © {currentYear ?? ""} BookNest. Made for book lovers.
//           </p>
//         </div>
//       </footer>

//       {/* Mobile navigation */}
//       <nav className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-4 border-t border-[#E5E1D8] bg-[#F7F5F0]/95 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
//         <button
//           onClick={() => {
//             setActiveNav("home");
//             window.scrollTo({ top: 0, behavior: "smooth" });
//           }}
//           className={`flex flex-col items-center gap-1 py-1 text-xs ${activeNav === "home" ? "font-semibold text-[#244B3A]" : "text-[#77766F]"}`}
//         >
//           <House size={20} />
//           Home
//         </button>

//         <button
//           onClick={() => openLibrary(true)}
//           className="flex flex-col items-center gap-1 py-1 text-xs text-[#77766F]"
//         >
//           <Search size={20} />
//           Search
//         </button>

//         <button
//           onClick={() => openLibrary()}
//           className="flex flex-col items-center gap-1 py-1 text-xs text-[#77766F]"
//         >
//           <LibraryBig size={20} />
//           Library
//         </button>

//         <button
//           onClick={openSaved}
//           className={`flex flex-col items-center gap-1 py-1 text-xs ${activeNav === "saved" ? "font-semibold text-[#244B3A]" : "text-[#77766F]"}`}
//         >
//           <Bookmark size={20} />
//           Saved
//         </button>
//       </nav>
//     </main>
//   );
// }




// "use client";

// import { useMemo, useState } from "react";
// import Link from "next/link";
// import {
//   ArrowRight,
//   BookOpen,
//   BookOpenText,
//   Check,
//   ChevronDown,
//   Download,
//   Feather,
//   Library,
//   Menu,
//   Search,
//   Share2,
//   Sparkles,
//   X,
// } from "lucide-react";

// const books = [
//   {
//     id: "atomic-habits",
//     title: "Atomic Habits",
//     author: "James Clear",
//     category: "Self Development",
//     format: "PDF",
//     color: "#DDE7D6",
//     accent: "#34563E",
//     description: "Tiny changes, remarkable results.",
//     featured: true,
//   },
//   {
//     id: "the-alchemist",
//     title: "The Alchemist",
//     author: "Paulo Coelho",
//     category: "Fiction",
//     format: "EPUB",
//     color: "#F2D9A5",
//     accent: "#9A5B26",
//     description: "A journey toward your personal legend.",
//     featured: true,
//   },
//   {
//     id: "deep-work",
//     title: "Deep Work",
//     author: "Cal Newport",
//     category: "Productivity",
//     format: "PDF",
//     color: "#D9E3E9",
//     accent: "#304E66",
//     description: "Rules for focused success.",
//     featured: false,
//   },
//   {
//     id: "psychology-of-money",
//     title: "The Psychology of Money",
//     author: "Morgan Housel",
//     category: "Finance",
//     format: "PDF",
//     color: "#E9D7CE",
//     accent: "#824C38",
//     description: "Timeless lessons on wealth and behavior.",
//     featured: true,
//   },
//   {
//     id: "ikigai",
//     title: "Ikigai",
//     author: "Héctor García",
//     category: "Lifestyle",
//     format: "EPUB",
//     color: "#E7DDEB",
//     accent: "#75517C",
//     description: "The Japanese secret to a long, happy life.",
//     featured: false,
//   },
//   {
//     id: "think-again",
//     title: "Think Again",
//     author: "Adam Grant",
//     category: "Psychology",
//     format: "PDF",
//     color: "#F0DCCB",
//     accent: "#A45532",
//     description: "The power of knowing what you don't know.",
//     featured: false,
//   },
//   {
//     id: "rich-dad",
//     title: "Rich Dad Poor Dad",
//     author: "Robert T. Kiyosaki",
//     category: "Finance",
//     format: "PDF",
//     color: "#E5E4C8",
//     accent: "#686B35",
//     description: "Rethinking money and financial independence.",
//     featured: false,
//   },
//   {
//     id: "the-midnight-library",
//     title: "The Midnight Library",
//     author: "Matt Haig",
//     category: "Fiction",
//     format: "EPUB",
//     color: "#D7DCEF",
//     accent: "#414D86",
//     description: "A story about choices and second chances.",
//     featured: false,
//   },
// ];

// const categories = [
//   "All books",
//   "Self Development",
//   "Fiction",
//   "Productivity",
//   "Finance",
//   "Psychology",
//   "Lifestyle",
// ];

// function BookCover({
//   book,
//   large = false,
// }: {
//   book: (typeof books)[number];
//   large?: boolean;
// }) {
//   return (
//     <div
//       className={`relative flex ${
//         large ? "aspect-[3/4]" : "aspect-[3/4]"
//       } w-full flex-col justify-between overflow-hidden rounded-md p-4 shadow-sm transition-transform duration-300 group-hover:-translate-y-1`}
//       style={{
//         backgroundColor: book.color,
//         color: book.accent,
//       }}
//     >
//       <div className="absolute -right-10 top-12 h-32 w-32 rounded-full border border-current opacity-15" />
//       <div className="absolute -right-5 top-20 h-24 w-24 rounded-full border border-current opacity-20" />
//       <div className="absolute bottom-10 left-0 h-px w-full bg-current opacity-20" />

//       <div className="relative flex items-center justify-between">
//         <span className="text-[9px] font-semibold uppercase tracking-[0.22em]">
//           BOOKNEST EDITION
//         </span>
//         <BookOpen size={15} strokeWidth={1.5} />
//       </div>

//       <div className="relative z-10">
//         <div className="mb-3 h-1 w-7 bg-current" />
//         <h3
//           className={`font-serif font-bold leading-[1.05] tracking-tight ${
//             large ? "text-3xl" : "text-xl"
//           }`}
//         >
//           {book.title}
//         </h3>
//         <p className="mt-3 text-[10px] font-medium tracking-wide">
//           {book.author}
//         </p>
//       </div>

//       <div className="relative flex items-end justify-between">
//         <span className="max-w-[80%] text-[9px] leading-relaxed opacity-80">
//           {book.description}
//         </span>
//         <span className="text-xl font-serif opacity-70">✳</span>
//       </div>
//     </div>
//   );
// }

// export default function HomePage() {
//   const [query, setQuery] = useState("");
//   const [category, setCategory] = useState("All books");
//   const [mobileMenu, setMobileMenu] = useState(false);
//   const [notice, setNotice] = useState("");

//   const filteredBooks = useMemo(() => {
//     return books.filter((book) => {
//       const matchesCategory =
//         category === "All books" || book.category === category;

//       const matchesSearch = `${book.title} ${book.author} ${book.category}`
//         .toLowerCase()
//         .includes(query.toLowerCase().trim());

//       return matchesCategory && matchesSearch;
//     });
//   }, [query, category]);

//   const featuredBooks = books.filter((book) => book.featured);

//   async function shareBook(book: (typeof books)[number]) {
//     const url = `${window.location.origin}/books/${book.id}`;

//     try {
//       if (navigator.share) {
//         await navigator.share({
//           title: book.title,
//           text: `Discover ${book.title} on BookNest`,
//           url,
//         });
//       } else if (navigator.clipboard) {
//         await navigator.clipboard.writeText(url);
//         setNotice("Book link copied to clipboard.");
//       } else {
//         setNotice(`Share link: ${url}`);
//       }
//     } catch {
//       // Sharing was cancelled or unavailable.
//     }
//   }

//   return (
//     <main className="min-h-screen bg-[#F8F7F2] text-[#25382D]">
//       {/* Header */}
//       <header className="sticky top-0 z-40 border-b border-[#E7E5DC] bg-[#F8F7F2]/95 backdrop-blur-md">
//         <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
//           <Link href="/" className="flex items-center gap-2.5">
//             <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#244B3A] text-white">
//               <BookOpenText size={22} />
//             </span>
//             <span className="text-xl font-bold tracking-tight">
//               booknest<span className="text-[#779477]">.</span>
//             </span>
//           </Link>

//           <nav className="hidden items-center gap-8 text-sm text-[#687369] md:flex">
//             <a href="#discover" className="transition hover:text-[#244B3A]">
//               Discover
//             </a>
//             <a href="#featured" className="transition hover:text-[#244B3A]">
//               Featured
//             </a>
//             <a href="#categories" className="transition hover:text-[#244B3A]">
//               Categories
//             </a>
//           </nav>

//           <div className="hidden items-center gap-3 sm:flex">
//             <button
//               onClick={() => {
//                 document.getElementById("search")?.focus();
//                 document.getElementById("discover")?.scrollIntoView({
//                   behavior: "smooth",
//                 });
//               }}
//               className="flex items-center gap-2 rounded-full border border-[#E3E2D9] px-4 py-2.5 text-sm text-[#526258] transition hover:bg-white"
//             >
//               <Search size={16} />
//               Search books
//             </button>
//             <a
//               href="#discover"
//               className="rounded-full bg-[#244B3A] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#193728]"
//             >
//               Explore library
//             </a>
//           </div>

//           <button
//             aria-label={mobileMenu ? "Close menu" : "Open menu"}
//             onClick={() => setMobileMenu(!mobileMenu)}
//             className="rounded-lg p-2 hover:bg-[#EDEDE5] sm:hidden"
//           >
//             {mobileMenu ? <X size={22} /> : <Menu size={22} />}
//           </button>
//         </div>

//         {mobileMenu && (
//           <div className="border-t border-[#E7E5DC] bg-[#F8F7F2] px-5 py-4 sm:hidden">
//             <nav className="flex flex-col gap-4 text-sm">
//               <a href="#discover" onClick={() => setMobileMenu(false)}>
//                 Discover books
//               </a>
//               <a href="#featured" onClick={() => setMobileMenu(false)}>
//                 Featured books
//               </a>
//               <a href="#categories" onClick={() => setMobileMenu(false)}>
//                 Categories
//               </a>
//             </nav>
//           </div>
//         )}
//       </header>

//       {/* Hero */}
//       <section className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-12 lg:py-24">
//         <div className="max-w-2xl">
//           <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#DDE4D8] bg-[#EDF1E8] px-4 py-2 text-xs font-medium text-[#426248]">
//             <Sparkles size={14} />
//             Your next favorite book awaits
//           </div>

//           <h1 className="font-serif text-5xl font-medium leading-[1.08] tracking-tight text-[#24392D] sm:text-6xl lg:text-7xl">
//             A little more
//             <br />
//             <span className="italic text-[#779477]">knowledge.</span>
//             <br />
//             A better you.
//           </h1>

//           <p className="mt-6 max-w-lg text-base leading-8 text-[#70786F] sm:text-lg">
//             Discover thoughtful reads, explore new ideas, and enjoy your
//             favorite books — all in one calm, beautiful digital library.
//           </p>

//           <div className="mt-9 flex flex-wrap items-center gap-4">
//             <a
//               href="#discover"
//               className="inline-flex items-center gap-3 rounded-full bg-[#244B3A] px-7 py-4 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#193728]"
//             >
//               Explore the library
//               <ArrowRight size={17} />
//             </a>
//             <a
//               href="#featured"
//               className="rounded-full border border-[#DCDDD3] px-7 py-4 text-sm font-medium transition hover:bg-white"
//             >
//               Browse featured
//             </a>
//           </div>

//           <div className="mt-12 flex items-center gap-4 border-t border-[#E3E2D9] pt-6">
//             <div className="flex -space-x-2">
//               {["#D7BFA9", "#B7C6AE", "#D5C3D9", "#D9CFA8"].map(
//                 (color, index) => (
//                   <span
//                     key={index}
//                     className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#F8F7F2] text-xs font-semibold"
//                     style={{ backgroundColor: color }}
//                   >
//                     {["R", "A", "S", "M"][index]}
//                   </span>
//                 )
//               )}
//             </div>
//             <p className="text-sm text-[#737B72]">
//               A welcoming space for curious minds
//             </p>
//           </div>
//         </div>

//         {/* Decorative book display */}
//         <div className="relative mx-auto w-full max-w-[540px]">
//           <div className="absolute inset-6 rounded-full bg-[#E9EDE2] blur-3xl" />
//           <div className="relative grid grid-cols-3 items-center gap-3 sm:gap-5">
//             <div className="mt-12 rotate-[-7deg]">
//               <BookCover book={books[2]} />
//             </div>
//             <div className="z-10 -mt-4 scale-105">
//               <BookCover book={books[0]} large />
//             </div>
//             <div className="mt-16 rotate-[7deg]">
//               <BookCover book={books[1]} />
//             </div>
//           </div>
//           <div className="relative mx-auto mt-7 flex w-fit items-center gap-3 rounded-2xl border border-[#E5E4DB] bg-white/90 px-5 py-3 shadow-sm">
//             <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EDF1E8] text-[#426248]">
//               <BookOpen size={20} />
//             </span>
//             <div>
//               <p className="text-sm font-semibold">Your reading journey</p>
//               <p className="mt-0.5 text-xs text-[#7B8278]">
//                 Starts with one page
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Small benefits strip */}
//       <section className="border-y border-[#E6E5DC] bg-[#F2F2EA]">
//         <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-5 px-5 py-6 sm:grid-cols-3 sm:px-8 lg:px-12">
//           {[
//             {
//               icon: BookOpen,
//               title: "Read online",
//               subtitle: "A comfortable reading experience",
//             },
//             {
//               icon: Download,
//               title: "Download books",
//               subtitle: "Keep books available offline",
//             },
//             {
//               icon: Share2,
//               title: "Share a good read",
//               subtitle: "Pass your favorite books along",
//             },
//           ].map((item) => (
//             <div key={item.title} className="flex items-center gap-4">
//               <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#426248]">
//                 <item.icon size={20} strokeWidth={1.7} />
//               </span>
//               <div>
//                 <p className="text-sm font-semibold">{item.title}</p>
//                 <p className="mt-1 text-xs text-[#777E75]">
//                   {item.subtitle}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* Featured books */}
//       <section
//         id="featured"
//         className="mx-auto max-w-[1400px] scroll-mt-24 px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
//       >
//         <div className="mb-9 flex items-end justify-between gap-4">
//           <div>
//             <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#779477]">
//               Handpicked for you
//             </p>
//             <h2 className="font-serif text-3xl font-medium sm:text-4xl">
//               Featured reads
//             </h2>
//             <p className="mt-3 text-sm text-[#7A8078]">
//               Books worth making time for.
//             </p>
//           </div>
//           <a
//             href="#discover"
//             className="hidden items-center gap-2 text-sm font-medium text-[#426248] transition hover:gap-3 sm:flex"
//           >
//             View all books <ArrowRight size={16} />
//           </a>
//         </div>

//         <div className="grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 sm:gap-x-7 lg:grid-cols-4">
//           {featuredBooks.map((book) => (
//             <article key={book.id} className="group min-w-0">
//               <div className="relative mb-4">
//                 <BookCover book={book} />
//                 <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#526258] backdrop-blur">
//                   {book.format}
//                 </span>
//                 <button
//                   aria-label={`Share ${book.title}`}
//                   onClick={() => shareBook(book)}
//                   className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 opacity-100 transition hover:bg-white sm:opacity-0 sm:group-hover:opacity-100"
//                 >
//                   <Share2 size={14} />
//                 </button>
//               </div>
//               <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#779477]">
//                 {book.category}
//               </p>
//               <h3 className="truncate font-serif text-lg font-semibold">
//                 {book.title}
//               </h3>
//               <p className="mt-1 text-sm text-[#7B8179]">{book.author}</p>
//               <div className="mt-4 flex items-center gap-2">
//                 <Link
//                   href={`/read/${book.id}`}
//                   className="inline-flex items-center gap-1.5 rounded-full bg-[#244B3A] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#193728]"
//                 >
//                   Read book <ArrowRight size={13} />
//                 </Link>
//                 <button
//                   aria-label={`Download ${book.title}`}
//                   onClick={() =>
//                     setNotice(
//                       "Downloads will be enabled after the backend and book storage are connected."
//                     )
//                   }
//                   className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFE0D6] transition hover:bg-white"
//                 >
//                   <Download size={15} />
//                 </button>
//               </div>
//             </article>
//           ))}
//         </div>
//       </section>

//       {/* Discover all books */}
//       <section
//         id="discover"
//         className="scroll-mt-20 bg-[#F0F0E8] py-16 sm:py-20"
//       >
//         <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
//           <div className="max-w-2xl">
//             <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#779477]">
//               Find your next read
//             </p>
//             <h2 className="font-serif text-3xl font-medium sm:text-4xl">
//               Explore the library
//             </h2>
//             <p className="mt-3 text-sm leading-6 text-[#7A8078]">
//               From timeless fiction to practical ideas, find something that
//               speaks to you.
//             </p>
//           </div>

//           <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
//             <div className="relative w-full md:max-w-md">
//               <Search
//                 size={18}
//                 className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899087]"
//               />
//               <input
//                 id="search"
//                 value={query}
//                 onChange={(event) => setQuery(event.target.value)}
//                 placeholder="Search by title, author, or topic..."
//                 className="w-full rounded-full border border-[#DFE0D6] bg-[#FAFAF6] py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-[#9A9F96] focus:border-[#779477] focus:ring-2 focus:ring-[#779477]/15"
//               />
//               {query && (
//                 <button
//                   aria-label="Clear search"
//                   onClick={() => setQuery("")}
//                   className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7A8078]"
//                 >
//                   <X size={16} />
//                 </button>
//               )}
//             </div>

//             <span className="text-xs text-[#7B8179]">
//               {filteredBooks.length} books found
//             </span>
//           </div>

//           <div
//             id="categories"
//             className="mt-6 flex scroll-mt-24 flex-wrap gap-2"
//           >
//             {categories.map((item) => {
//               const active = category === item;

//               return (
//                 <button
//                   key={item}
//                   onClick={() => setCategory(item)}
//                   className={`rounded-full border px-4 py-2.5 text-xs font-medium transition ${
//                     active
//                       ? "border-[#244B3A] bg-[#244B3A] text-white"
//                       : "border-[#DDDED4] bg-[#F8F7F2] text-[#677168] hover:border-[#A9B8A5] hover:bg-white"
//                   }`}
//                 >
//                   {item}
//                 </button>
//               );
//             })}
//           </div>

//           <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-9 sm:grid-cols-3 sm:gap-x-7 lg:grid-cols-4">
//             {filteredBooks.map((book) => (
//               <article key={book.id} className="group min-w-0">
//                 <div className="relative mb-4">
//                   <BookCover book={book} />
//                   <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-[#526258]">
//                     {book.format}
//                   </span>
//                   <button
//                     aria-label={`Share ${book.title}`}
//                     onClick={() => shareBook(book)}
//                     className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 transition hover:bg-white"
//                   >
//                     <Share2 size={14} />
//                   </button>
//                 </div>
//                 <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#779477]">
//                   {book.category}
//                 </p>
//                 <h3 className="truncate font-serif text-lg font-semibold">
//                   {book.title}
//                 </h3>
//                 <p className="mt-1 text-sm text-[#7B8179]">{book.author}</p>
//                 <div className="mt-4 flex items-center gap-2">
//                   <Link
//                     href={`/read/${book.id}`}
//                     className="inline-flex items-center gap-1.5 rounded-full bg-[#244B3A] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#193728]"
//                   >
//                     Read book <ArrowRight size={13} />
//                   </Link>
//                   <button
//                     aria-label={`Download ${book.title}`}
//                     onClick={() =>
//                       setNotice(
//                         "Downloads will be enabled after the backend and book storage are connected."
//                       )
//                     }
//                     className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DFE0D6] transition hover:bg-white"
//                   >
//                     <Download size={15} />
//                   </button>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {filteredBooks.length === 0 && (
//             <div className="py-20 text-center">
//               <Library
//                 size={38}
//                 className="mx-auto mb-4 text-[#9BA797]"
//               />
//               <h3 className="font-serif text-2xl">No books found</h3>
//               <p className="mt-2 text-sm text-[#7B8179]">
//                 Try another title or select a different category.
//               </p>
//               <button
//                 onClick={() => {
//                   setQuery("");
//                   setCategory("All books");
//                 }}
//                 className="mt-5 rounded-full bg-[#244B3A] px-5 py-3 text-sm text-white"
//               >
//                 Clear filters
//               </button>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* Reading callout */}
//       <section className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
//         <div className="relative overflow-hidden rounded-3xl bg-[#244B3A] px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
//           <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
//           <div className="absolute -right-4 -top-12 h-48 w-48 rounded-full border border-white/10" />

//           <div className="relative max-w-2xl">
//             <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#C2D4BD]">
//               <Feather size={15} /> A page at a time
//             </span>
//             <h2 className="mt-5 font-serif text-3xl font-medium leading-tight sm:text-5xl">
//               Make room for
//               <br />
//               a little more wonder.
//             </h2>
//             <p className="mt-4 max-w-lg text-sm leading-7 text-[#D0DBCE] sm:text-base">
//               Find a quiet moment, open a book, and let a new idea change the
//               way you see the world.
//             </p>
//             <a
//               href="#discover"
//               className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#F8F7F2] px-6 py-3.5 text-sm font-semibold text-[#244B3A] transition hover:bg-white"
//             >
//               Find a book <ArrowRight size={16} />
//             </a>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="border-t border-[#E5E4DB]">
//         <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
//           <Link href="/" className="flex items-center gap-2 font-bold">
//             <BookOpen size={19} />
//             booknest<span className="text-[#779477]">.</span>
//           </Link>
//           <p className="text-xs text-[#81877E]">
//             A little more knowledge, one book at a time.
//           </p>
//           <a
//             href="#discover"
//             className="text-xs font-medium text-[#526258] hover:text-[#244B3A]"
//           >
//             Back to library ↑
//           </a>
//         </div>
//       </footer>

//       {/* Frontend feedback */}
//       {notice && (
//         <div
//           role="status"
//           className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-32px)] max-w-lg -translate-x-1/2 items-start gap-3 rounded-2xl border border-[#DDE4D8] bg-white p-4 shadow-xl"
//         >
//           <span className="mt-0.5 text-[#426248]">
//             <Check size={18} />
//           </span>
//           <p className="flex-1 text-sm leading-6 text-[#405044]">{notice}</p>
//           <button
//             aria-label="Dismiss notification"
//             onClick={() => setNotice("")}
//             className="text-[#7B8179] hover:text-[#244B3A]"
//           >
//             <X size={17} />
//           </button>
//         </div>
//       )}
//     </main>
//   );
// }



// "use client";

// import Link from "next/link";
// import { useMemo, useRef, useState } from "react";
// import Book from "@/components/books/BookCard";
// import CategoryFilter from "@/components/books/CategoryFilter";
// // import LibraryHeader from "@/components/library/LibraryHeader";
// import BookCarousel from "@/components/books/BookCarousel";
// import {
  
//   getFeaturedBooks,
//   getPopularBooks,
// } from "@/lib/books";
// // import { books } from "@/lib/books";
// import {
//   ArrowRight,
//   BookOpen,
//   Search,
//   Menu,
//   X,
//   Sparkles,
//   LibraryBig,
//   ChevronRight,
//    Bookmark,
//   UserRound,
//   House,
// } from "lucide-react";
// // import {
// //   House,
// //   Search,
// //   LibraryBig,
// //   Bookmark,
// //   UserRound,
// // } from "lucide-react";
// // import { useRef, useState } from "react";



// const books = [
//   {
//     id: "atomic-habits",
//     title: "Atomic Habits",
//     author: "James Clear",
//     category: "Self-Help",
//     cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
//     description:
//       "A practical guide to building better habits and making small improvements over time.",
//     format: "PDF",
//     pages: 320,
//     featured: true,
//     badge: "Popular",
//   },
//   {
//     id: "the-alchemist",
//     title: "The Alchemist",
//     author: "Paulo Coelho",
//     category: "Fiction",
//     cover: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg",
//     description:
//       "A young shepherd travels in search of treasure and discovers the importance of following his dreams.",
//     format: "EPUB",
//     pages: 208,
//     featured: true,
//     badge: "Editor's Pick",
//   },
//   {
//     id: "deep-work",
//     title: "Deep Work",
//     author: "Cal Newport",
//     category: "Productivity",
//     cover: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
//     description:
//       "Discover how focused, distraction-free work can help you achieve better results.",
//     format: "PDF",
//     pages: 304,
//     featured: true,
//   },
//   {
//     id: "psychology-of-money",
//     title: "The Psychology of Money",
//     author: "Morgan Housel",
//     category: "Finance",
//     cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
//     description:
//       "Timeless lessons about wealth, risk, behavior, and financial decision-making.",
//     format: "PDF",
//     pages: 256,
//   },
//   {
//     id: "think-and-grow-rich",
//     title: "Think and Grow Rich",
//     author: "Napoleon Hill",
//     category: "Self-Help",
//     cover: "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
//     description:
//       "A classic guide to ambition, persistence, planning, and personal achievement.",
//     format: "EPUB",
//     pages: 320,
//   },
//   {
//     id: "sherlock-holmes",
//     title: "The Adventures of Sherlock Holmes",
//     author: "Arthur Conan Doyle",
//     category: "Mystery",
//     cover: "https://covers.openlibrary.org/b/isbn/9780140439074-L.jpg",
//     description:
//       "A collection of detective stories featuring Sherlock Holmes and his powers of observation.",
//     format: "PDF",
//     pages: 307,
//   },
//   {
//     id: "rich-dad-poor-dad",
//     title: "Rich Dad Poor Dad",
//     author: "Robert T. Kiyosaki",
//     category: "Finance",
//     cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
//     description:
//       "An introduction to financial literacy, assets, liabilities, and money management.",
//     format: "PDF",
//     pages: 336,
//   },
//   {
//     id: "pride-and-prejudice",
//     title: "Pride and Prejudice",
//     author: "Jane Austen",
//     category: "Fiction",
//     cover: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
//     description:
//       "A classic novel about love, family, first impressions, and social expectations.",
//     format: "EPUB",
//     pages: 432,
//   },
// ];

// const categories = [
//   "All Books",
//   "Fiction",
//   "Self-Help",
//   "Finance",
//   "Productivity",
//   "Mystery",
// ];

// type Book = (typeof books)[number];

// function BookCard({ book }: { book: Book }) {
//   return (
//     <article className="group min-w-0">
//       <Link
//         href={`/books/${book.id}`}
//         aria-label={`View details for ${book.title}`}
//         className="relative block aspect-[3/4] overflow-hidden rounded-xl bg-[#EAE9DF] sm:rounded-2xl"
//       >
//         <img
//           src={book.cover}
//           alt={`Cover of ${book.title}`}
//           loading="lazy"
//           className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
//         />

//         {book.badge && (
//           <span className="absolute left-2 top-2 max-w-[calc(100%-1rem)] truncate rounded-full bg-[#FAF9F5]/95 px-2.5 py-1 text-[10px] font-semibold text-[#244B3A] sm:left-3 sm:top-3 sm:px-3 sm:text-xs">
//             {book.badge}
//           </span>
//         )}
//       </Link>

//       <div className="pt-3 sm:pt-4">
//         <p className="truncate text-[10px] font-semibold uppercase tracking-[0.12em] text-[#66876B] sm:text-xs">
//           {book.category}
//         </p>

//         <Link
//           href={`/books/${book.id}`}
//           className="mt-1 block min-h-[2.6rem] text-sm font-semibold leading-5 text-[#203B30] hover:text-[#66876B] sm:min-h-0 sm:text-base"
//         >
//           <span className="line-clamp-2">{book.title}</span>
//         </Link>

//         <p className="mt-1 truncate text-xs text-[#777C73] sm:text-sm">
//           {book.author}
//         </p>

//         <Link
//           href={`/books/${book.id}`}
//           className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full border border-[#D7DED3] px-2 py-2 text-xs font-semibold text-[#244B3A] transition hover:bg-[#EAF0E8] active:scale-[0.98] sm:mt-4 sm:min-h-11 sm:gap-2 sm:px-4 sm:text-sm"
//         >
//           View Details
//           <ArrowRight size={14} />
//         </Link>
//       </div>
//     </article>
//   );
// }

// export default function HomePage() {
//   const [search, setSearch] = useState("");
//   const [activeCategory, setActiveCategory] = useState("All Books");
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [category, setCategory] = useState("All Books");

//   const featuredBooks = books.filter((book) => book.featured);
//   const [activeNav, setActiveNav] = useState("home");
// const searchRef = useRef<HTMLInputElement>(null);

//   // const filteredBooks = useMemo(() => {
//   //   const query = search.trim().toLowerCase();

//   //   return books.filter((book) => {
//   //     const categoryMatch =
//   //       activeCategory === "All Books" ||
//   //       book.category === activeCategory;

//   //     const searchMatch =
//   //       !query ||
//   //       book.title.toLowerCase().includes(query) ||
//   //       book.author.toLowerCase().includes(query) ||
//   //       book.category.toLowerCase().includes(query);

//   //     return categoryMatch && searchMatch;
//   //   });
//   // }, [search, activeCategory]);

//   const filteredBooks = books.filter((book) => {
//   return (
//     category === "All Books" ||
//     book.category === category
//   );
// });

//   return (
//     // <main className="min-h-screen overflow-x-clip bg-[#FAF9F5] text-[#203B30]">
//     <main className="min-h-screen overflow-x-clip bg-[#FAF9F5] pb-20 text-[#203B30] md:pb-0">


// {/* <LibraryHeader
//   totalBooks={books.length}
//   title="A library for curious minds."
//   description="Explore books that inspire ideas, build knowledge and change perspectives."
// /> */}

// {/* <LibraryHeader totalBooks={books.length} /> */}

// {/* <CategoryFilter
//   selectedCategory={category}
//   onCategoryChange={setCategory}
// /> */}

// {/* <BookCarousel
//   title="Popular Reads"
//   description="Books readers love."
//   books={getPopularBooks()}
//   viewAllHref="/library"
// /> */}
//       {/* Responsive navigation */}
//       <header className="sticky top-0 z-40 border-b border-[#E9E7DE] bg-[#FAF9F5]/95 backdrop-blur-md">
//         {/* <div className="mx-auto flex h-[64px] max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-8">
//           <Link href="/" className="flex shrink-0 items-center gap-2.5">
//             <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#244B3A] text-white sm:h-10 sm:w-10">
//               <BookOpen size={21} />
//             </span>
//             <span className="text-xl font-bold tracking-tight sm:text-2xl">
//               Book<span className="text-[#66876B]">Nest</span>
//             </span>
//           </Link>

//           <nav className="hidden items-center gap-7 text-sm font-medium text-[#69756A] md:flex">
//             <a href="#featured" className="hover:text-[#244B3A]">
//               Featured
//             </a>
//             <a href="#explore" className="hover:text-[#244B3A]">
//               Explore Books
//             </a>
//             <a href="#about" className="hover:text-[#244B3A]">
//               About
//             </a>
//           </nav>

//           <a
//             // href="#explore"
//             href="#library"
//             className="hidden rounded-full bg-[#244B3A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#183629] md:inline-flex"
//           >
//             Explore Library
//           </a>

//           <button
//             type="button"
//             onClick={() => setMenuOpen(!menuOpen)}
//             aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
//             aria-expanded={menuOpen}
//             className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DDE1D7] text-[#244B3A] md:hidden"
//           >
//             {menuOpen ? <X size={21} /> : <Menu size={21} />}
//           </button>
//         </div> */}

//         {menuOpen && (
//           <nav className="border-t border-[#E9E7DE] bg-[#FAF9F5] px-4 py-3 md:hidden">
//             {[
//               ["Featured Books", "#featured"],
//               ["Explore Library", "#explore"],
//               ["About BookNest", "#about"],
//             ].map(([label, href]) => (
//               <a
//                 key={href}
//                 href={href}
//                 onClick={() => setMenuOpen(false)}
//                 className="flex min-h-12 items-center justify-between border-b border-[#E9E7DE] py-3 text-sm font-medium last:border-0"
//               >
//                 {label}
//                 <ChevronRight size={17} />
//               </a>
//             ))}
//           </nav>
//         )}
//       </header>

//       {/* Compact mobile-first hero */}
//       <section className="relative overflow-hidden">
//         <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-8 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-24">
//           <div>
//             <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DDE5D8] bg-[#F0F3EA] px-3 py-2 text-xs font-medium text-[#42654B] sm:mb-6 sm:px-4 sm:text-sm">
//               <Sparkles size={14} />
//               Your next great read starts here
//             </div>

//             <h1 className="max-w-2xl text-[2.65rem] font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
//               A little more
//               <span className="block font-serif italic text-[#66876B]">
//                 reading.
//               </span>
//               A lot more possibility.
//             </h1>

//             <p className="mt-4 max-w-xl text-sm leading-7 text-[#73786E] sm:mt-6 sm:text-lg sm:leading-8">
//               Discover stories, practical knowledge, and fresh ideas in one
//               thoughtful digital library.
//             </p>

//             <a
//               href="#explore"
//               className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#244B3A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#183629] active:scale-[0.99] sm:mt-8 sm:w-auto sm:px-7"
//             >
//               Explore the Library
//               <ArrowRight size={17} />
//             </a>

//             <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-[#73786E] sm:mt-9 sm:gap-x-8 sm:text-sm">
//               <span className="flex items-center gap-2">
//                 <BookOpen size={16} className="text-[#66876B]" />
//                 Curated collection
//               </span>
//               <span className="flex items-center gap-2">
//                 <LibraryBig size={16} className="text-[#66876B]" />
//                 Multiple genres
//               </span>
//             </div>
//           </div>

//           {/* Book artwork: hidden on very small screens to keep browsing focused */}
//           {/* <div className="relative mx-auto hidden w-full max-w-md grid-cols-2 items-center gap-5 sm:grid">
//             <div className="absolute inset-8 rounded-full bg-[#E9EDE1] blur-3xl" />

//             <div className="relative mt-10 rotate-\[-6deg] rounded-2xl bg-white p-2 shadow-xl">
//               <img
//                 src={books[0].cover}
//                 alt="Atomic Habits book cover"
//                 className="aspect-\[3/4] w-full rounded-xl object-cover"
//               />
//               <p className="px-2 pb-2 pt-3 text-sm font-semibold">
//                 Atomic Habits
//               </p>
//             </div>

//             <div className="relative mb-10 rotate-[5deg] rounded-2xl bg-white p-2 shadow-xl">
//               <img
//                 src={books[1].cover}
//                 alt="The Alchemist book cover"
//                 className="aspect-\[3/4] w-full rounded-xl object-cover"
//               />
//               <p className="px-2 pb-2 pt-3 text-sm font-semibold">
//                 The Alchemist
//               </p>
//             </div>
//           </div> */}

            
// {/* Featured Book Artwork */}
// {/* Featured Book Artwork */}
// <div className="relative mx-auto hidden w-full max-w-md grid-cols-2 items-center gap-5 sm:grid">
//   <div className="absolute inset-8 rounded-full bg-[#E9EDE1] blur-3xl" />

//   {/* Atomic Habits */}
//   <div className="relative mt-10 rotate-[-6deg] rounded-2xl bg-white p-2 shadow-xl transition duration-300 hover:-translate-y-2">
//     <Link href={`/books/${books[0].id}`} className="block">
//       <img
//         src={books[0].cover}
//         alt="Atomic Habits book cover"
//         className="aspect-[3/4] w-full rounded-xl object-cover"
//       />
//       <p className="px-2 pb-1 pt-3 text-sm font-semibold">
//         Atomic Habits
//       </p>
//     </Link>

//     <Link
//       href={`/books/${books[0].id}`}
//       className="mt-2 flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#244B3A] px-3 text-xs font-semibold text-white transition hover:bg-[#183629]"
//     >
//       View Details
//       <ArrowRight size={14} />
//     </Link>
//   </div>

//   {/* The Alchemist */}
//   <div className="relative mb-10 rotate-[5deg] rounded-2xl bg-white p-2 shadow-xl transition duration-300 hover:-translate-y-2">
//     <Link href={`/books/${books[1].id}`} className="block">
//       <img
//         src={books[1].cover}
//         alt="The Alchemist book cover"
//         className="aspect-[3/4] w-full rounded-xl object-cover"
//       />
//       <p className="px-2 pb-1 pt-3 text-sm font-semibold">
//         The Alchemist
//       </p>
//     </Link>

//     <Link
//       href={`/books/${books[1].id}`}
//       className="mt-2 flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#244B3A] px-3 text-xs font-semibold text-white transition hover:bg-[#183629]"
//     >
//       View Details
//       <ArrowRight size={14} />
//     </Link>
//   </div>
// </div>

//         </div>
//       </section>

//       {/* Featured collection */}
//       {/* <section id="featured" className="border-y border-[#E9E7DE] bg-[#F2F2E9]">
//         <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 sm:py-16">
//           <div className="mb-6 flex items-end justify-between gap-3 sm:mb-8">
//             <div>
//               <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#66876B] sm:text-xs sm:tracking-[0.2em]">
//                 Handpicked for you
//               </p>
//               <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-4xl">
//                 Featured reads
//               </h2>
//               <p className="mt-2 max-w-sm text-xs leading-5 text-[#777C73] sm:text-sm sm:leading-6">
//                 A few good places to start your next reading journey.
//               </p>
//             </div>

//             <a
//               href="#explore"
//               className="flex shrink-0 items-center gap-1 pb-1 text-xs font-semibold text-[#244B3A] sm:gap-2 sm:text-sm"
//             >
//               View all <ArrowRight size={15} />
//             </a>
//           </div>

//           <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-7 sm:gap-y-10 lg:grid-cols-4">
//             {featuredBooks.map((book) => (
//               <BookCard key={book.id} book={book} />
//             ))}
//           </div>
//         </div>
//       </section> */}

//       <BookCarousel
//   title="Popular Reads"
//   description="Books readers love."
//   books={getPopularBooks()}
//   viewAllHref="/library"
// />

//       {/* Search and explore */}
//       {/* <section
//         id="explore"
//         className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 sm:px-8 sm:py-20"
//       > */}
//       <section
//   id="library"
//   className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 pb-8 sm:px-8 sm:py-20"
// >
//         <div>
//           <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#66876B] sm:text-xs sm:tracking-[0.2em]">
//             Find something wonderful
//           </p>
//           <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-4xl">
//             Explore the library
//           </h2>
//           <p className="mt-2 text-sm leading-6 text-[#777C73]">
//             Find your next read by title, author, or genre.
//           </p>
//         </div>

//         {/* Search stays full-width and easy to tap on phones */}
//         <div className="relative mt-5 sm:mt-7 sm:max-w-lg">
//           <Search
//             size={19}
//             className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899084]"
//           />
//           {/* <input
//             value={search}
//             onChange={(event) => setSearch(event.target.value)}
//             placeholder="Search books or authors..."
//             aria-label="Search books or authors"
//             className="min-h-12 w-full rounded-2xl border border-[#DDE1D7] bg-white py-3 pl-12 pr-4 text-base outline-none transition placeholder:text-sm placeholder:text-[#A0A397] focus:border-[#66876B] focus:ring-2 focus:ring-[#66876B]/10 sm:rounded-full sm:pl-12 sm:text-sm"
//           /> */}
//           <input
//   ref={searchRef}
//   id="book-search"
//   value={search}
//   onChange={(event) => setSearch(event.target.value)}
//   placeholder="Search books or authors..."
//   aria-label="Search books or authors"
//   className="min-h-12 w-full rounded-2xl border border-[#DDE1D7] bg-white py-3 pl-12 pr-4 text-base outline-none focus:border-[#66876B]"
// />
//         </div>

//         {/* Scrollable category filters */}
//         {/* <div className="-mx-4 mt-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-7 sm:px-0">
//           <div className="flex w-max gap-2">
//             {categories.map((category) => (
//               <button
//                 key={category}
//                 type="button"
//                 onClick={() => setActiveCategory(category)}
//                 aria-pressed={activeCategory === category}
//                 className={`min-h-10 shrink-0 rounded-full px-4 text-xs font-medium transition sm:min-h-11 sm:px-5 sm:text-sm ${
//                   activeCategory === category
//                     ? "bg-[#244B3A] text-white"
//                     : "border border-[#E0E2D8] bg-white text-[#69756A] hover:border-[#9BAE98] hover:text-[#244B3A]"
//                 }`}
//               >
//                 {category}
//               </button>
//             ))}
//           </div>
//         </div> */}

//         <CategoryFilter
//   selectedCategory={category}
//   onCategoryChange={setCategory}
// />

//         <div className="mb-5 mt-6 flex items-center justify-between sm:mb-6 sm:mt-8">
//           <p className="text-xs text-[#777C73] sm:text-sm">
//             <span className="font-semibold text-[#203B30]">
//               {filteredBooks.length}
//             </span>{" "}
//             {filteredBooks.length === 1 ? "book" : "books"} found
//           </p>
//         </div>

//         {filteredBooks.length > 0 ? (
//           <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-7 sm:gap-y-10 lg:grid-cols-4">
//             {filteredBooks.map((book) => (
//               <BookCard key={book.id} book={book} />
//             ))}
//           </div>
//         ) : (
//           <div className="rounded-2xl border border-dashed border-[#D7DED3] px-5 py-12 text-center sm:rounded-3xl sm:py-16">
//             <Search size={28} className="mx-auto text-[#9BAE98]" />
//             <h3 className="mt-4 text-lg font-semibold">No books found</h3>
//             <p className="mt-2 text-sm text-[#777C73]">
//               Try another title, author, or category.
//             </p>
//             <button
//               type="button"
//               onClick={() => {
//                 setSearch("");
//                 setActiveCategory("All Books");
//               }}
//               className="mt-5 min-h-11 rounded-full bg-[#244B3A] px-5 text-sm font-semibold text-white"
//             >
//               Clear filters
//             </button>
//           </div>
//         )}
//       </section>

//       {/* Closing banner */}
//       <section id="about" className="scroll-mt-20 bg-[#244B3A] text-white">
//         <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:px-8 sm:py-14 md:flex-row md:items-center md:justify-between">
//           <div>
//             <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C3D4BD] sm:text-xs sm:tracking-[0.2em]">
//               Make time for a good book
//             </p>
//             <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-4xl">
//               Great books. Fresh perspectives. One library.
//             </h2>
//             <p className="mt-3 max-w-xl text-sm leading-6 text-[#D4DED2] sm:leading-7">
//               Your next reading discovery starts at BookNest.
//             </p>
//           </div>

//           <a
//             href="#explore"
//             className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F4F2E9] px-6 text-sm font-semibold text-[#244B3A] transition hover:bg-white sm:w-auto"
//           >
//             Browse Books <ArrowRight size={17} />
//           </a>
//         </div>
//       </section>

      

//       {/* Footer */}
//       <footer className="border-t border-[#E9E7DE] bg-[#FAF9F5]">
//         <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-[#777C73] sm:px-8 sm:py-7 sm:text-sm md:flex-row md:items-center md:justify-between">
//           <Link href="/" className="text-base font-bold text-[#244B3A]">
//             BookNest
//           </Link>
//           <p>Discover your next favourite book.</p>
//           {/* <p>© {new Date().getFullYear()} BookNest</p> */}
//           <p>© 2026 BookNest</p>
//         </div>
//       </footer>

// {/* Mobile Bottom Navigation */}
// {/* <nav
//   aria-label="Mobile navigation"
//   className="fixed inset-x-0 bottom-0 z-\[9999] border-t border-[#E3E1D8] bg-[#FAF9F5]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(32,59,48,0.06)] backdrop-blur-md md:hidden"
// >
//   <div className="grid grid-cols-5">
//     {[
//       { id: "home", label: "Home", icon: House },
//       { id: "search", label: "Search", icon: Search },
//       { id: "library", label: "Library", icon: LibraryBig },
//       { id: "saved", label: "Saved", icon: Bookmark },
//       { id: "profile", label: "Profile", icon: UserRound },
//     ].map((item) => {
//       const Icon = item.icon;
//       const active = activeNav === item.id;

//       return (
//         <button
//           key={item.id}
//           type="button"
//           aria-label={item.label}
//           aria-current={active ? "page" : undefined}
//           onClick={() => {
//             setActiveNav(item.id);

//             if (item.id === "home") {
//               window.scrollTo({ top: 0, behavior: "smooth" });
//             }

//             if (item.id === "search") {
//               document.getElementById("library")?.scrollIntoView({
//                 behavior: "smooth",
//                 block: "start",
//               });

//               window.setTimeout(() => searchRef.current?.focus(), 400);
//             }

//             if (item.id === "library") {
//               document.getElementById("library")?.scrollIntoView({
//                 behavior: "smooth",
//                 block: "start",
//               });
//             }

//             if (item.id === "saved") {
//               // Connect this to the saved-books page when implemented.
//               window.alert("Your saved books will appear here.");
//             }

//             if (item.id === "profile") {
//               // Connect this to the profile page when implemented.
//               window.alert("Profile page coming soon!");
//             }
//           }}
//           className={`flex min-h-16 flex-col items-center justify-center gap-1 transition-colors active:scale-95 ${
//             active
//               ? "text-[#244B3A]"
//               : "text-[#899084] hover:text-[#244B3A]"
//           }`}
//         >
//           <Icon size={22} strokeWidth={active ? 2.3 : 1.8} />

//           <span
//             className={`text-[10px] sm:text-xs ${
//               active ? "font-semibold" : "font-medium"
//             }`}
//           >
//             {item.label}
//           </span>

//           {active && (
//             <span className="absolute bottom-[calc(env(safe-area-inset-bottom)+3.5rem)] h-0.5 w-7 rounded-full bg-[#66876B] opacity-0" />
//           )}
//         </button>
//       );
//     })}
//   </div>
// </nav> */}


// {/* <nav
//   aria-label="Mobile navigation"
//   className="fixed inset-x-0 bottom-0 z-[9999] border-t border-[#E3E1D8] bg-[#FAF9F5]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(32,59,48,0.06)] backdrop-blur-md md:hidden"
// >
//   <div className="grid grid-cols-5">
//     {[
//       { id: "home", label: "Home", icon: House },
//       { id: "search", label: "Search", icon: Search },
//       { id: "library", label: "Library", icon: LibraryBig },
//       { id: "saved", label: "Saved", icon: Bookmark },
//       { id: "profile", label: "Profile", icon: UserRound },
//     ].map((item) => {
//       const Icon = item.icon;
//       const active = activeNav === item.id;

//       return (
//         <button
//           key={item.id}
//           type="button"
//           aria-label={item.label}
//           aria-current={active ? "page" : undefined}
//           onClick={() => {
//             setActiveNav(item.id);

//             if (item.id === "home") {
//               window.scrollTo({ top: 0, behavior: "smooth" });
//             }

//             if (item.id === "search") {
//               document.getElementById("library")?.scrollIntoView({
//                 behavior: "smooth",
//                 block: "start",
//               });

//               window.setTimeout(() => searchRef.current?.focus(), 400);
//             }

//             if (item.id === "library") {
//               document.getElementById("library")?.scrollIntoView({
//                 behavior: "smooth",
//                 block: "start",
//               });
//             }

//             if (item.id === "saved") {
//               window.location.href = "/library";
//             }

//             if (item.id === "profile") {
//               window.alert("Profile page coming soon!");
//             }
//           }}
//           className={`flex min-h-16 flex-col items-center justify-center gap-1 transition-colors active:scale-95 ${
//             active
//               ? "text-[#244B3A]"
//               : "text-[#899084] hover:text-[#244B3A]"
//           }`}
//         >
//           <Icon size={22} strokeWidth={active ? 2.3 : 1.8} />

//           <span
//             className={`text-[10px] sm:text-xs ${
//               active ? "font-semibold" : "font-medium"
//             }`}
//           >
//             {item.label}
//           </span>

//           {active && (
//             <span className="absolute bottom-[calc(env(safe-area-inset-bottom)+3.5rem)] h-0.5 w-7 rounded-full bg-[#66876B]" />
//           )}
//         </button>
//       );
//     })}
//   </div>
// </nav> */}



//     </main>
//   );
// }











"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import BookCard from "@/components/books/BookCard";
import CategoryFilter from "@/components/books/CategoryFilter";
import BookCarousel from "@/components/books/BookCarousel";

import {
  ArrowRight,
  BookOpen,
  Search,
  ChevronLeft,
  Menu,
  X,
  Sparkles,
  LibraryBig,
  ChevronRight,
} from "lucide-react";

type ApiBook = {
  _id: string;
  bookId: string;
  title: string;
  author: string;
  category: string;
  description?: string;
  format: "PDF" | "EPUB";
  coverStorageKey?: string;
  coverMimeType?: string;
  isPublished: boolean;
  createdAt?: string | null;
};

type DisplayBook = {
  id: string;
  title: string;
  author: string;
  category: string;
  cover: string;
  description?: string;
  rating?: number;
};

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("All Books");

  const [books, setBooks] = useState<ApiBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const searchRef = useRef<HTMLInputElement>(null);

  // Fetch published books from MongoDB
  useEffect(() => {
    let isMounted = true;

    async function loadBooks() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/books", {
          method: "GET",
          cache: "no-store",
        });

        const data = await response.json();

        // if (!response.ok) {
        //   throw new Error(
        //     data.message || "Unable to load books."
        //   );
        // }

        if (isMounted) {
          setBooks(
            Array.isArray(data.books) ? data.books : []
          );
        }

//         const response = await fetch("/api/books", {
//   cache: "no-store",
// });

// const data = await response.json().catch(() => null);

// if (!response.ok) {
//   console.error("Books API failed:", {
//     status: response.status,
//     statusText: response.statusText,
//     response: data,
//   });

//   throw new Error(
//     data?.message || `Unable to fetch books (${response.status})`
//   );
// }
//       } catch (err) {
//         console.error("Homepage books error:", err);

//         if (isMounted) {
//           setError(
//             err instanceof Error
//               ? err.message
//               : "Unable to load books."
//           );
//         }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadBooks();

    return () => {
      isMounted = false;
    };
  }, []);

  // Convert MongoDB book data into the format
  // expected by BookCard and BookCarousel.
  const displayBooks = useMemo<DisplayBook[]>(() => {
    return books.map((book) => ({
      id: book.bookId,
      title: book.title,
      author: book.author,
      category: book.category || "Uncategorized",
      description: book.description || "",
      cover: `/api/books/${encodeURIComponent(
        book.bookId
      )}/cover`,
    }));
  }, [books]);

  // Featured books
  const featuredBooks = displayBooks.slice(0, 2);

  // Popular books
  const popularBooks = displayBooks.slice(0, 8);

  // Search and category filtering
  const filteredBooks = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return displayBooks.filter((book) => {
      const matchesCategory =
        category === "All Books" ||
        book.category === category;

      const matchesSearch =
        !searchText ||
        book.title.toLowerCase().includes(searchText) ||
        book.author.toLowerCase().includes(searchText) ||
        book.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [displayBooks, category, search]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All Books");
  };

    // Inside your component:
    
// const categoryScrollRef = useRef<HTMLDivElement>(null);

// const scrollCategories = (direction: "left" | "right") => {
//   if (!categoryScrollRef.current) return;

//   categoryScrollRef.current.scrollBy({
//     left: direction === "left" ? -250 : 250,
//     behavior: "smooth",
//   });
// };

const [categoryElement, setCategoryElement] =
  useState<HTMLDivElement | null>(null);

const scrollCategories = (direction: "left" | "right") => {
  if (!categoryElement) return;

  categoryElement.scrollBy({
    left: direction === "left" ? -250 : 250,
    behavior: "smooth",
  });
};


  return (
    // <main className="min-h-screen overflow-x-clip bg-[#FAF9F5] pb-20 text-[#203B30] md:pb-0">
<main className="min-h-screen overflow-x-clip bg-[#FAF9F5] pb-20 text-[#203B30] md:pb-0">
  
  <main className="min-h-screen theme-bg theme-text">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E9E7DE] bg-[#FAF9F5]/95 backdrop-blur-md">
        {/* <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8"> */}

          {/* <Link
            href="/"
            className="text-xl font-bold tracking-tight text-[#244B3A]"
          >
            BookNest
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-[#557363] md:flex">
            <a href="#featured" className="transition hover:text-[#A77B45]">
              Featured
            </a>

            <a href="#explore" className="transition hover:text-[#A77B45]">
              Explore
            </a>

            <a href="#about" className="transition hover:text-[#A77B45]">
              About
            </a>
          </nav> */}
{/* 
          <button
            type="button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E9E7DE] text-[#244B3A] md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div> */}

        {menuOpen && (
          <nav className="border-t border-[#E9E7DE] bg-[#FAF9F5] px-4 py-3 md:hidden">
            {[
              ["Featured Books", "#featured"],
              ["Explore Library", "#explore"],
              ["About BookNest", "#about"],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-12 items-center justify-between border-b border-[#E9E7DE] py-3 text-sm font-medium last:border-0"
              >
                {label}
                <ChevronRight size={17} />
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-8 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:py-24">

          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#DDE5D8] bg-[#F0F3EA] px-3 py-2 text-xs font-medium text-[#42654B] sm:mb-6 sm:px-4 sm:text-sm">
              <Sparkles size={14} />
              Your next great read starts here
            </div>

            <h1 className="max-w-2xl text-[2.65rem] font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              A little more
              <span className="block font-serif italic text-[#66876B]">
                reading.
              </span>
              A lot more possibility.
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#73786E] sm:mt-6 sm:text-lg sm:leading-8">
              Discover stories, practical knowledge, and fresh ideas in one
              thoughtful digital library.
            </p>

            <a
              href="#explore"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#244B3A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#183629] active:scale-[0.99] sm:mt-8 sm:w-auto sm:px-7"
            >
              Explore the Library
              <ArrowRight size={17} />
            </a>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs text-[#73786E] sm:mt-9 sm:gap-x-8 sm:text-sm">
              <span className="flex items-center gap-2">
                <BookOpen size={16} className="text-[#66876B]" />
                Curated collection
              </span>

              <span className="flex items-center gap-2">
                <LibraryBig size={16} className="text-[#66876B]" />
                Multiple genres
              </span>
            </div>
          </div>

          {/* Dynamic featured book artwork */}
          <div
            id="featured"
            className="relative mx-auto hidden w-full max-w-md grid-cols-2 items-center gap-5 sm:grid"
          >
            <div className="absolute inset-8 rounded-full bg-[#E9EDE1] blur-3xl" />

            {featuredBooks.length > 0 ? (
              featuredBooks.map((book, index) => (
                <div
                  key={book.id}
                  className={`relative rounded-2xl bg-white p-2 shadow-xl transition duration-300 hover:-translate-y-2 ${
                    index === 0
                      ? "mt-10 rotate-[-6deg]"
                      : "mb-10 rotate-[5deg]"
                  }`}
                >
                  <Link
                    href={`/books/${book.id}`}
                    className="block"
                  >
                    <img
                      src={book.cover}
                      alt={`Cover of ${book.title}`}
                      className="aspect-[3/4] w-full rounded-xl object-cover"
                    />

                    <p className="px-2 pb-1 pt-3 text-sm font-semibold">
                      {book.title}
                    </p>
                  </Link>

                  <Link
                    href={`/books/${book.id}`}
                    className="mt-2 flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#244B3A] px-3 text-xs font-semibold text-white transition hover:bg-[#183629]"
                  >
                    View Details
                    <ArrowRight size={14} />
                  </Link>
                </div>
              ))
            ) : (
              <div className="col-span-2 relative flex aspect-[4/3] items-center justify-center rounded-3xl bg-[#E9EDE1] text-sm text-[#66876B]">
                Your next great read awaits.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Popular Reads */}
      {!loading && !error && popularBooks.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-8">
          <BookCarousel
            title="Popular Reads"
            description="Explore books from our growing collection."
            books={popularBooks}
            viewAllHref="/library"
          />
        </section>
      )}

     
<section
  id="explore"
  className="mx-auto max-w-7xl scroll-mt-20 px-4 py-12 pb-8 sm:px-8 sm:py-20"
>
  
  <div>
    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#66876B] sm:text-xs sm:tracking-[0.2em]">
      Find something wonderful
    </p>

    <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-4xl">
      Explore the library
    </h2>

    <p className="mt-2 text-sm leading-6 text-[#777C73]">
      Find your next read by title, author, or genre.
    </p>
  </div>

  {/* Search */}
  {/* <div className="relative mt-5 sm:mt-7 sm:max-w-lg">
    <Search
      size={19}
      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899084]"
    />

    <input
      ref={searchRef}
      id="book-search"
      value={search}
      onChange={(event) => setSearch(event.target.value)}
      placeholder="Search books or authors..."
      aria-label="Search books or authors"
      className="min-h-12 w-full rounded-2xl border border-[#DDE1D7] bg-white py-3 pl-12 pr-4 text-base outline-none transition focus:border-[#66876B] focus:ring-2 focus:ring-[#66876B]/10 sm:text-sm"
    />
  </div> */}
  <div className="relative mt-5 sm:mt-7 sm:max-w-lg">
  <Search
    size={19}
    className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
  />

  <input
    ref={searchRef}
    id="book-search"
    value={search}
    onChange={(event) => setSearch(event.target.value)}
    placeholder="Search books or authors..."
    aria-label="Search books or authors"
    className="theme-input min-h-12 w-full rounded-2xl border py-3 pl-12 pr-4 text-base outline-none transition focus:border-[#66876B] focus:ring-2 focus:ring-[#66876B]/10 sm:text-sm"
  />
</div>

  {/* Category Filter */}
 <div className="mt-6">
  <CategoryFilter
    selectedCategory={category}
    onCategoryChange={setCategory}
    scrollRef={setCategoryElement}
  />
</div>

{/* Bottom arrows */}
{/* <div className="mt-3 flex items-center justify-between">
  <button
    type="button"
    onClick={() => scrollCategories("left")}
    disabled={!categoryElement ||
      categoryElement.scrollLeft + categoryElement.clientWidth >=
        categoryElement.scrollWidth - 1}
    aria-label="Scroll categories left"
    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E3E1D8] bg-white text-[#557363] transition hover:bg-[#244B3A] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
  >
    <ChevronLeft size={18} />
  </button>

  <button
    type="button"
    onClick={() => scrollCategories("right")}
    disabled={
      !categoryElement ||
      categoryElement.scrollLeft + categoryElement.clientWidth >=
        categoryElement.scrollWidth - 1
    }
    aria-label="Scroll categories right"
    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E3E1D8] bg-white text-[#557363] transition hover:bg-[#244B3A] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
  >
    <ChevronRight size={18} />
  </button>

  </div> */}


  <div className="mt-3 flex items-center justify-between">
  <button
    type="button"
    onClick={() => scrollCategories("left")}
    disabled={
      !categoryElement ||
      categoryElement.scrollLeft + categoryElement.clientWidth >=
        categoryElement.scrollWidth - 1
    }
    aria-label="Scroll categories left"
    className="flex h-9 w-9 items-center justify-center rounded-full border theme-border theme-surface text-[var(--primary)] transition hover:bg-[#244B3A] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
  >
    <ChevronLeft size={18} />
  </button>

  <button
    type="button"
    onClick={() => scrollCategories("right")}
    disabled={
      !categoryElement ||
      categoryElement.scrollLeft + categoryElement.clientWidth >=
        categoryElement.scrollWidth - 1
    }
    aria-label="Scroll categories right"
    className="flex h-9 w-9 items-center justify-center rounded-full border theme-border theme-surface text-[var(--primary)] transition hover:bg-[#244B3A] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
  >
    <ChevronRight size={18} />
  </button>
</div>

  {/* Results Count */}
  <div className="mb-5 mt-6 flex items-center justify-between sm:mb-6 sm:mt-8">
    <p className="text-xs text-[#777C73] sm:text-sm">
      <span className="font-semibold text-[#203B30]">
        {filteredBooks.length}
      </span>{" "}
      {filteredBooks.length === 1 ? "book" : "books"} found
    </p>
  </div>

  {/* Loading State */}
  {loading ? (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="aspect-[3/4] rounded-2xl bg-[#EAE9DF]" />
          <div className="mt-3 h-4 w-3/4 rounded bg-[#EAE9DF]" />
          <div className="mt-2 h-3 w-1/2 rounded bg-[#EAE9DF]" />
        </div>
      ))}
    </div>
  ) : error ? (
    <div className="rounded-2xl border border-dashed border-red-200 px-5 py-12 text-center">
      <p className="text-sm text-red-600">{error}</p>

      <button
        type="button"
        onClick={() => window.location.reload()}
        className="mt-5 min-h-11 rounded-full bg-[#244B3A] px-5 text-sm font-semibold text-white"
      >
        Try Again
      </button>
    </div>
  ) : filteredBooks.length > 0 ? (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-7 sm:gap-y-10 lg:grid-cols-4">
      {filteredBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  ) : (
    <div className="rounded-2xl border border-dashed border-[#D7DED3] px-5 py-12 text-center sm:rounded-3xl sm:py-16">
      <Search size={28} className="mx-auto text-[#9BAE98]" />

      <h3 className="mt-4 text-lg font-semibold">
        No books found
      </h3>

      <p className="mt-2 text-sm text-[#777C73]">
        Try another title, author, or category.
      </p>

      <button
        type="button"
        onClick={clearFilters}
        className="mt-5 min-h-11 rounded-full bg-[#244B3A] px-5 text-sm font-semibold text-white"
      >
        Clear filters
      </button>
    </div>
  )}
</section>


      {/* Closing banner */}
      <section
        id="about"
        className="scroll-mt-20 bg-[#244B3A] text-white"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:px-8 sm:py-14 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C3D4BD] sm:text-xs sm:tracking-[0.2em]">
              Make time for a good book
            </p>

            <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-4xl">
              Great books. Fresh perspectives. One library.
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-6 text-[#D4DED2] sm:leading-7">
              Your next reading discovery starts at BookNest.
            </p>
          </div>

          <a
            href="#explore"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#F4F2E9] px-6 text-sm font-semibold text-[#244B3A] transition hover:bg-white sm:w-auto"
          >
            Browse Books
            <ArrowRight size={17} />
          </a>
        </div>
      </section>

      {/* Footer */}
      {/* <footer className="border-t border-[#E9E7DE] bg-[#FAF9F5]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-[#777C73] sm:px-8 sm:py-7 sm:text-sm md:flex-row md:items-center md:justify-between"> */}
        <footer className="border-t theme-border theme-bg">
  <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-[var(--muted)] sm:px-8 sm:py-7 sm:text-sm md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className="text-base font-bold text-[#295f47]"
          >
            BookNest
          </Link>

          <p>Discover your next favourite book.</p>

          <p>© 2026 BookNest</p>
        </div>
      </footer>
      </main>
    </main>
  );
}

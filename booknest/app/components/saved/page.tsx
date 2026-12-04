
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  Trash2,
  LibraryBig,
} from "lucide-react";

const books = [
  {
    id: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Improvement",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
  },
  {
    id: "the-alchemist",
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg",
  },
  {
    id: "deep-work",
    title: "Deep Work",
    author: "Cal Newport",
    category: "Productivity",
    cover:
      "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
  },
  {
    id: "psychology-of-money",
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Finance",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
  },
  {
    id: "think-and-grow-rich",
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    category: "Personal Growth",
    cover:
      "https://covers.openlibrary.org/b/isbn/9781585424337-L.jpg",
  },
  {
    id: "sherlock-holmes",
    title: "Sherlock Holmes",
    author: "Arthur Conan Doyle",
    category: "Mystery",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780553212419-L.jpg",
  },
  {
    id: "rich-dad-poor-dad",
    title: "Rich Dad Poor Dad",
    author: "Robert T. Kiyosaki",
    category: "Finance",
    cover:
      "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg",
  },
  {
    id: "pride-and-prejudice",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    category: "Classic",
    cover:
      "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg",
  },
];

export default function SavedPage() {
  const [savedBooks, setSavedBooks] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const loadSavedBooks = () => {
      try {
        const stored = JSON.parse(
          localStorage.getItem("booknest-saved-books") || "[]"
        );

        setSavedBooks(Array.isArray(stored) ? stored : []);
      } catch {
        setSavedBooks([]);
      }

      setMounted(true);
    };

    loadSavedBooks();
  }, []);

  const savedBookList = books.filter((book) =>
    savedBooks.includes(book.id)
  );

  const removeBook = (id: string) => {
    const updated = savedBooks.filter((bookId) => bookId !== id);

    localStorage.setItem(
      "booknest-saved-books",
      JSON.stringify(updated)
    );

    setSavedBooks(updated);
  };

  const clearAll = () => {
    localStorage.removeItem("booknest-saved-books");
    setSavedBooks([]);
  };

  if (!mounted) {
    return (
      <main className="min-h-screen bg-[#FAF9F5] flex items-center justify-center">
        <p className="text-[#557363]">Loading saved books...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAF9F5] text-[#203B30] pb-28">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E8E5DC] bg-[#FAF9F5]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-[#557363] hover:text-[#203B30]"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-[#203B30]"
          >
            BookNest<span className="text-[#A77B45]">.</span>
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10 md:px-8 md:py-14">
        {/* Page heading */}
        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#A77B45]">
              <Bookmark size={16} />
              Your Collection
            </div>

            <h1 className="text-3xl font-bold tracking-tight md:text-5xl">
              Saved Books
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-[#718078] md:text-base">
              Your personal reading collection. All the books you
              have bookmarked in one place.
            </p>
          </div>

          {savedBookList.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-2 rounded-xl border border-[#E5D8D0] px-4 py-2.5 text-sm font-medium text-[#A05240] transition hover:bg-[#F6EAE5]"
            >
              <Trash2 size={16} />
              Clear All
            </button>
          )}
        </div>

        {/* Count */}
        <div className="mb-7 flex items-center gap-2 text-sm text-[#718078]">
          <Bookmark size={16} />
          <span>
            {savedBookList.length}{" "}
            {savedBookList.length === 1 ? "book" : "books"} saved
          </span>
        </div>

        {/* Empty state */}
        {savedBookList.length === 0 ? (
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-3xl border border-dashed border-[#D9DED5] bg-white/60 px-6 text-center">
            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-[#EAF0E9]">
              <Bookmark size={34} className="text-[#557363]" />
            </div>

            <h2 className="text-2xl font-bold">
              No saved books yet
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-6 text-[#718078]">
              Explore our collection and save the books you want
              to read later.
            </p>

            <Link
              href="/components/library"
              className="mt-7 flex items-center gap-2 rounded-xl bg-[#203B30] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#315443]"
            >
              <LibraryBig size={17} />
              Explore Library
            </Link>
          </div>
        ) : (
          /* Saved books grid */
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {savedBookList.map((book) => (
              <div
                key={book.id}
                className="group overflow-hidden rounded-2xl border border-[#E9E6DE] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#203B30]/10"
              >
                <Link href={`/books/${book.id}`}>
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#F0EEE7] p-3">
                    <img
                      src={book.cover}
                      alt={book.title}
                      className="h-full w-full rounded-lg object-cover shadow-md transition duration-500 group-hover:scale-[1.03]"
                    />

                    <span className="absolute left-5 top-5 rounded-full bg-[#FAF9F5]/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#557363]">
                      {book.category}
                    </span>
                  </div>
                </Link>

                <div className="p-4">
                  <Link href={`/books/${book.id}`}>
                    <h3 className="line-clamp-1 text-sm font-bold text-[#203B30]">
                      {book.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#829087]">
                      {book.author}
                    </p>
                  </Link>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <Link
                      href={`/read/${book.id}`}
                      className="flex items-center gap-1.5 rounded-lg bg-[#203B30] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#315443]"
                    >
                      <BookOpen size={14} />
                      Read
                    </Link>

                    <button
                      onClick={() => removeBook(book.id)}
                      aria-label={`Remove ${book.title} from saved books`}
                      title="Remove from saved"
                      className="rounded-lg border border-[#E9E6DE] p-2 text-[#A05240] transition hover:bg-[#F6EAE5]"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

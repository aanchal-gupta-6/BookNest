
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";

import {
  Search,
  SlidersHorizontal,
  BookOpen,
  ChevronDown,
  X,
  Sparkles,
  RefreshCw,
} from "lucide-react";

type Book = {
  _id?: string;
  bookId: string;
  title: string;
  author?: string;
  description?: string;
  category?: string;
  format?: "PDF" | "EPUB";
  coverUrl?: string;
  coverStorageKey?: string;
  createdAt?: string | null;
  isPublished?: boolean;
};

const defaultCategories = [
  "All",
  "Fiction",
  "Business",
  "Finance",
  "Self-Help",
  "Technology",
  "Biography",
  "Psychology",
  "Education",
  "Personal Growth",
  "Classic",
  "History",
];

const formatDate = (value?: string | null) => {
  if (!value) return 0;

  const date = new Date(value).getTime();

  return Number.isNaN(date) ? 0 : date;
};

export default function DiscoverPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [format, setFormat] = useState("All");
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  const fetchBooks = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/books", {
        method: "GET",
        cache: "no-store",
        signal,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          data?.message || `Unable to load books (${response.status})`
        );
      }

      if (!data?.success || !Array.isArray(data.books)) {
        throw new Error("Invalid response received from books API.");
      }

      if (!signal?.aborted) {
        setBooks(data.books);
      }
    } catch (err) {
      if (signal?.aborted) return;

      console.error("Discover books API error:", err);

      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while loading books."
      );
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchBooks(controller.signal);

    return () => controller.abort();
  }, [fetchBooks]);

  // Default categories + additional categories from uploaded books
  const categories = useMemo(() => {
    const bookCategories = books
      .map((book) => book.category?.trim())
      .filter((value): value is string => Boolean(value));

    const additionalCategories = Array.from(
      new Set(bookCategories)
    )
      .filter(
        (item) =>
          !defaultCategories.some(
            (defaultItem) =>
              defaultItem.toLowerCase() === item.toLowerCase()
          )
      )
      .sort((a, b) => a.localeCompare(b));

    return [...defaultCategories, ...additionalCategories];
  }, [books]);

  // Search, category, format and sorting
  const filteredBooks = useMemo(() => {
    let result = [...books];

    if (search.trim()) {
      const query = search.trim().toLowerCase();

      result = result.filter((book) =>
        [
          book.title,
          book.author,
          book.description,
          book.category,
        ].some((value) =>
          value?.toLowerCase().includes(query)
        )
      );
    }

    if (category !== "All") {
      result = result.filter(
        (book) =>
          book.category?.toLowerCase() === category.toLowerCase()
      );
    }

    if (format !== "All") {
      result = result.filter(
        (book) => book.format?.toUpperCase() === format
      );
    }

    if (sort === "newest") {
      result.sort(
        (a, b) => formatDate(b.createdAt) - formatDate(a.createdAt)
      );
    }

    if (sort === "oldest") {
      result.sort(
        (a, b) => formatDate(a.createdAt) - formatDate(b.createdAt)
      );
    }

    if (sort === "title") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [books, search, category, format, sort]);

  // Latest books, not popularity-ranked books
  const recentBooks = useMemo(
    () =>
      [...books]
        .sort(
          (a, b) =>
            formatDate(b.createdAt) - formatDate(a.createdAt)
        )
        .slice(0, 4),
    [books]
  );

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setFormat("All");
    setSort("newest");
  };

  const getBookLink = (book: Book) =>
    `/books/${encodeURIComponent(book.bookId)}`;

  const getCoverUrl = (book: Book) => {
    if (book.coverUrl) return book.coverUrl;

    if (book.coverStorageKey && book.bookId) {
      return `/api/books/${encodeURIComponent(book.bookId)}/cover`;
    }

    return "";
  };

  return (
    <main className="min-h-screen bg-[#f8f8f5] text-[#203d32]">
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-12">

        {/* Page Heading */}
        <section className="mb-9">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-[#a16b38]">
            <Sparkles size={16} />
            YOUR NEXT GREAT READ
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Discover Books
          </h1>

          <p className="mt-2 text-sm text-[#77857e] sm:text-base">
            Explore books, discover new ideas and find your next favourite read.
          </p>
        </section>

        {/* Search */}
        <section className="mb-9">
          <div className="flex h-14 items-center gap-3 rounded-2xl border border-[#e5e7e1] bg-white px-4 shadow-sm">
            <Search size={21} className="shrink-0 text-[#829088]" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search books, authors, categories..."
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#9ba59f]"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="text-[#77857e] hover:text-[#203d32]"
              >
                <X size={18} />
              </button>
            )}
          </div>
        </section>

        {/* Categories */}
        <section className="mb-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Browse Categories</h2>

            <span className="text-xs text-[#89958e]">
              {categories.length - 1} categories
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition ${
                  category === item
                    ? "border-[#203d32] bg-[#203d32] text-white"
                    : "border-[#e3e6df] bg-white text-[#607067] hover:border-[#203d32]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* Recently Added */}
        {!loading &&
          !error &&
          !search &&
          category === "All" &&
          format === "All" &&
          recentBooks.length > 0 && (
            <section className="mb-12">
              <div className="mb-5">
                <h2 className="text-xl font-bold">
                  Recently Added Books
                </h2>

                <p className="mt-1 text-sm text-[#89958e]">
                  Discover the latest additions to our library.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-6">
                {recentBooks.map((book) => (
                  <Link
                    key={book.bookId}
                    href={getBookLink(book)}
                    className="group min-w-0 overflow-hidden rounded-2xl border border-[#e9ebe5] bg-white p-3 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="mb-3 flex aspect-[3/4] items-center justify-center overflow-hidden rounded-xl bg-[#edf0e9]">
                      {getCoverUrl(book) ? (
                        <img
                          src={getCoverUrl(book)}
                          alt={`Cover of ${book.title}`}
                          loading="lazy"
                          className="h-full w-full object-cover transition group-hover:scale-105"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      ) : (
                        <BookOpen
                          size={35}
                          className="text-[#8a9a8e]"
                        />
                      )}
                    </div>

                    <h3 className="line-clamp-1 text-sm font-bold">
                      {book.title}
                    </h3>

                    <p className="mt-1 line-clamp-1 text-xs text-[#87938c]">
                      {book.author || "Unknown Author"}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}

        {/* All Books Header */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">
                {search ? "Search Results" : "Explore All Books"}
              </h2>

              <p className="mt-1 text-sm text-[#89958e]">
                {loading
                  ? "Loading books..."
                  : `${filteredBooks.length} books available`}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowFilters((value) => !value)}
                aria-expanded={showFilters}
                className="flex items-center gap-2 rounded-xl border border-[#e2e6df] bg-white px-4 py-2.5 text-sm font-medium hover:border-[#203d32]"
              >
                <SlidersHorizontal size={16} />
                Filters
              </button>

              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="appearance-none rounded-xl border border-[#e2e6df] bg-white py-2.5 pl-4 pr-9 text-sm outline-none"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                  <option value="title">Title A-Z</option>
                </select>

                <ChevronDown
                  size={15}
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                />
              </div>
            </div>
          </div>

          {/* Filter Panel */}
          {showFilters && (
            <div className="mb-6 flex flex-wrap items-end gap-4 rounded-2xl border border-[#e6e9e2] bg-white p-5">
              <div>
                <label className="mb-2 block text-xs font-semibold text-[#75847a]">
                  BOOK FORMAT
                </label>

                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="rounded-lg border border-[#e3e6df] bg-white px-4 py-2.5 text-sm outline-none"
                >
                  <option value="All">All Formats</option>
                  <option value="PDF">PDF</option>
                  <option value="EPUB">EPUB</option>
                </select>
              </div>

              <button
                type="button"
                onClick={clearFilters}
                className="rounded-lg px-4 py-2.5 text-sm font-semibold text-[#a16b38] hover:bg-[#f8f3ec]"
              >
                Clear all filters
              </button>
            </div>
          )}

          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {Array.from({ length: 10 }).map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="aspect-[3/4] rounded-2xl bg-[#e8ebe4]" />
                  <div className="mt-3 h-4 w-3/4 rounded bg-[#e8ebe4]" />
                  <div className="mt-2 h-3 w-1/2 rounded bg-[#e8ebe4]" />
                </div>
              ))}
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
              <p>{error}</p>

              <button
                type="button"
                onClick={() => fetchBooks()}
                className="mt-4 inline-flex items-center gap-2 font-bold underline"
              >
                <RefreshCw size={15} />
                Retry
              </button>
            </div>
          )}

          {/* Books Grid */}
          {!loading && !error && filteredBooks.length > 0 && (
            <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
              {filteredBooks.map((book) => (
                <Link
                  key={book.bookId}
                  href={getBookLink(book)}
                  className="group min-w-0"
                >
                  <div className="relative mb-3 flex aspect-[3/4] items-center justify-center overflow-hidden rounded-2xl bg-[#e9ede6] shadow-sm transition group-hover:-translate-y-1 group-hover:shadow-lg">
                    {getCoverUrl(book) ? (
                      <img
                        src={getCoverUrl(book)}
                        alt={`Cover of ${book.title}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
                        <BookOpen
                          size={38}
                          className="text-[#8c9b91]"
                        />

                        <span className="text-sm font-semibold text-[#53685b]">
                          {book.title}
                        </span>
                      </div>
                    )}

                    {book.format && (
                      <span className="absolute bottom-3 left-3 rounded-md bg-white/95 px-2 py-1 text-[10px] font-bold text-[#203d32]">
                        {book.format}
                      </span>
                    )}
                  </div>

                  <h3 className="line-clamp-2 text-sm font-bold leading-5 transition group-hover:text-[#a16b38]">
                    {book.title}
                  </h3>

                  <p className="mt-1 line-clamp-1 text-xs text-[#89958e]">
                    {book.author || "Unknown Author"}
                  </p>

                  {book.category && (
                    <p className="mt-2 text-[11px] font-medium text-[#a16b38]">
                      {book.category}
                    </p>
                  )}
                </Link>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && filteredBooks.length === 0 && (
            <div className="rounded-3xl border border-dashed border-[#dce2d9] bg-white px-5 py-16 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#edf1eb]">
                <Search size={25} className="text-[#718579]" />
              </div>

              <h3 className="text-lg font-bold">
                {books.length === 0
                  ? "No books available yet"
                  : "No books found"}
              </h3>

              <p className="mt-2 text-sm text-[#89958e]">
                {books.length === 0
                  ? "New books will appear here once they are published."
                  : "Try a different search or remove some filters."}
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-5 rounded-xl bg-[#203d32] px-5 py-3 text-sm font-semibold text-white hover:bg-[#294b3d]"
              >
                Clear filters
              </button>
            </div>
          )}
        </section>
      </div>
      {/* Footer */}
      <footer className="border-t border-[#E9E7DE] bg-[#FAF9F5]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-[#777C73] sm:px-8 sm:py-7 sm:text-sm md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className="text-base font-bold text-[#244B3A]"
          >
            BookNest
          </Link>

          <p>Discover your next favourite book.</p>

          <p>© 2026 BookNest</p>
        </div>
      </footer>
    </main>
  );
}


"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { categories } from "@/lib/books";
import {
  Search,
  X,
  SlidersHorizontal,
  BookOpen,
  Clock,
  TrendingUp,
  ChevronDown,
  Loader2,
  Image as ImageIcon,
} from "lucide-react";

// type Book = {
//   _id: string;
//   bookId: string;
//   title: string;
//   author?: string;
//   category?: string;
//   description?: string;
//   coverUrl?: string;
//   createdAt?: string;
// };

type Book = {
  _id: string;
  bookId: string;
  title: string;
  author?: string;
  category?: string;
  description?: string;
  coverStorageKey?: string;
  createdAt?: string;
};

type Pagination = {
  page: number;
  totalPages: number;
  total: number;
};

const POPULAR_SEARCHES = [
  "Atomic Habits",
  "Psychology",
  "Business",
  "Self Help",
  "Finance",
  "Technology",
];

// const CATEGORIES = [
//   "All",
//   "Fiction",
//   "Business",
//   "Finance",
//   "Self Help",
//   "Technology",
//   "Non-Fiction",
//   "Biography",
//   "Psychology",
//   "Education",
//   "Classic",
//   "History",
//   "Science",
//   "Story",
//   "Novel",
//   "Romance",
//   "Spiritual",
//   "Health",
//   "Cooking",
//   "Poetry",
//   "Mystery",
// ];

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<Book[]>([]);
  const [suggestions, setSuggestions] = useState<Book[]>([]);
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("newest");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    totalPages: 1,
    total: 0,
  });

  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef<HTMLInputElement>(null);
  const requestRef = useRef(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("booknest_recent_searches");
      if (saved) setRecentSearches(JSON.parse(saved));
    } catch {
      setRecentSearches([]);
    }
  }, []);

  const saveRecentSearch = (value: string) => {
    const cleaned = value.trim();
    if (!cleaned) return;

    const updated = [
      cleaned,
      ...recentSearches.filter(
        (item) => item.toLowerCase() !== cleaned.toLowerCase()
      ),
    ].slice(0, 8);

    setRecentSearches(updated);

    localStorage.setItem(
      "booknest_recent_searches",
      JSON.stringify(updated)
    );
  };

  const fetchBooks = useCallback(
    async (page = 1, append = false, searchQuery = query) => {
      const requestId = ++requestRef.current;

      if (append) setLoadingMore(true);
      else setLoading(true);

      setError("");

      try {
        const params = new URLSearchParams({
          q: searchQuery,
          category: category === "All" ? "" : category,
          sort,
          page: String(page),
        });

        const response = await fetch(
          `/api/search?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Unable to load books.");
        }

        const data = await response.json();

        if (requestId !== requestRef.current) return;

        const results: Book[] = data.books || [];

        setBooks((previous) =>
          append ? [...previous, ...results] : results
        );

        setPagination(
          data.pagination || {
            page,
            totalPages: 1,
            total: results.length,
          }
        );
      } catch (err) {
        if (requestId === requestRef.current) {
          setError(
            err instanceof Error
              ? err.message
              : "Something went wrong."
          );
        }
      } finally {
        if (requestId === requestRef.current) {
          setLoading(false);
          setLoadingMore(false);
        }
      }
    },
    [query, category, sort]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchBooks(1, false, query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, category, sort, fetchBooks]);

  useEffect(() => {
    if (!query.trim()) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(async () => {
      try {
        const params = new URLSearchParams({
          q: query,
          category: category === "All" ? "" : category,
          sort: "newest",
          page: "1",
        });

        const response = await fetch(
          `/api/search?${params.toString()}`
        );

        if (!response.ok) return;

        const data = await response.json();
        setSuggestions((data.books || []).slice(0, 5));
      } catch {
        setSuggestions([]);
      }
    }, 250);

    return () => clearTimeout(timer);
  }, [query, category]);

  const handleSearch = (value = query) => {
    setQuery(value);
    saveRecentSearch(value);
    setShowSuggestions(false);
    inputRef.current?.blur();
  };

  const clearSearch = () => {
    setQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const removeRecentSearch = (value: string) => {
    const updated = recentSearches.filter(
      (item) => item !== value
    );

    setRecentSearches(updated);

    localStorage.setItem(
      "booknest_recent_searches",
      JSON.stringify(updated)
    );
  };

  const loadMore = () => {
    if (pagination.page < pagination.totalPages) {
      fetchBooks(pagination.page + 1, true);
    }
  };

  return (
    // <main className="min-h-screen bg-[#FAF9F5] pb-28 text-[#263B30]">
    //   <div className="mx-auto max-w-3xl px-4 sm:px-6">

    // <main className="min-h-screen w-full bg-[#FAF9F5] pb-28 text-[#263B30]">
    <main className="min-h-screen theme-bg theme-text pb-28">
  <div className="w-full px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-[#A77B45]">
            Explore BookNest
          </p>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Find your next read.
          </h1>

          {/* <p className="mt-2 text-sm text-[#203B30]/60 sm:text-base"> */}
          <p className="mt-2 text-sm text-[var(--muted)] sm:text-base">
            Search books, discover new ideas and explore your interests.
          </p>
        </div>

        {/* Search Input */}
        {/* <div className="relative z-20">
          <div className="flex items-center gap-3 rounded-2xl border border-[#203B30]/10 bg-white px-4 py-4 shadow-sm transition focus-within:border-[#A77B45] focus-within:shadow-md">
            <Search className="h-5 w-5 shrink-0 text-[#A77B45]" />

            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
                if (e.key === "Escape") {
                  setShowSuggestions(false);
                }
              }}
              placeholder="Search by book title, author or topic..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#203B30]/40 sm:text-base"
            />

            {query && (
              <button
                onClick={clearSearch}
                aria-label="Clear search"
                className="rounded-full p-1 text-[#203B30]/50 hover:bg-[#203B30]/5"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div> */}

          {/* Suggestions */}
          {/* {showSuggestions && query.trim() && (
            <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border border-[#203B30]/10 bg-white shadow-xl">
              {suggestions.length > 0 ? (
                suggestions.map((book) => (
                  <Link
                    key={book._id}
                    href={`/books/${book.bookId}`}
                    onClick={() => handleSearch(query)}
                    className="flex items-center gap-3 border-b border-[#203B30]/5 px-4 py-3 last:border-0 hover:bg-[#FAF9F5]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#203B30]/5">
                      <BookOpen className="h-5 w-5 text-[#A77B45]" />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {book.title}
                      </p>

                      <p className="text-xs text-[#203B30]/50">
                        {book.author || "Unknown author"}
                      </p>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="px-4 py-5 text-sm text-[#203B30]/50">
                  No matching suggestions found.
                </p>
              )}
            </div>
          )}
        </div> */}
        <div className="relative z-20">
  <div className="theme-input flex items-center gap-3 rounded-2xl border px-4 py-4 shadow-sm transition focus-within:border-[#A77B45] focus-within:shadow-md">
    <Search className="h-5 w-5 shrink-0 text-[var(--accent)]" />

    <input
      ref={inputRef}
      value={query}
      onChange={(e) => {
        setQuery(e.target.value);
        setShowSuggestions(true);
      }}
      onFocus={() => setShowSuggestions(true)}
      onKeyDown={(e) => {
        if (e.key === "Enter") handleSearch();
        if (e.key === "Escape") {
          setShowSuggestions(false);
        }
      }}
      placeholder="Search by book title, author or topic..."
      className="w-full bg-transparent text-sm text-[var(--foreground)] outline-none placeholder:text-[var(--muted)] sm:text-base"
    />

    {query && (
      <button
        onClick={clearSearch}
        aria-label="Clear search"
        className="rounded-full p-1 text-[var(--muted)] hover:bg-[var(--surface-hover)]"
      >
        <X className="h-4 w-4" />
      </button>
    )}
  </div>

  {/* Suggestions */}
  {showSuggestions && query.trim() && (
    <div className="absolute left-0 right-0 top-full mt-2 overflow-hidden rounded-2xl border theme-border theme-card shadow-xl">
      {suggestions.length > 0 ? (
        suggestions.map((book) => (
          <Link
            key={book._id}
            href={`/books/${book.bookId}`}
            onClick={() => handleSearch(query)}
            className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3 last:border-0 hover:bg-[var(--surface-hover)]"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-secondary)]">
              <BookOpen className="h-5 w-5 text-[var(--accent)]" />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-medium">
                {book.title}
              </p>

              <p className="text-xs text-[var(--muted)]">
                {book.author || "Unknown author"}
              </p>
            </div>
          </Link>
        ))
      ) : (
        <p className="px-4 py-5 text-sm text-[var(--muted)]">
          No matching suggestions found.
        </p>
      )}
    </div>
  )}
</div>

        {/* Recent and Popular Searches */}
        {!query && (
          <div className="mt-6 grid gap-6 md:grid-cols-2">

            {recentSearches.length > 0 && (
              <section>
                <div className="mb-3 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#A77B45]" />
                  <h2 className="text-sm font-semibold">
                    Recent searches
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((item) => (
                    <div
                      key={item}
                       className="flex items-center gap-1 rounded-full border theme-border theme-chip px-3 py-2 text-xs"
                      // className="flex items-center gap-1 rounded-full border border-[#203B30]/10 bg-white px-3 py-2 text-xs"
                    >
                      <button onClick={() => handleSearch(item)}>
                        {item}
                      </button>

                      <button
                        onClick={() => removeRecentSearch(item)}
                        aria-label={`Remove ${item}`}
                        className="ml-1 text-[#203B30]/40 hover:text-red-500"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section>
              <div className="mb-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#A77B45]" />
                <h2 className="text-sm font-semibold">
                  Popular searches
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {POPULAR_SEARCHES.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSearch(item)}
                      className="rounded-full border theme-border theme-chip px-3 py-2 text-xs transition hover:border-[#A77B45] hover:bg-[var(--surface-hover)]"
                    // className="rounded-full border border-[#203B30]/10 bg-white px-3 py-2 text-xs transition hover:border-[#A77B45] hover:bg-[#A77B45]/5"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Filters */}
        <section className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#A77B45]" />

              <h2 className="text-sm font-semibold">
                Explore books
              </h2>

              {!loading && (
                <span className="text-xs text-[#203B30]/45">
                  ({pagination.total} books)
                </span>
              )}
            </div>

            <div className="relative">
              {/* <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none rounded-xl border border-[#203B30]/10 bg-white py-2 pl-3 pr-9 text-xs outline-none focus:border-[#A77B45]"
              > */}
              <select
  value={sort}
  onChange={(e) => setSort(e.target.value)}
  className="theme-input appearance-none rounded-xl border py-2 pl-3 pr-9 text-xs outline-none focus:border-[#A77B45]"
>
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="az">Title: A to Z</option>
                <option value="za">Title: Z to A</option>
              </select>

              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 focus:border-[#A77B45]" />
            </div>
          </div>

          {/* Categories */}
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
            {/* {CATEGORIES.map((item) => ( */}
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs font-medium transition ${
  category === item
    ? "border-[#203B30] bg-[#203B30] text-white"
    : "theme-chip hover:border-[#A77B45]"
}`}
                // className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${
                //   category === item
                //     ? "bg-[#203B30] text-white"
                //     : "border border-[#203B30]/10 bg-white text-[#203B30]/70 hover:border-[#A77B45]"
                // }`}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        {/* Error */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          // <div className="flex min-h-52 items-center justify-center">
          //   <Loader2 className="h-7 w-7 animate-spin text-[#A77B45]" />
          // </div>

          <div className="min-h-52 animate-pulse space-y-4 p-4">
  {/* Skeleton rows */}
  {[1, 2, 3].map((item) => (
    <div key={item} className="flex items-center gap-3">
      <div className="h-12 w-12 shrink-0 rounded-xl bg-[var(--surface-secondary)]" />

      <div className="flex-1 space-y-2">
        <div className="h-4 w-3/4 rounded bg-[var(--surface-secondary)]" />
        <div className="h-3 w-1/2 rounded bg-[var(--surface-secondary)]" />
      </div>
    </div>
  ))}
</div>


        ) : books.length > 0 ? (
          <>
            {/* Book Grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:grid-cols-4 xl:grid-cols-5">
              {books.map((book) => (
                <Link
                  key={book._id}
                  href={`/books/${book.bookId}`}
                  className="group theme-card theme-text overflow-hidden rounded-2xl border theme-border transition hover:-translate-y-1 hover:shadow-lg"
                  // className="group overflow-hidden rounded-2xl border border-[#203B30]/10 bg-white transition hover:-translate-y-1 hover:shadow-lg"
                >
                  {/* Cover */}
                  {/* <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#203B30]/5">

                    {book.coverUrl ? (
                      <img
                        src={book.coverUrl}
                        alt={book.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#203B30] to-[#315544] p-5 text-center text-white">
                        <BookOpen className="h-10 w-10 text-[#D7B98C]" />

                        <span className="line-clamp-4 text-sm font-semibold">
                          {book.title}
                        </span>
                      </div>
                    )}
                  </div> */}


{/* <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[#203B30]/5"> */}
<div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-[var(--surface-secondary)]">
  {book.coverStorageKey ? (
    <img
      src={`/api/books/${encodeURIComponent(book.bookId)}/cover`}
      alt={book.title}
      loading="lazy"
      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
      onError={(e) => {
        e.currentTarget.style.display = "none";
        e.currentTarget.nextElementSibling?.classList.remove("hidden");
      }}
    />
  ) : null}

  <div
    className={`${
      book.coverStorageKey ? "hidden" : ""
    } absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#203B30] to-[#315544] p-5 text-center text-white`}
  >
    <BookOpen className="h-10 w-10 text-[#D7B98C]" />

    <span className="line-clamp-4 text-sm font-semibold">
      {book.title}
    </span>
  </div>
</div>


                  {/* Book Details */}
                  <div className="p-3 sm:p-4">
                    {/* <h3 className="line-clamp-2 text-sm font-semibold leading-5 group-hover:text-[#A77B45]"> */}
                    <h3 className="line-clamp-2 text-sm font-semibold leading-5 group-hover:text-[var(--accent)]">
                      {book.title}
                    </h3>

                    {/* <p className="mt-1 truncate text-xs text-[#203B30]/50"> */}
                    <p className="mt-1 truncate text-xs text-[var(--muted)]">
                      {book.author || "Unknown author"}
                    </p>

                    {book.category && (
                      // <p className="mt-3 text-[10px] font-medium uppercase tracking-wider text-[#A77B45]">
                      <p className="mt-3 text-[10px] font-medium uppercase tracking-wider text-[var(--accent)]">
                        {book.category}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>

            {/* Load More */}
            {pagination.page < pagination.totalPages && (
              <div className="mt-10 flex justify-center">
                <button
                  onClick={loadMore}
                  disabled={loadingMore}
                  className="flex items-center gap-2 rounded-xl bg-[#203B30] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#315544] disabled:opacity-60"
                  // className="flex items-center gap-2 rounded-xl bg-[#203B30] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#315544] disabled:opacity-60"
                >
                  {loadingMore ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Loading...
                    </>
                  ) : (
                    "Load more books"
                  )}
                </button>
              </div>
            )}
          </>
        ) : (
          /* Empty State */
          // <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-[#203B30]/15 bg-white/50 px-5 text-center">
          //   <ImageIcon className="mb-4 h-10 w-10 text-[#A77B45]/70" />

          //   <h3 className="font-semibold">
          //     No books found
          //   </h3>

          //   <p className="mt-2 max-w-sm text-sm text-[#203B30]/50">
          //     {query
          //       ? `We couldn't find any books matching "${query}". Try another search.`
          //       : "No books are available with these filters."}
          //   </p>

          //   <button
          //     onClick={() => {
          //       setQuery("");
          //       setCategory("All");
          //       setSort("newest");
          //     }}
          //     className="mt-4 text-sm font-semibold text-[#A77B45] hover:underline"
          //   >
          //     Clear all filters
          //   </button>
          // </div>

          <div className="flex min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed theme-border theme-card px-5 text-center">
  <ImageIcon className="mb-4 h-10 w-10 text-[var(--accent)]" />

  <h3 className="font-semibold theme-heading">
    No books found
  </h3>

  <p className="mt-2 max-w-sm text-sm text-[var(--muted)]">
    {/* Keep your existing conditional message */}
  </p>

  <button
    onClick={() => {
      setQuery("");
      setCategory("All");
      setSort("newest");
    }}
    className="mt-4 text-sm font-semibold text-[var(--accent)] hover:underline"
  >
    Clear all filters
  </button>
</div>
        )}
      </div>
    </main>
  );
}


"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import Link from "next/link";

import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock3,
  FileText,
  Loader2,
  Plus,
  RefreshCw,
  Search,
  XCircle,
  PenLine,
  CalendarDays,
  BookMarked,
} from "lucide-react";

type BookStatus =
  | "draft"
  | "pending_review"
  | "published"
  | "rejected";

type Book = {
  id: string;
  title: string;
  description?: string;
  category?: string;
  coverUrl?: string;
  status: string;
  chaptersCount?: number;
  updatedAt?: string | null;
  rejectionReason?: string;
};

type Filter = "all" | BookStatus;

const filters: Filter[] = [
  "all",
  "draft",
  "pending_review",
  "published",
  "rejected",
];

const statusLabels: Record<string, string> = {
  all: "All Books",
  draft: "Draft",
  pending_review: "Under Review",
  published: "Published",
  rejected: "Rejected",
};

function statusLabel(status: string) {
  return statusLabels[status] || status;
}

function StatusIcon({ status }: { status: string }) {
  switch (status) {
    case "published":
      return <CheckCircle2 size={14} />;

    case "pending_review":
      return <Clock3 size={14} />;

    case "rejected":
      return <XCircle size={14} />;

    default:
      return <FileText size={14} />;
  }
}

function statusClasses(status: string) {
  switch (status) {
    case "published":
      return "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400";

    case "pending_review":
      return "bg-amber-500/10 text-amber-600 dark:text-amber-400";

    case "rejected":
      return "bg-red-500/10 text-red-600 dark:text-red-400";

    default:
      return "bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-gray-300";
  }
}

function formatDate(dateString?: string | null) {
  if (!dateString) return "Recently";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return "Recently";
  }

  return date.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function BookCover({
  coverUrl,
  title,
}: {
  coverUrl?: string;
  title: string;
}) {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-gray-100 dark:bg-white/5">
      {coverUrl && !imageError ? (
        <img
          src={coverUrl}
          alt={`${title} cover`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#2f644f]/10 to-[#2f644f]/5">
          <BookOpen
            size={34}
            strokeWidth={1.4}
            className="text-[#2f644f] dark:text-[#8bbca7]"
          />

          <span className="max-w-[85%] text-center text-xs font-medium text-gray-500">
            {title}
          </span>
        </div>
      )}
    </div>
  );
}

export default function MyBooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadBooks = useCallback(
    async (showRefresh = false) => {
      if (showRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      try {
        const response = await fetch("/api/write/books/mine", {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load your books."
          );
        }

        setBooks(Array.isArray(data.books) ? data.books : []);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again."
        );
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    []
  );

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const countByStatus = useCallback(
    (status: Filter) => {
      if (status === "all") return books.length;

      return books.filter((book) => book.status === status).length;
    },
    [books]
  );

  const filteredBooks = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return books.filter((book) => {
      const matchesStatus =
        filter === "all" || book.status === filter;

      const matchesSearch =
        !normalizedSearch ||
        book.title?.toLowerCase().includes(normalizedSearch) ||
        book.category?.toLowerCase().includes(normalizedSearch) ||
        book.description?.toLowerCase().includes(normalizedSearch);

      return matchesStatus && matchesSearch;
    });
  }, [books, filter, search]);

  const totalChapters = useMemo(
    () =>
      books.reduce(
        (total, book) => total + (book.chaptersCount || 0),
        0
      ),
    [books]
  );

  return (
    <main className="min-h-screen bg-[#f7f9f8] text-gray-900 dark:bg-[#101714] dark:text-white">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-gray-200/80 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#101714]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/write"
              aria-label="Back to writing dashboard"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 transition hover:bg-gray-100 dark:border-white/10 dark:hover:bg-white/5"
            >
              <ArrowLeft size={18} />
            </Link>

            <div className="min-w-0">
              <h1 className="text-lg font-bold tracking-tight">
                My Writing
              </h1>

              <p className="hidden text-xs text-gray-500 sm:block">
                Your books, stories and drafts
              </p>
            </div>
          </div>

          <Link
            href="/write/create"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-[#2f644f] px-4 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
          >
            <Plus size={17} />
            <span className="hidden sm:inline">Create Book</span>
            <span className="sm:hidden">Create</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:py-10">
        {/* Page heading */}
        <section className="mb-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#2f644f] dark:text-[#8bbca7]">
                YOUR LIBRARY
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Your Books
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-gray-500">
                Keep track of your stories, continue writing and
                manage your book submissions.
              </p>
            </div>

            <button
              type="button"
              onClick={() => loadBooks(true)}
              disabled={loading || refreshing}
              className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium transition hover:bg-gray-50 disabled:opacity-50 sm:self-auto dark:border-white/10 dark:bg-white/[0.03] dark:hover:bg-white/[0.06]"
            >
              <RefreshCw
                size={15}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </section>

        {/* Stats */}
        <section className="mb-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-center gap-2 text-gray-500">
              <BookOpen size={16} />
              <span className="text-xs font-medium">Total Books</span>
            </div>

            <p className="mt-3 text-2xl font-bold">
              {books.length}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-center gap-2 text-gray-500">
              <BookMarked size={16} />
              <span className="text-xs font-medium">Chapters</span>
            </div>

            <p className="mt-3 text-2xl font-bold">
              {totalChapters}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-center gap-2 text-gray-500">
              <PenLine size={16} />
              <span className="text-xs font-medium">Drafts</span>
            </div>

            <p className="mt-3 text-2xl font-bold">
              {countByStatus("draft")}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-center gap-2 text-gray-500">
              <CheckCircle2 size={16} />
              <span className="text-xs font-medium">Published</span>
            </div>

            <p className="mt-3 text-2xl font-bold">
              {countByStatus("published")}
            </p>
          </div>
        </section>

        {/* Filters and search */}
        <section className="mb-6 space-y-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex gap-2 overflow-x-auto pb-1">
              {filters.map((item) => {
                const active = filter === item;

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFilter(item)}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-[#2f644f] text-white"
                        : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 dark:border-white/10 dark:bg-white/[0.03] dark:text-gray-300 dark:hover:bg-white/[0.06]"
                    }`}
                  >
                    {statusLabel(item)}

                    <span
                      className={`rounded-full px-1.5 py-0.5 text-xs ${
                        active
                          ? "bg-white/20 text-white"
                          : "bg-gray-100 text-gray-500 dark:bg-white/10"
                      }`}
                    >
                      {countByStatus(item)}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:max-w-xs">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search your books..."
                className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#2f644f] dark:border-white/10 dark:bg-white/[0.03]"
              />
            </div>
          </div>
        </section>

        {/* Error state */}
        {error && (
          <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-red-500/20 bg-red-500/5 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>

            <button
              type="button"
              onClick={() => loadBooks()}
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-red-500/20 px-3 py-2 text-sm font-medium text-red-600 dark:text-red-400"
            >
              <RefreshCw size={14} />
              Try again
            </button>
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center">
            <Loader2
              size={30}
              className="animate-spin text-[#2f644f]"
            />

            <p className="mt-4 text-sm text-gray-500">
              Loading your books...
            </p>
          </div>
        ) : filteredBooks.length === 0 ? (
          /* Empty state */
          <div className="rounded-3xl border border-dashed border-gray-300 bg-white px-6 py-16 text-center dark:border-white/10 dark:bg-white/[0.03]">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#2f644f]/10">
              <BookOpen
                size={30}
                className="text-[#2f644f] dark:text-[#8bbca7]"
              />
            </div>

            <h3 className="mt-5 text-lg font-semibold">
              {search
                ? "No matching books"
                : filter === "all"
                  ? "Your writing journey starts here"
                  : `No ${statusLabel(filter).toLowerCase()} books`}
            </h3>

            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
              {search
                ? "Try another title or category."
                : filter === "all"
                  ? "Create your first book and start turning your ideas into stories."
                  : `Books with the ${statusLabel(filter).toLowerCase()} status will appear here.`}
            </p>

            {filter === "all" && !search && (
              <Link
                href="/write/create"
                className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#2f644f] px-5 text-sm font-semibold text-white transition hover:bg-[#254f3e]"
              >
                <Plus size={17} />
                Create Your First Book
              </Link>
            )}
          </div>
        ) : (
          /* Books grid */
          <>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-gray-500">
                Showing{" "}
                <span className="font-semibold text-gray-900 dark:text-white">
                  {filteredBooks.length}
                </span>{" "}
                {filteredBooks.length === 1 ? "book" : "books"}
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredBooks.map((book) => (
                <article
                  key={book.id}
                  className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-gray-200/50 dark:border-white/10 dark:bg-white/[0.03] dark:hover:shadow-black/20"
                >
                  <div className="flex gap-4 p-4">
                    {/* Cover */}
                    <div className="w-[88px] shrink-0">
                      <BookCover
                        coverUrl={book.coverUrl}
                        title={book.title}
                      />
                    </div>

                    {/* Book details */}
                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-base font-semibold leading-6">
                        {book.title || "Untitled Book"}
                      </h3>

                      <p className="mt-1.5 text-xs text-gray-500">
                        {book.category || "Uncategorized"}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen size={13} />
                          {book.chaptersCount || 0}{" "}
                          {book.chaptersCount === 1
                            ? "chapter"
                            : "chapters"}
                        </span>
                      </div>

                      <div
                        className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium ${statusClasses(
                          book.status
                        )}`}
                      >
                        <StatusIcon status={book.status} />
                        {statusLabel(book.status)}
                      </div>
                    </div>
                  </div>

                  {/* Rejection feedback */}
                  {book.status === "rejected" &&
                    book.rejectionReason && (
                      <div className="mx-4 mb-3 rounded-xl border border-red-500/10 bg-red-500/5 p-3">
                        <p className="text-xs font-semibold text-red-600 dark:text-red-400">
                          Review feedback
                        </p>

                        <p className="mt-1 line-clamp-3 text-xs leading-5 text-gray-600 dark:text-gray-300">
                          {book.rejectionReason}
                        </p>
                      </div>
                    )}

                  {/* Footer */}
                  <div className="border-t border-gray-100 px-4 py-4 dark:border-white/10">
                    <p className="mb-3 line-clamp-2 min-h-10 text-sm leading-5 text-gray-500">
                      {book.description ||
                        "Add a description to tell readers about your book."}
                    </p>

                    <div className="mb-4 flex items-center gap-1.5 text-xs text-gray-400">
                      <CalendarDays size={13} />
                      Updated {formatDate(book.updatedAt)}
                    </div>

                    <Link
                      href={`/write/${book.id}/edit`}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#2f644f] text-sm font-semibold text-[#2f644f] transition hover:bg-[#2f644f] hover:text-white dark:text-[#8bbca7] dark:hover:text-white"
                    >
                      <PenLine size={15} />

                      {book.status === "published"
                        ? "Edit Book"
                        : book.status === "pending_review"
                          ? "View Draft"
                          : "Continue Writing"}
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

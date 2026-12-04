
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  Check,
  Loader2,
  X,
} from "lucide-react";

type Chapter = {
  id: string;
  title: string;
  content: string;
  order: number;
};

type ReviewBook = {
  id: string;
  title: string;
  description: string;
  category: string;
  coverUrl: string;
  language: string;
  authorName: string;
  authorEmail: string;
  chapters: Chapter[];
};

export default function AdminReviewPreviewPage() {
  const params = useParams();
  const router = useRouter();
  const bookId = String(params.id);

  const [book, setBook] = useState<ReviewBook | null>(null);
  const [activeChapter, setActiveChapter] = useState(0);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBook() {
      try {
        const response = await fetch(
          `/api/admin/write/review/${bookId}`,
          { cache: "no-store" }
        );

        const data = await response.json();

        if (!response.ok) {
          setError(data.message || "Unable to load book.");
          return;
        }

        setBook(data.book);
      } catch {
        setError("Unable to load book preview.");
      } finally {
        setLoading(false);
      }
    }

    loadBook();
  }, [bookId]);

  async function reviewBook(action: "approve" | "reject") {
    if (!book) return;

    if (action === "reject" && !rejectionReason.trim()) {
      setError("Enter a rejection reason first.");
      return;
    }

    const confirmed = window.confirm(
      action === "approve"
        ? `Approve and publish "${book.title}"?`
        : `Reject "${book.title}"?`
    );

    if (!confirmed) return;

    setProcessing(true);
    setError("");

    try {
      const response = await fetch("/api/admin/write/review", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookId: book.id,
          action,
          rejectionReason,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Review action failed.");
        return;
      }

      router.push("/admin/write/review");
    } catch {
      setError("Unable to complete review.");
    } finally {
      setProcessing(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="animate-spin text-[#0e925d]" size={28} />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="mx-auto max-w-xl px-5 py-20 text-center">
        <p className="text-sm text-gray-500">
          {error || "Book not found."}
        </p>
        <button
          onClick={() => router.push("/admin/write/review")}
          className="mt-5 rounded-xl bg-[#0e925d] px-5 py-3 text-sm font-semibold text-white"
        >
          Back to Review
        </button>
      </div>
    );
  }

  const chapter = book.chapters[activeChapter];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-[#101714] dark:text-white">
      <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/90 backdrop-blur dark:border-white/10 dark:bg-[#101714]/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <button
            onClick={() => router.push("/admin/write/review")}
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-white/5"
          >
            <ArrowLeft size={18} />
            <span className="hidden sm:inline">Review Queue</span>
          </button>

          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-sm font-semibold">{book.title}</p>
            <p className="text-xs text-amber-600">Pending review</p>
          </div>

          <button
            onClick={() => reviewBook("approve")}
            disabled={processing}
            className="flex items-center gap-2 rounded-xl bg-[#0e925d] px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {processing ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Check size={16} />
            )}
            <span className="hidden sm:inline">Approve</span>
          </button>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="h-fit rounded-2xl border border-gray-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
          <div className="mb-4">
            <h2 className="font-semibold">Book Details</h2>
            <p className="mt-1 text-xs text-gray-500">
              By {book.authorName}
            </p>
            <p className="mt-1 break-all text-xs text-gray-500">
              {book.authorEmail}
            </p>
          </div>

          <div className="mb-4 space-y-1 text-xs text-gray-500">
            <p>Category: {book.category || "N/A"}</p>
            <p>Language: {book.language}</p>
            <p>Chapters: {book.chapters.length}</p>
          </div>

          <h3 className="mb-3 text-sm font-semibold">Table of Contents</h3>

          {book.chapters.length === 0 ? (
            <p className="text-sm text-gray-500">No chapters available.</p>
          ) : (
            <div className="space-y-1">
              {book.chapters.map((item, index) => (
                <button
                  key={item.id || index}
                  onClick={() => setActiveChapter(index)}
                  className={`w-full rounded-xl px-3 py-2.5 text-left text-sm ${
                    activeChapter === index
                      ? "bg-[#0e925d]/10 text-[#0e925d]"
                      : "hover:bg-gray-100 dark:hover:bg-white/5"
                  }`}
                >
                  <span className="block text-xs opacity-60">
                    Chapter {index + 1}
                  </span>
                  <span className="mt-1 block truncate font-medium">
                    {item.title}
                  </span>
                </button>
              ))}
            </div>
          )}
        </aside>

        <section className="min-w-0">
          <div className="mb-5 rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03] sm:p-8">
            <div className="mb-5 flex items-start gap-4">
              {book.coverUrl && (
                <img
                  src={book.coverUrl}
                  alt={book.title}
                  className="h-28 w-20 rounded-xl object-cover"
                />
              )}

              <div>
                <h1 className="text-2xl font-bold">{book.title}</h1>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {book.description}
                </p>
              </div>
            </div>
          </div>

          {chapter ? (
            <article className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03] sm:p-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#0e925d]">
                Chapter {activeChapter + 1}
              </p>

              <h2 className="mb-6 text-2xl font-bold">
                {chapter.title}
              </h2>

              <div className="whitespace-pre-wrap break-words text-base leading-8 text-gray-700 dark:text-gray-200">
                {chapter.content}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-gray-100 pt-5 dark:border-white/10">
                <button
                  disabled={activeChapter === 0}
                  onClick={() => setActiveChapter((value) => value - 1)}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-sm disabled:opacity-40 dark:border-white/10"
                >
                  Previous
                </button>

                <span className="text-xs text-gray-500">
                  {activeChapter + 1} / {book.chapters.length}
                </span>

                <button
                  disabled={activeChapter >= book.chapters.length - 1}
                  onClick={() => setActiveChapter((value) => value + 1)}
                  className="rounded-xl border border-gray-200 px-4 py-2 text-sm disabled:opacity-40 dark:border-white/10"
                >
                  Next
                </button>
              </div>
            </article>
          ) : (
            <div className="rounded-2xl border border-dashed border-gray-300 p-10 text-center dark:border-white/10">
              <BookOpen className="mx-auto mb-3 text-gray-400" size={30} />
              <p className="text-sm text-gray-500">No chapter content to preview.</p>
            </div>
          )}

          <div className="mt-5 rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <label className="mb-2 block text-sm font-semibold">
              Rejection reason
            </label>

            <textarea
              value={rejectionReason}
              onChange={(event) => setRejectionReason(event.target.value)}
              rows={3}
              placeholder="Explain what the author needs to improve..."
              className="w-full rounded-xl border border-gray-200 bg-gray-50 p-3 text-sm outline-none focus:border-[#0e925d] dark:border-white/10 dark:bg-black/20"
            />

            <button
              onClick={() => reviewBook("reject")}
              disabled={processing}
              className="mt-3 flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 disabled:opacity-50"
            >
              <X size={16} />
              Reject Book
            </button>
          </div>

          {error && (
            <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10">
              {error}
            </p>
          )}
        </section>
      </main>
    </div>
  );
}


"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  ImagePlus,
  Loader2,
  Save,
} from "lucide-react";

const categories = [
  "Fiction",
  "Non-Fiction",
  "Technology",
  "Business",
  "Finance",
  "Education",
  "Self-Help",
  "Biography",
  "Poetry",
  "Other",
];

export default function CreateBookPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [language, setLanguage] = useState("English");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Please enter a book title.");
      return;
    }

    if (!category) {
      setError("Please select a category.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/write/books", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          category,
          coverUrl: coverUrl.trim(),
          language,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to create book.");
      }

      router.push(`/write/${data.book.id}/edit`);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[var(--background)] px-4 py-8 text-[var(--foreground)] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/write"
          className="mb-6 inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] transition hover:text-[#0e925d]"
        >
          <ArrowLeft size={16} />
          Back to Writing
        </Link>

        <div className="mb-8">
          <p className="text-sm font-medium text-[#0e925d]">
            BOOKNEST WRITER
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            Create a new book
          </h1>

          <p className="mt-2 text-sm text-[var(--muted-foreground)]">
            Give your book a title and tell readers what it is about.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
            {/* Book details */}
            <section className="space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-7">
              <div>
                <label
                  htmlFor="title"
                  className="mb-2 block text-sm font-medium"
                >
                  Book title <span className="text-red-500">*</span>
                </label>

                <input
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter your book title"
                  maxLength={120}
                  required
                  className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 text-sm outline-none transition focus:border-[#0e925d]"
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="mb-2 block text-sm font-medium"
                >
                  Description
                </label>

                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What is your book about?"
                  rows={6}
                  maxLength={2000}
                  className="w-full resize-y rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-sm outline-none transition focus:border-[#0e925d]"
                />

                <p className="mt-1 text-right text-xs text-[var(--muted-foreground)]">
                  {description.length}/2000
                </p>
              </div>

              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block text-sm font-medium"
                >
                  Category <span className="text-red-500">*</span>
                </label>

                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                  className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 text-sm outline-none focus:border-[#0e925d]"
                >
                  <option value="">Select category</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="language"
                  className="mb-2 block text-sm font-medium"
                >
                  Language
                </label>

                <select
                  id="language"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 text-sm outline-none focus:border-[#0e925d]"
                >
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Hinglish</option>
                  <option>Other</option>
                </select>
              </div>
            </section>

            {/* Cover preview */}
            <aside className="space-y-4">
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
                <h2 className="text-sm font-semibold">Book cover</h2>

                <div className="mt-4 flex aspect-[3/4] items-center justify-center overflow-hidden rounded-xl border border-dashed border-[var(--border)] bg-[var(--muted)]">
                  {coverUrl ? (
                    <img
                      src={coverUrl}
                      alt="Book cover preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="px-6 text-center">
                      <ImagePlus
                        size={32}
                        className="mx-auto text-[var(--muted-foreground)]"
                      />
                      <p className="mt-3 text-sm font-medium">
                        Cover preview
                      </p>
                      <p className="mt-1 text-xs text-[var(--muted-foreground)]">
                        Add an image URL below
                      </p>
                    </div>
                  )}
                </div>

                <label
                  htmlFor="coverUrl"
                  className="mb-2 mt-4 block text-sm font-medium"
                >
                  Cover image URL
                </label>

                <input
                  id="coverUrl"
                  type="url"
                  value={coverUrl}
                  onChange={(e) => setCoverUrl(e.target.value)}
                  placeholder="https://..."
                  className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm outline-none focus:border-[#0e925d]"
                />

                <p className="mt-2 text-xs text-[var(--muted-foreground)]">
                  Image upload can be connected to your storage later.
                </p>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5">
                <div className="flex items-center gap-3">
                  <BookOpen className="text-[#0e925d]" size={20} />
                  <div>
                    <p className="text-sm font-medium">Start writing</p>
                    <p className="text-xs text-[var(--muted-foreground)]">
                      Your book will begin as a draft.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {error && (
            <div className="mt-5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-500">
              {error}
            </div>
          )}

          <div className="mt-6 flex flex-col-reverse justify-end gap-3 sm:flex-row">
            <Link
              href="/write"
              className="inline-flex h-11 items-center justify-center rounded-xl border border-[var(--border)] px-5 text-sm font-medium transition hover:bg-[var(--muted)]"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#0e925d] px-5 text-sm font-semibold text-white transition hover:bg-[#0b7c4e] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}
              {loading ? "Creating book..." : "Create Book"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

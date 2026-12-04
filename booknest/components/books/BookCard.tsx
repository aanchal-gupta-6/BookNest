
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Bookmark, Star, ArrowUpRight, Check } from "lucide-react";

type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  cover: string;
  rating?: number;
  description?: string;
};

type BookCardProps = {
  book: Book;
  variant?: "grid" | "compact";
};

const STORAGE_KEY = "booknest-saved-books";

export default function BookCard({
  book,
  variant = "grid",
}: BookCardProps) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      setSaved(
        Array.isArray(stored) && stored.includes(book.id)
      );
    } catch {
      setSaved(false);
    }
  }, [book.id]);

  const toggleSave = () => {
    try {
      const stored = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
      );

      const current: string[] = Array.isArray(stored) ? stored : [];

      const updated = current.includes(book.id)
        ? current.filter((id) => id !== book.id)
        : [...current, book.id];

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      setSaved(updated.includes(book.id));

      window.dispatchEvent(new Event("booknest-saved-updated"));
    } catch (error) {
      console.error("Unable to update saved books:", error);
    }
  };

  if (variant === "compact") {
    return (
      // <div className="group flex w-[250px] shrink-0 gap-3 rounded-2xl border border-[#EAE7DF] bg-white p-3 transition hover:shadow-lg hover:shadow-[#203B30]/5">
      <div className="group theme-card theme-text flex w-[250px] shrink-0 gap-3 rounded-2xl border theme-border p-3 transition hover:shadow-lg hover:shadow-[#203B30]/10">
        <Link
          href={`/books/${book.id}`}
          className="h-32 w-24 shrink-0 overflow-hidden rounded-lg bg-[#F0EEE7]"
        >
          <img
            src={book.cover}
            alt={book.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="flex min-w-0 flex-1 flex-col py-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#a57740]">
            {book.category}
          </span>

          <Link href={`/books/${book.id}`}>
            <h3 className="mt-2 line-clamp-2 text-sm font-bold text-[#1c6447]">
              {book.title}
            </h3>
            <p className="mt-1 line-clamp-1 text-xs text-[#899084]">
              {book.author}
            </p>
          </Link>

          <div className="mt-auto flex items-center justify-between">
            <span className="flex items-center gap-1 text-xs font-semibold text-[#557363]">
              <Star size={13} fill="#A77B45" stroke="#A77B45" />
              {book.rating ?? "—"}
            </span>

            <button
              type="button"
              onClick={toggleSave}
              aria-label={saved ? "Remove saved book" : "Save book"}
              className={`rounded-lg p-2 transition ${
                saved
                  ? "bg-[#EAF0E9] text-[#315443]"
                  : "text-[#899084] hover:bg-[#F0EEE7]"
              }`}
            >
              {saved ? <Check size={16} /> : <Bookmark size={16} />}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    // <article className="group overflow-hidden rounded-2xl border border-[#EAE7DF] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#203B30]/10">
    <article className="group theme-card theme-text overflow-hidden rounded-2xl border theme-border transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#203B30]/10"> 
    {/* Cover */}
      <div className="relative aspect-[3/4] overflow-hidden bg-[#F0EEE7] p-3">
        <Link href={`/books/${book.id}`} className="block h-full w-full">
          <img
            src={book.cover}
            alt={book.title}
            loading="lazy"
            className="h-full w-full rounded-lg object-cover shadow-md transition duration-500 group-hover:scale-[1.04]"
          />
        </Link>

        <span className="absolute left-5 top-5 max-w-[70%] truncate rounded-full bg-[#FAF9F5]/95 px-3 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#557363]">
          {book.category}
        </span>

        <button
          type="button"
          onClick={toggleSave}
          aria-label={saved ? "Remove from saved books" : "Save book"}
          title={saved ? "Remove from saved" : "Save book"}
          className={`absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full shadow-sm backdrop-blur-sm transition ${
            saved
              ? "bg-[#203B30] text-white"
              : "bg-white/95 text-[#557363] hover:bg-[#203B30] hover:text-white"
          }`}
        >
          {saved ? <Check size={17} /> : <Bookmark size={17} />}
        </button>
      </div>

      {/* Book information */}
      <div className="p-4">
        <Link href={`/books/${book.id}`}>
          <h3 className="line-clamp-1 text-sm font-bold text-[#33614f] transition hover:text-[#886335]">
            {book.title}
          </h3>

          <p className="mt-1 line-clamp-1 text-xs text-[#899084]">
            {book.author}
          </p>
        </Link>

        <div className="mt-4 flex items-center justify-between border-t border-[#F0EEE7] pt-3">
          {/* <span className="flex items-center gap-1 text-xs font-semibold text-[#557363]">
            <Star size={13} fill="#A77B45" stroke="#A77B45" />
            {book.rating ?? "—"}
          </span> */}

        <Link
  href={`/books/${book.id}`}
  aria-label={`Explore ${book.title}`}
  className="flex items-center gap-1 text-xs font-semibold text-[#557363] transition hover:text-[#A77B45]"
>
  Explore
  <ArrowUpRight size={14} />
</Link>
        </div>
      </div>
    </article>
  );
}

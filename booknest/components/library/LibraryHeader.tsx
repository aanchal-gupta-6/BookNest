
"use client";

import Link from "next/link";
import { Search, BookOpen, ArrowRight } from "lucide-react";

type LibraryHeaderProps = {
  totalBooks: number;
  title?: string;
  description?: string;
};

export default function LibraryHeader({
  totalBooks,
  title = "Explore the world of books.",
  description = "Discover stories, fresh perspectives and ideas worth exploring. Find your next favourite read.",
}: LibraryHeaderProps) {
  return (
    <section className="relative overflow-hidden rounded-[28px] border border-[#E8E5DC] bg-[#F2F1E9] px-6 py-9 md:px-10 md:py-12">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full border border-[#D9DED5] opacity-70" />
      <div className="pointer-events-none absolute -right-5 -top-12 h-52 w-52 rounded-full border border-[#D9DED5] opacity-70" />

      <div className="relative z-10 max-w-3xl">

        {/* Eyebrow */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D9DED5] bg-white/70 px-3 py-1.5">
          <BookOpen size={14} className="text-[#557363]" />

          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#557363]">
            The BookNest Collection
          </span>
        </div>

        {/* Heading */}
        <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-[#203B30] sm:text-4xl md:text-5xl">
          {title}
        </h1>

        {/* Description */}
        <p className="mt-4 max-w-xl text-sm leading-7 text-[#718078] md:text-base">
          {description}
        </p>

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/discover"
            className="inline-flex items-center gap-2 rounded-xl bg-[#203B30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#315443]"
          >
            Discover Books
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/discover"
            className="inline-flex items-center gap-2 rounded-xl border border-[#D9DED5] bg-white/80 px-5 py-3 text-sm font-semibold text-[#557363] transition hover:bg-white"
          >
            <Search size={16} />
            Search Collection
          </Link>
        </div>

        {/* Collection count */}
        <div className="mt-8 flex items-center gap-3 border-t border-[#D9DED5] pt-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#557363]">
            <BookOpen size={18} />
          </div>

          <div>
            <p className="text-sm font-bold text-[#203B30]">
              {totalBooks} Books
            </p>

            <p className="text-xs text-[#899084]">
              Available in our collection
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

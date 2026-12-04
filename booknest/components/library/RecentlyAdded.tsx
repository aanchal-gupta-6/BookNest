
"use client";

import Link from "next/link";
import { ArrowRight, Clock3, BookOpen } from "lucide-react";

type RecentlyAddedProps = {
  books: {
    id: string;
    title: string;
    author: string;
    category: string;
    cover: string;
    addedAt?: string;
  }[];
};

export default function RecentlyAdded({
  books,
}: RecentlyAddedProps) {
  if (!books.length) return null;

  return (
    <section className="mb-16">
      {/* Heading */}
      <div className="mb-7 flex items-end justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B45]">
            <Clock3 size={15} />
            Fresh arrivals
          </div>

          <h2 className="text-2xl font-semibold md:text-3xl">
            Recently Added
          </h2>

          <p className="mt-2 text-sm text-[#899084]">
            Discover the latest additions to our collection.
          </p>
        </div>

        <Link
          href="/discover?sort=recent"
          className="hidden items-center gap-2 text-sm font-semibold text-[#A77B45] transition hover:text-[#203B30] sm:flex"
        >
          Discover more
          <ArrowRight size={16} />
        </Link>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
        {books.slice(0, 4).map((book) => (
          <Link
            key={book.id}
            href={`/books/${book.id}`}
            className="group"
          >
            <div className="relative overflow-hidden rounded-2xl bg-[#F0EEE7] p-3">
              <img
                src={book.cover}
                alt={book.title}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-xl object-cover shadow-md transition duration-500 group-hover:scale-[1.04]"
              />

              <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full bg-[#203B30] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-white">
                <Clock3 size={11} />
                New arrival
              </span>
            </div>

            <div className="mt-4">
              <h3 className="line-clamp-1 text-sm font-semibold text-[#203B30] transition group-hover:text-[#A77B45]">
                {book.title}
              </h3>

              <p className="mt-1 text-xs text-[#899084]">
                {book.author}
              </p>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-[#A77B45]">
                  {book.category}
                </span>

                <span className="flex items-center gap-1 text-[10px] text-[#899084]">
                  <BookOpen size={12} />
                  Explore
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <Link
        href="/discover?sort=recent"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#A77B45] sm:hidden"
      >
        Discover more
        <ArrowRight size={16} />
      </Link>
    </section>
  );
}

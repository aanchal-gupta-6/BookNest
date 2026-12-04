
"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Star } from "lucide-react";

type PopularBooksProps = {
  books: {
    id: string;
    title: string;
    author: string;
    category: string;
    cover: string;
    rating?: number;
  }[];
};

export default function PopularBooks({ books }: PopularBooksProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "right" ? 260 : -260,
      behavior: "smooth",
    });
  };

  if (!books.length) return null;

  return (
    <section className="mb-16">
      {/* Section Header */}
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B45]">
            Reader favourites
          </p>

          <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
            Popular in BookNest
          </h2>

          <p className="mt-2 text-sm text-[#899084]">
            Books readers are enjoying right now.
          </p>
        </div>

        <div className="hidden items-center gap-2 sm:flex">
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll books left"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E1D8] bg-white transition hover:bg-[#203B30] hover:text-white"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={() => scroll("right")}
            aria-label="Scroll books right"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E1D8] bg-white transition hover:bg-[#203B30] hover:text-white"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Books Carousel */}
      <div
        ref={scrollRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {books.map((book) => (
          <Link
            key={book.id}
            href={`/books/${book.id}`}
            className="group w-[155px] shrink-0 snap-start sm:w-[185px]"
          >
            {/* Cover */}
            <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#F0EEE7] p-2">
              <img
                src={book.cover}
                alt={book.title}
                loading="lazy"
                className="h-full w-full rounded-lg object-cover shadow-md transition duration-500 group-hover:scale-[1.04]"
              />

              <span className="absolute left-3 top-3 rounded-full bg-[#FAF9F5]/95 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#557363]">
                Popular
              </span>
            </div>

            {/* Details */}
            <div className="mt-4">
              <h3 className="line-clamp-1 text-sm font-semibold text-[#203B30] transition group-hover:text-[#A77B45]">
                {book.title}
              </h3>

              <p className="mt-1 line-clamp-1 text-xs text-[#899084]">
                {book.author}
              </p>

              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] uppercase tracking-wider text-[#A77B45]">
                  {book.category}
                </span>

                {book.rating !== undefined && (
                  <span className="flex items-center gap-1 text-xs font-medium text-[#718078]">
                    <Star size={12} className="fill-[#A77B45] text-[#A77B45]" />
                    {book.rating}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile Navigation */}
      <div className="mt-2 flex justify-end gap-2 sm:hidden">
        <button
          onClick={() => scroll("left")}
          aria-label="Scroll books left"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E1D8] bg-white"
        >
          <ChevronLeft size={18} />
        </button>

        <button
          onClick={() => scroll("right")}
          aria-label="Scroll books right"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E3E1D8] bg-white"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}

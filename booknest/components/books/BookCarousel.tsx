
"use client";

import { useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import BookCard from "@/components/books/BookCard";

type Book = {
  id: string;
  title: string;
  author: string;
  category: string;
  cover: string;
  rating?: number;
  description?: string;
};

type BookCarouselProps = {
  title: string;
  description?: string;
  books: Book[];
  viewAllHref?: string;
  variant?: "grid" | "compact";
};

export default function BookCarousel({
  title,
  description,
  books,
  viewAllHref,
  variant = "compact",
}: BookCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    scrollRef.current.scrollBy({
      left: direction === "right" ? 320 : -320,
      behavior: "smooth",
    });
  };

  if (!books || books.length === 0) return null;

  return (
    // <section className="w-full">
    //   {/* Section Header */}
    //   <div className="mb-5 flex items-end justify-between gap-4">
    <section className="w-full theme-bg theme-text">
  {/* Section Header */}
  <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-[#125c3e] md:text-2xl">
            {title}
          </h2>

          {description && (
            <p className="mt-1 text-xs leading-5 text-[#899084] md:text-sm">
              {description}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="mr-2 flex items-center gap-1 text-xs font-semibold text-[#2b774d] transition hover:text-[#437c96]"
            >
              View All
              <ArrowRight size={15} />
            </Link>
          )}

          {/* <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Scroll left"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#E3E1D8] bg-white text-[#557363] transition hover:bg-[#203B30] hover:text-white sm:flex"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Scroll right"
            className="hidden h-9 w-9 items-center justify-center rounded-full border border-[#E3E1D8] bg-white text-[#557363] transition hover:bg-[#203B30] hover:text-white sm:flex"
          >
            <ChevronRight size={18} />
          </button> */}


<button
  type="button"
  onClick={() => scroll("left")}
  aria-label="Scroll left"
  className="hidden h-9 w-9 items-center justify-center rounded-full border theme-border theme-surface text-[var(--primary)] transition hover:border-[#557363] hover:bg-[#315443] hover:text-white sm:flex"
>
  <ChevronLeft size={18} />
</button>

<button
  type="button"
  onClick={() => scroll("right")}
  aria-label="Scroll right"
  className="hidden h-9 w-9 items-center justify-center rounded-full border theme-border theme-surface text-[var(--primary)] transition hover:border-[#557363] hover:bg-[#315443] hover:text-white sm:flex"
>
  <ChevronRight size={18} />
</button>

        </div>
      </div>

      {/* Books */}
      {variant === "compact" ? (
        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              variant="compact"
            />
          ))}
        </div>
      ) : (
        <div
          ref={scrollRef}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
        >
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </section>
  );
}

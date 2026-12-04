
"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Brain,
  Landmark,
  Feather,
  Telescope,
  Sparkles,
} from "lucide-react";

type CategoryCollectionsProps = {
  books: {
    id: string;
    category: string;
  }[];
};

const categoryConfig = [
  {
    name: "Fiction",
    description: "Stories that take you somewhere new.",
    icon: Feather,
    number: "01",
    color: "bg-[#EDE8DF]",
  },
  {
    name: "Finance",
    description: "Understand money, wealth and investing.",
    icon: Landmark,
    number: "02",
    color: "bg-[#E8ECE4]",
  },
  {
    name: "Self Improvement",
    description: "Small steps towards a better you.",
    icon: Brain,
    number: "03",
    color: "bg-[#F1E9E2]",
  },
  {
    name: "Productivity",
    description: "Focus better and achieve more.",
    icon: BriefcaseBusiness,
    number: "04",
    color: "bg-[#E9EAF0]",
  },
  {
    name: "Personal Growth",
    description: "Build confidence and discover potential.",
    icon: Sparkles,
    number: "05",
    color: "bg-[#EFEAE0]",
  },
  {
    name: "Mystery",
    description: "Uncover secrets and unexpected twists.",
    icon: Telescope,
    number: "06",
    color: "bg-[#E6EBE8]",
  },
  {
    name: "Classic",
    description: "Timeless literature worth revisiting.",
    icon: BookOpen,
    number: "07",
    color: "bg-[#EEE9E3]",
  },
];

export default function CategoryCollections({
  books,
}: CategoryCollectionsProps) {
  return (
    <section className="mb-16">
      {/* Heading */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B45]">
            Explore by interest
          </p>

          <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
            Browse by Category
          </h2>

          <p className="mt-2 text-sm text-[#899084]">
            Find books that match your interests and curiosity.
          </p>
        </div>

        <Link
          href="/discover"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#A77B45] transition hover:text-[#203B30]"
        >
          Explore all
          <ArrowUpRight size={16} />
        </Link>
      </div>

      {/* Category Grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {categoryConfig.map((category) => {
          const Icon = category.icon;

          const count = books.filter(
            (book) => book.category === category.name
          ).length;

          return (
            <Link
              key={category.name}
              href={`/library?category=${encodeURIComponent(category.name)}#all-books`}
              className={`group relative min-h-[185px] overflow-hidden rounded-2xl border border-[#E8E5DC] ${category.color} p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#203B30]/5 md:min-h-[205px] md:p-6`}
            >
              {/* Number */}
              <span className="absolute right-5 top-5 text-[10px] font-semibold tracking-widest text-[#899084]/70">
                {category.number}
              </span>

              {/* Icon */}
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/80 text-[#315443] transition duration-300 group-hover:bg-[#203B30] group-hover:text-white">
                <Icon size={21} strokeWidth={1.7} />
              </div>

              {/* Content */}
              <div className="mt-6">
                <h3 className="text-base font-semibold text-[#203B30] md:text-lg">
                  {category.name}
                </h3>

                <p className="mt-2 min-h-9 text-[11px] leading-5 text-[#718078] md:text-xs">
                  {category.description}
                </p>
              </div>

              {/* Footer */}
              <div className="mt-4 flex items-center justify-between border-t border-[#203B30]/10 pt-3">
                <span className="text-[10px] font-medium text-[#718078]">
                  {count} {count === 1 ? "book" : "books"}
                </span>

                <ArrowUpRight
                  size={17}
                  className="text-[#A77B45] transition duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

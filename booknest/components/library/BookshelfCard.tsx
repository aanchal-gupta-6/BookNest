
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";

type BookshelfCardProps = {
  title: string;
  description: string;
  category: string;
  count: number;
  covers: string[];
  number: string;
};

export default function BookshelfCard({
  title,
  description,
  category,
  count,
  covers,
  number,
}: BookshelfCardProps) {
  return (
    <Link
      href={`/library?category=${encodeURIComponent(category)}#all-books`}
      className="group block overflow-hidden rounded-2xl border border-[#E8E5DC] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#B8C5B8] hover:shadow-xl hover:shadow-[#203B30]/5"
    >
      <div className="relative flex h-48 items-center justify-center overflow-hidden bg-[#F0EEE7] px-5">
        <span className="absolute left-5 top-4 text-xs font-semibold tracking-widest text-[#A77B45]">
          {number}
        </span>

        <div className="flex items-center justify-center -space-x-5 transition-transform duration-500 group-hover:scale-105">
          {covers.slice(0, 3).map((cover, index) => (
            <div
              key={`${cover}-${index}`}
              className="h-32 w-24 overflow-hidden rounded-md bg-white shadow-lg transition-transform duration-300"
              style={{
                transform: `rotate(${(index - 1) * 8}deg)`,
                zIndex: index,
              }}
            >
              <img
                src={cover}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#203B30] shadow-sm transition group-hover:bg-[#203B30] group-hover:text-white">
          <ArrowUpRight size={18} />
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-lg font-semibold text-[#203B30]">
          {title}
        </h3>

        <p className="mt-2 min-h-10 text-xs leading-5 text-[#899084]">
          {description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-[#F0EEE7] pt-4">
          <span className="flex items-center gap-2 text-xs text-[#718078]">
            <BookOpen size={14} />
            {count} {count === 1 ? "book" : "books"}
          </span>

          <span className="text-xs font-semibold text-[#A77B45] transition group-hover:text-[#203B30]">
            Explore shelf
          </span>
        </div>
      </div>
    </Link>
  );
}

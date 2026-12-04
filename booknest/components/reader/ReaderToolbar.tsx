
"use client";

import { Minus, Plus, ChevronLeft, ChevronRight } from "lucide-react";

export type ReadingTheme = "light" | "sepia" | "dark";

type ReaderToolbarProps = {
  fontSize: number;
  setFontSize: (size: number) => void;
  theme: ReadingTheme;
  setTheme: (theme: ReadingTheme) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

export default function ReaderToolbar({
  fontSize,
  setFontSize,
  theme,
  setTheme,
  currentPage,
  totalPages,
  onPageChange,
}: ReaderToolbarProps) {
  const canGoPrevious = currentPage > 1;
  const canGoNext = currentPage < totalPages;

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E9E6DD] bg-[#FAF9F5] px-4 py-3">
      {/* Font size */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-medium text-[#899084]">Aa</span>

        <button
          type="button"
          onClick={() => setFontSize(Math.max(14, fontSize - 1))}
          disabled={fontSize <= 14}
          aria-label="Decrease font size"
          className="rounded-lg p-2 text-[#203B30] transition hover:bg-[#EDEBE4] disabled:opacity-40"
        >
          <Minus size={16} />
        </button>

        <span className="min-w-8 text-center text-sm font-medium text-[#203B30]">
          {fontSize}
        </span>

        <button
          type="button"
          onClick={() => setFontSize(Math.min(28, fontSize + 1))}
          disabled={fontSize >= 28}
          aria-label="Increase font size"
          className="rounded-lg p-2 text-[#203B30] transition hover:bg-[#EDEBE4] disabled:opacity-40"
        >
          <Plus size={16} />
        </button>
      </div>

      {/* Reading theme */}
      <div className="flex items-center gap-2">
        {(["light", "sepia", "dark"] as ReadingTheme[]).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTheme(item)}
            aria-pressed={theme === item}
            className={`rounded-lg px-3 py-2 text-xs font-medium capitalize transition ${
              theme === item
                ? "bg-[#203B30] text-white"
                : "bg-[#EEECE5] text-[#59645A] hover:bg-[#E4E1D8]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Page navigation */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!canGoPrevious}
          aria-label="Previous page"
          className="rounded-lg p-2 text-[#203B30] transition hover:bg-[#EDEBE4] disabled:opacity-40"
        >
          <ChevronLeft size={18} />
        </button>

        <span className="whitespace-nowrap text-xs text-[#59645A]">
          {currentPage} / {totalPages}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!canGoNext}
          aria-label="Next page"
          className="rounded-lg p-2 text-[#203B30] transition hover:bg-[#EDEBE4] disabled:opacity-40"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

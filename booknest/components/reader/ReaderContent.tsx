
"use client";

import type { ReadingTheme } from "./ReaderToolbar";

type ReaderContentProps = {
  title: string;
  chapterTitle: string;
  content: string;
  fontSize: number;
  theme: ReadingTheme;
};

const themeStyles: Record<
  ReadingTheme,
  { background: string; text: string; muted: string }
> = {
  light: {
    background: "#FFFFFF",
    text: "#29332C",
    muted: "#899084",
  },
  sepia: {
    background: "#F3E9D7",
    text: "#514332",
    muted: "#927D63",
  },
  dark: {
    background: "#1D2521",
    text: "#E7E9E3",
    muted: "#A1AAA2",
  },
};

export default function ReaderContent({
  title,
  chapterTitle,
  content,
  fontSize,
  theme,
}: ReaderContentProps) {
  const colors = themeStyles[theme];

  return (
    <article
      className="min-h-[65vh] w-full px-5 py-12 sm:px-10 md:px-16"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
      }}
    >
      <div className="mx-auto max-w-2xl">
        <p
          className="mb-4 text-center text-xs font-medium uppercase tracking-[0.2em]"
          style={{ color: colors.muted }}
        >
          {title}
        </p>

        <h1 className="mb-10 text-center font-serif text-3xl font-semibold leading-tight">
          {chapterTitle}
        </h1>

        <div
          className="whitespace-pre-line font-serif leading-[1.9] tracking-[0.01em]"
          style={{ fontSize: `${fontSize}px` }}
        >
          {content}
        </div>

        <div
          className="mt-16 border-t pt-5 text-center text-xs"
          style={{ borderColor: colors.muted }}
        >
          <span style={{ color: colors.muted }}>
            {chapterTitle}
          </span>
        </div>
      </div>
    </article>
  );
}

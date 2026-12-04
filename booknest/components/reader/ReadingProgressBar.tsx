type ReadingProgressBarProps = {
  currentPage: number;
  totalPages: number;
};

export default function ReadingProgressBar({
  currentPage,
  totalPages,
}: ReadingProgressBarProps) {
  const safeTotal = Math.max(totalPages, 0);
  const safeCurrent = Math.min(Math.max(currentPage, 0), safeTotal);

  const progress =
    safeTotal > 0 ? Math.round((safeCurrent / safeTotal) * 100) : 0;

  return (
    <div className="w-full rounded-2xl border border-[#E9E6DD] bg-[#FFFFFF] p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-[#203B30]">
            Your reading progress
          </p>
          <p className="mt-1 text-xs text-[#899084]">
            Page {safeCurrent} of {safeTotal}
          </p>
        </div>

        <span className="text-lg font-semibold text-[#203B30]">
          {progress}%
        </span>
      </div>

      <div
        className="h-2 w-full overflow-hidden rounded-full bg-[#EEECE5]"
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
      >
        <div
          className="h-full rounded-full bg-[#315443] transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <p className="mt-3 text-xs text-[#899084]">
        {progress === 100
          ? "Congratulations! You've completed this book."
          : `${safeTotal - safeCurrent} pages left to finish`}
      </p>
    </div>
  );
}
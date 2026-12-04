
// "use client";

// import { useReadingProgress } from "@/hooks/useReadingProgress";
// import type { ReadingStatus } from "@/lib/reading";
// import {
//   Bookmark,
//   BookOpen,
//   CheckCircle2,
//   ChevronDown,
// } from "lucide-react";

// type Props = {
//   bookId: string;
//   totalPages: number;
// };

// const options: {
//   value: ReadingStatus;
//   label: string;
//   icon: typeof Bookmark;
// }[] = [
//   {
//     value: "want",
//     label: "Want to Read",
//     icon: Bookmark,
//   },
//   {
//     value: "reading",
//     label: "Currently Reading",
//     icon: BookOpen,
//   },
//   {
//     value: "finished",
//     label: "Finished",
//     icon: CheckCircle2,
//   },
// ];

// export default function ReadingStatusSelector({
//   bookId,
//   totalPages,
// }: Props) {
//   const { getBookRecord, updateStatus, isLoaded } =
//     useReadingProgress();

//   const record = getBookRecord(bookId);
//   const currentStatus = record?.status;

//   return (
//     <div className="relative inline-flex">
//       <select
//         value={currentStatus || ""}
//         disabled={!isLoaded}
//         onChange={(event) => {
//           const status = event.target.value as ReadingStatus;

//           if (status) {
//             updateStatus(
//               bookId,
//               status,
//               totalPages,
//               record?.currentPage || 0
//             );
//           }
//         }}
//         className="h-12 appearance-none rounded-xl border border-[#E3E1D8] bg-white py-3 pl-4 pr-10 text-sm font-semibold text-[#203B30] outline-none transition focus:border-[#557363] disabled:opacity-50"
//       >
//         <option value="" disabled>
//           Add to My Reading
//         </option>

//         {options.map((option) => (
//           <option key={option.value} value={option.value}>
//             {option.label}
//           </option>
//         ))}
//       </select>

//       <ChevronDown
//         size={17}
//         className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#899084]"
//       />
//     </div>
//   );
// }



"use client";

import { useReadingProgress } from "@/hooks/useReadingProgress";
import type { ReadingStatus } from "@/lib/reading";
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

type Props = {
  bookId: string;
  totalPages: number;
};

const options: {
  value: ReadingStatus;
  label: string;
  icon: typeof Bookmark;
}[] = [
  {
    value: "want",
    label: "Want to Read",
    icon: Bookmark,
  },
  {
    value: "reading",
    label: "Currently Reading",
    icon: BookOpen,
  },
  {
    value: "finished",
    label: "Finished",
    icon: CheckCircle2,
  },
];

export default function ReadingStatusSelector({
  bookId,
  totalPages,
}: Props) {
  const {
    getBookRecord,
    updateStatus,
    isLoaded,
  } = useReadingProgress();

  const record = getBookRecord(bookId);
  const currentStatus = record?.status || "";

  return (
    // <div className="relative inline-flex">
    // <div className="relative inline-flex">
    //   <select
    //     value={currentStatus}
    //     disabled={!isLoaded}
    //     aria-label="Update reading status"
    //     onChange={(event) => {
    //       const status = event.target.value as ReadingStatus;

    //       if (!status) return;

    //       updateStatus(
    //         bookId,
    //         status,
    //         totalPages,
    //         record?.currentPage || 0
    //       );
    //     }}
    //     className="h-12 appearance-none rounded-xl border border-[#E3E1D8] bg-white py-3 pl-4 pr-10 text-sm font-semibold text-[#203B30] outline-none transition hover:border-[#A9BBA5] focus:border-[#557363] focus:ring-2 focus:ring-[#557363]/10 disabled:cursor-wait disabled:opacity-50"
    //   >
    //     <option value="" disabled>
    //       {isLoaded ? "Add to My Reading" : "Loading..."}
    //     </option>

    //     {options.map((option) => (
    //       <option key={option.value} value={option.value}>
    //         {option.label}
    //       </option>
    //     ))}
    //   </select>

    //   <ChevronDown
    //     size={17}
    //     className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#899084]"
    //   />
    // </div>



<div className="relative inline-flex">
  <select
    value={currentStatus}
    disabled={!isLoaded}
    aria-label="Update reading status"
    onChange={(event) => {
      const status = event.target.value as ReadingStatus;

      if (!status) return;

      updateStatus(
        bookId,
        status,
        totalPages,
        record?.currentPage || 0
      );
    }}
    className="
      theme-input
      h-12
      appearance-none
      rounded-xl
      border
      py-3
      pl-4
      pr-10
      text-sm
      font-semibold
      outline-none
      transition-all
      hover:border-[#A9BBA5]
      focus:border-[#557363]
      focus:ring-2
      focus:ring-[#557363]/20
      disabled:cursor-wait
      disabled:opacity-50
    "
  >
    <option value="" disabled>
      {isLoaded ? "Add to My Reading" : "Loading..."}
    </option>

    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>

  <ChevronDown
    size={17}
    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
  />
</div>


  );
}


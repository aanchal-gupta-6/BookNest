
// "use client";

// import {
//   BookOpen,
//   Bookmark,
//   CheckCircle2,
//   Headphones,
// } from "lucide-react";

// type LibraryStatsProps = {
//   totalBooks: number;
//   savedBooks?: number;
//   completedBooks?: number;
//   currentlyReading?: number;
// };

// export default function LibraryStats({
//   totalBooks,
//   savedBooks = 0,
//   completedBooks = 0,
//   currentlyReading = 0,
// }: LibraryStatsProps) {
//   const stats = [
//     {
//       label: "Total Books",
//       value: totalBooks,
//       icon: BookOpen,
//     },
//     {
//       label: "Saved Books",
//       value: savedBooks,
//       icon: Bookmark,
//     },
//     {
//       label: "Completed",
//       value: completedBooks,
//       icon: CheckCircle2,
//     },
//     {
//       label: "Currently Reading",
//       value: currentlyReading,
//       icon: Headphones,
//     },
//   ];

//   return (
//     <section className="mb-12">
//       <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
//         {stats.map((stat) => {
//           const Icon = stat.icon;

//           return (
//             <div
//               key={stat.label}
//               className="rounded-2xl border border-[#E8E5DC] bg-white p-5 transition hover:border-[#B8C5B8]"
//             >
//               <div className="flex items-center justify-between">
//                 <span className="text-xs text-[#899084]">
//                   {stat.label}
//                 </span>

//                 <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDF1EB] text-[#315443]">
//                   <Icon size={17} />
//                 </div>
//               </div>

//               <p className="mt-4 text-2xl font-semibold text-[#203B30]">
//                 {stat.value}
//               </p>
//             </div>
//           );
//         })}
//       </div>
//     </section>
//   );
// }



"use client";

import {
  BookOpen,
  Bookmark,
  CheckCircle2,
  Headphones,
} from "lucide-react";

type LibraryStatsProps = {
  totalBooks: number;
  savedBooks: number;
  completedBooks?: number;
  currentlyReading?: number;
};

export default function LibraryStats({
  totalBooks,
  savedBooks,
  completedBooks = 0,
  currentlyReading = 0,
}: LibraryStatsProps) {
  const stats = [
    {
      label: "Total Books",
      value: totalBooks,
      icon: BookOpen,
    },
    {
      label: "Saved Books",
      value: savedBooks,
      icon: Bookmark,
    },
    {
      label: "Completed",
      value: completedBooks,
      icon: CheckCircle2,
    },
    {
      label: "Currently Reading",
      value: currentlyReading,
      icon: Headphones,
    },
  ];

  return (
    <section className="mb-12">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#E8E5DC] bg-white p-5 transition hover:border-[#B8C5B8]"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#899084]">
                  {stat.label}
                </span>

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EDF1EB] text-[#315443]">
                  <Icon size={17} />
                </div>
              </div>

              <p className="mt-4 text-2xl font-semibold text-[#203B30]">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

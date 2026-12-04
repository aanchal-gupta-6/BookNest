
// "use client";

// import { useState } from "react";
// import { SlidersHorizontal } from "lucide-react";
// import { categories } from "@/lib/books";

// type CategoryFilterProps = {
//   selectedCategory?: string;
//   onCategoryChange?: (category: string) => void;
// };

// export default function CategoryFilter({
//   selectedCategory,
//   onCategoryChange,
// }: CategoryFilterProps) {
//   const [internalCategory, setInternalCategory] =
//     useState("All Books");

//   const activeCategory = selectedCategory ?? internalCategory;

//   const handleSelect = (category: string) => {
//     if (onCategoryChange) {
//       onCategoryChange(category);
//     } else {
//       setInternalCategory(category);
//     }
//   };

//   return (
//     <section className="w-full">
//       <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#557363]">
//         {/* <SlidersHorizontal size={17} />
//         Browse Categories */}
//       </div>

//       <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
//         {categories.map((category) => {
//           const active = activeCategory === category;

//           return (
//             <button
//               key={category}
//               type="button"
//               onClick={() => handleSelect(category)}
//               aria-pressed={active}
//               className={`shrink-0 rounded-full border px-5 py-2.5 text-xs font-semibold transition-all duration-200 ${
//                 active
//                   ? "border-[#203B30] bg-[#203B30] text-white shadow-sm"
//                   : "border-[#E3E1D8] bg-white text-[#718078] hover:border-[#557363] hover:text-[#203B30]"
//               }`}
//             >
//               {category}
//             </button>
//           );
//         })}
//       </div>
//     </section>
//   );
// }






"use client";

import { useState } from "react";
import { categories } from "@/lib/books";

type CategoryFilterProps = {
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
  scrollRef?: (node: HTMLDivElement | null) => void;
};

export default function CategoryFilter({
  selectedCategory,
  onCategoryChange,
  scrollRef,
}: CategoryFilterProps) {
  const [internalCategory, setInternalCategory] = useState("All");

  const activeCategory = selectedCategory ?? internalCategory;

  const handleSelect = (category: string) => {
    if (onCategoryChange) {
      onCategoryChange(category);
    } else {
      setInternalCategory(category);
    }
  };

  return (
    // <section className="w-full">
    // <section className="w-full theme-bg theme-text">
    //   <div
    //     ref={scrollRef}
    //     className="flex w-full gap-2 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    //   >
    //     {categories.map((category) => {
    //       const active = activeCategory === category;

    //       return (
    //         <button
    //           key={category}
    //           type="button"
    //           onClick={() => handleSelect(category)}
    //           aria-pressed={active}
    //           className={`shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-xs font-semibold transition-all ${
    //             active
    //               ? "border-[#203B30] bg-[#203B30] text-white"
    //               : "border-[#E3E1D8] bg-white text-[#718078] hover:border-[#557363] hover:text-[#203B30]"
    //           }`}
    //         >
    //           {category}
    //         </button>
    //       );
    //     })}
    //   </div>
    // </section>


<section className="w-full theme-bg theme-text">
  <div
    ref={scrollRef}
    className="flex w-full gap-2 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
  >
    {categories.map((category) => {
      const active = activeCategory === category;

      return (
        <button
          key={category}
          type="button"
          onClick={() => handleSelect(category)}
          aria-pressed={active}
          className={`shrink-0 whitespace-nowrap rounded-full border px-5 py-2.5 text-xs font-semibold transition-all ${
            active
              ? "border-[#315443] bg-[#315443] text-white hover:bg-[#264536]"
              : "theme-chip hover:border-[#8CAF96] hover:text-[var(--heading)]"
          }`}
        >
          {category}
        </button>
      );
    })}
  </div>
</section>

  );
}


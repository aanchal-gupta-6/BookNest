
// // "use client";

// // import Link from "next/link";
// // import { usePathname, useRouter } from "next/navigation";
// // import {
// //   House,
// //   Search,
// //   LibraryBig,
// //   Bookmark,
// //   UserRound,
// // } from "lucide-react";

// // const items = [
// //   { id: "home", label: "Home", icon: House, href: "/" },
// //   { id: "search", label: "Search", icon: Search, href: "/#library" },
// //   { id: "library", label: "Library", icon: LibraryBig, href: "/#library" },
// //   { id: "saved", label: "Saved", icon: Bookmark, href: "/saved" },
// //   { id: "profile", label: "Profile", icon: UserRound, href: "/profile" },
// // ];

// // export default function MobileNavigation() {
// //   const pathname = usePathname();
// //   const router = useRouter();

// //   function handleNavigation(id: string, href: string) {
// //     if (id === "search" || id === "library") {
// //       if (pathname === "/") {
// //         document.getElementById("library")?.scrollIntoView({
// //           behavior: "smooth",
// //           block: "start",
// //         });
// //         return;
// //       }
// //     }

// //     if (id === "profile" && pathname === "/profile") return;

// //     router.push(href);
// //   }

// //   return (
// //     <nav
// //       aria-label="Mobile navigation"
// //       className="fixed inset-x-0 bottom-0 z-\[9999] border-t border-[#E3E1D8] bg-[#FAF9F5]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(32,59,48,0.06)] backdrop-blur-md md:hidden"
// //     >
// //       <div className="grid grid-cols-5">
// //         {items.map((item) => {
// //           const Icon = item.icon;

// //           const active =
// //             item.id === "home"
// //               ? pathname === "/"
// //               : item.id === "saved"
// //                 ? pathname === "/library"
// //                 : item.id === "profile"
// //                   ? pathname === "/profile"
// //                   : false;

// //           return (
// //             <button
// //               key={item.id}
// //               type="button"
// //               aria-label={item.label}
// //               aria-current={active ? "page" : undefined}
// //               onClick={() => handleNavigation(item.id, item.href)}
// //               className={`flex min-h-16 flex-col items-center justify-center gap-1 transition-colors active:scale-95 ${
// //                 active
// //                   ? "text-[#244B3A]"
// //                   : "text-[#899084] hover:text-[#244B3A]"
// //               }`}
// //             >
// //               <Icon size={22} strokeWidth={active ? 2.3 : 1.8} />
// //               <span
// //                 className={`text-[10px] sm:text-xs ${
// //                   active ? "font-semibold" : "font-medium"
// //                 }`}
// //               >
// //                 {item.label}
// //               </span>
// //             </button>
// //           );
// //         })}
// //       </div>
// //     </nav>
// //   );
// // }



// "use client";

// import { usePathname, useRouter } from "next/navigation";
// import {
//   House,
//   Search,
//   LibraryBig,
//   Bookmark,
//   UserRound,
// } from "lucide-react";

// const items = [
//   { id: "home", label: "Home", icon: House, href: "/" },
// //   { id: "search", label: "Search", icon: Search, href: "/search" },
// { id: "search", label: "Search", icon: Search, href: "/#library" },
//   {
//     id: "library",
//     label: "Library",
//     icon: LibraryBig,
//     href: "/components/library",
//   },
//   {
//     id: "saved",
//     label: "Saved",
//     icon: Bookmark,
//     href: "/components/saved",
//   },
//   { id: "profile", label: "Profile", icon: UserRound, href: "/profile" },
// ];

// export default function MobileNavigation() {
//   const pathname = usePathname();
//   const router = useRouter();

//   function handleNavigation(href: string) {
//     if (pathname === href) return;
//     router.push(href);
//   }

//   return (
//     <nav
//       aria-label="Mobile navigation"
//       className="fixed inset-x-0 bottom-0 z-[9999] border-t border-[#E3E1D8] bg-[#FAF9F5]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(32,59,48,0.06)] backdrop-blur-md md:hidden"
//     >
//       <div className="grid grid-cols-5">
//         {items.map((item) => {
//           const Icon = item.icon;

//           const active =
//             item.id === "home"
//               ? pathname === "/"
//               : pathname === item.href ||
//                 pathname.startsWith(`${item.href}/`);

//           return (
//             <button
//               key={item.id}
//               type="button"
//               aria-label={item.label}
//               aria-current={active ? "page" : undefined}
//               onClick={() => handleNavigation(item.href)}
//               className={`flex min-h-16 flex-col items-center justify-center gap-1 transition-colors active:scale-95 ${
//                 active
//                   ? "text-[#244B3A]"
//                   : "text-[#899084] hover:text-[#244B3A]"
//               }`}
//             >
//               <Icon size={22} strokeWidth={active ? 2.3 : 1.8} />

//               <span
//                 className={`text-[10px] sm:text-xs ${
//                   active ? "font-semibold" : "font-medium"
//                 }`}
//               >
//                 {item.label}
//               </span>
//             </button>
//           );
//         })}
//       </div>
//     </nav>
//   );
// }


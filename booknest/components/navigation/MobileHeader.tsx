
// // "use client";

// // import Link from "next/link";
// // import { BookOpen, Search, UserRound } from "lucide-react";

// // export default function MobileHeader() {
// //   return (
// //     <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#E8E5DC] bg-[#FAF9F5]/95 px-4 py-3 backdrop-blur-xl md:hidden">
// //       <Link href="/" className="flex items-center gap-2">
// //         <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#203B30] text-[#D7B98C]">
// //           <BookOpen size={20} />
// //         </div>

// //         <span className="text-lg font-bold tracking-tight text-[#203B30]">
// //           BookNest
// //         </span>
// //       </Link>

// //       <div className="flex items-center gap-3">
// //         <Link
// //           href="/search"
// //           aria-label="Search books"
// //           className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8E5DC] bg-white text-[#203B30]"
// //         >
// //           <Search size={19} />
// //         </Link>

// //         <Link
// //           href="/profile"
// //           aria-label="Profile"
// //           className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EAF0E9] text-[#315443]"
// //         >
// //           <UserRound size={19} />
// //         </Link>
// //       </div>
// //     </header>
// //   );
// // }


// // "use client";

// // import Link from "next/link";
// // import { useEffect, useState } from "react";
// // import { BookOpen, Bell } from "lucide-react";

// // export default function MobileHeader() {
// //   const [unreadCount, setUnreadCount] = useState(0);

// //   useEffect(() => {
// //     const fetchNotifications = async () => {
// //       try {
// //         const response = await fetch("/api/notifications", {
// //           cache: "no-store",
// //         });

// //         if (!response.ok) return;

// //         const data = await response.json();
// //         const notifications = data.notifications || [];

// //         setUnreadCount(
// //           notifications.filter((item: any) => !item.isRead).length
// //         );
// //       } catch (error) {
// //         console.error("Notification fetch error:", error);
// //       }
// //     };

// //     fetchNotifications();
// //   }, []);

// //   return (
// //     <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#E8E5DC] bg-[#FAF9F5]/95 px-4 py-3 backdrop-blur-xl md:hidden">
// //       <Link href="/" className="flex items-center gap-2">
// //         <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#203B30] text-[#D7B98C]">
// //           <BookOpen size={20} />
// //         </div>

// //         <span className="text-lg font-bold tracking-tight text-[#203B30]">
// //           BookNest
// //         </span>
// //       </Link>

// //       <Link
// //         href="/notifications"
// //         aria-label={`Notifications, ${unreadCount} unread`}
// //         className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E5DC] bg-white text-[#203B30]"
// //       >
// //         <Bell size={20} />

// //         {unreadCount > 0 && (
// //           <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A77B45] px-1 text-[10px] font-bold text-white">
// //             {unreadCount > 9 ? "9+" : unreadCount}
// //           </span>
// //         )}
// //       </Link>
// //     </header>
// //   );
// // }




// "use client";

// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { BookOpen, Bell } from "lucide-react";
// import MobileNotifications from "@/components/navigation/MobileNotifications";

// export default function MobileHeader() {
//   const [unreadCount, setUnreadCount] = useState(0);

//   useEffect(() => {
//     let mounted = true;

//     const fetchNotifications = async () => {
//       try {
//         const response = await fetch("/api/notifications", {
//           cache: "no-store",
//         });

//         if (!response.ok) return;

//         const data = await response.json();

//         if (mounted && data.success) {
//           setUnreadCount(data.unreadCount || 0);
//         }
//       } catch (error) {
//         console.error("Notification fetch error:", error);
//       }
//     };

//     fetchNotifications();

//     return () => {
//       mounted = false;
//     };
//   }, []);

//   return (
//     // <header className="sticky top-0 z-40 flex items-center justify-between border-b border-[#E8E5DC] bg-[#FAF9F5]/95 px-4 py-3 backdrop-blur-xl md:hidden">
//     <header className="sticky top-0 z-40 flex items-center justify-between border-b theme-border bg-[var(--background)]/95 px-4 py-3 backdrop-blur-xl md:hidden">

//       <Link href="/" className="flex items-center gap-2">
//         <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#285845] text-[#D7B98C]">
//           <BookOpen size={20} />
//         </div>

//         <span className="text-lg font-bold tracking-tight text-[#245a44]">
//           BookNest
//         </span>
//       </Link>

//       {/* <Link
//         href="/notifications"
//         aria-label={`Notifications, ${unreadCount} unread`}
//         className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E5DC] bg-white text-[#203B30] transition hover:bg-[#EAF0E9]"
//       >
//         <Bell size={20} />

//         {unreadCount > 0 && (
//           <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A77B45] px-1 text-[10px] font-bold text-white">
//             {unreadCount > 9 ? "9+" : unreadCount}
//           </span>
//         )}
//       </Link>  */}
//        <MobileNotifications />
//     </header>
//   );
// }



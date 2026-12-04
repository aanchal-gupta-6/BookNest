
// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import {
//   House,
//   Search,
//   LibraryBig,
//   Headphones,
//   UserRound,
//   ChevronDown,
//   BookOpen,
// } from "lucide-react";
// import { useState } from "react";

// const navigationItems = [
//   { label: "Home", href: "/", icon: House },
//   { label: "Search", href: "/search", icon: Search },
//   { label: "Library", href: "/library", icon: LibraryBig },
//   { label: "Audio", href: "/audio", icon: Headphones },
// ];

// export default function DesktopNavigation() {
//   const pathname = usePathname();
//   const [profileOpen, setProfileOpen] = useState(false);

//   const isActive = (href: string) => {
//     if (href === "/") return pathname === "/";
//     return pathname === href || pathname.startsWith(`${href}/`);
//   };

//   return (
//     <header className="sticky top-0 z-50 hidden border-b border-[#E8E5DC] bg-[#FAF9F5]/95 backdrop-blur-xl md:block">
//       <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-8">

//         {/* Logo */}
//         <Link href="/" className="flex items-center gap-2.5">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#203B30] text-white">
//             <BookOpen size={21} />
//           </div>

//           <span className="text-2xl font-bold tracking-tight text-[#203B30]">
//             BookNest<span className="text-[#A77B45]">.</span>
//           </span>
//         </Link>

//         {/* Main Navigation */}
//         <nav className="flex items-center gap-2">
//           {navigationItems.map((item) => {
//             const Icon = item.icon;
//             const active = isActive(item.href);

//             return (
//               <Link
//                 key={item.href}
//                 href={item.href}
//                 aria-current={active ? "page" : undefined}
//                 className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
//                   active
//                     ? "bg-[#EAF0E9] text-[#244B3A]"
//                     : "text-[#718078] hover:bg-[#F0EEE7] hover:text-[#203B30]"
//                 }`}
//               >
//                 <Icon size={17} />
//                 {item.label}
//               </Link>
//             );
//           })}
//         </nav>

//         {/* Profile */}
//         <div className="relative">
//           <button
//             type="button"
//             onClick={() => setProfileOpen(!profileOpen)}
//             aria-expanded={profileOpen}
//             className="flex items-center gap-2 rounded-xl border border-[#E3E1D8] bg-white px-3 py-2.5 text-sm font-semibold text-[#203B30] transition hover:border-[#557363]"
//           >
//             <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EAF0E9]">
//               <UserRound size={16} />
//             </div>

//             <span>Profile</span>
//             <ChevronDown
//               size={15}
//               className={`transition-transform ${
//                 profileOpen ? "rotate-180" : ""
//               }`}
//             />
//           </button>

//           {profileOpen && (
//             <>
//               <button
//                 type="button"
//                 aria-label="Close profile menu"
//                 onClick={() => setProfileOpen(false)}
//                 className="fixed inset-0 z-40 cursor-default"
//               />

//               <div className="absolute right-0 top-full z-50 mt-3 w-52 overflow-hidden rounded-2xl border border-[#E8E5DC] bg-white p-2 shadow-xl shadow-[#203B30]/10">
//                 <Link
//                   href="/profile"
//                   onClick={() => setProfileOpen(false)}
//                   className="block rounded-xl px-4 py-3 text-sm text-[#557363] transition hover:bg-[#F0EEE7]"
//                 >
//                   My Profile
//                 </Link>

//                 <Link
//                   href="/profile/statistics"
//                   onClick={() => setProfileOpen(false)}
//                   className="block rounded-xl px-4 py-3 text-sm text-[#557363] transition hover:bg-[#F0EEE7]"
//                 >
//                   Reading Statistics
//                 </Link>

//                 <Link
//                   href="/profile/goals"
//                   onClick={() => setProfileOpen(false)}
//                   className="block rounded-xl px-4 py-3 text-sm text-[#557363] transition hover:bg-[#F0EEE7]"
//                 >
//                   Reading Goals
//                 </Link>

//                 <div className="my-1 border-t border-[#E8E5DC]" />

//                 <Link
//                   href="/profile/settings"
//                   onClick={() => setProfileOpen(false)}
//                   className="block rounded-xl px-4 py-3 text-sm text-[#557363] transition hover:bg-[#F0EEE7]"
//                 >
//                   Settings
//                 </Link>
//               </div>
//             </>
//           )}
//         </div>
//       </div>
//     </header>
//   );
// }



"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState,useEffect } from "react";
import { LogOut, PenLine, ShieldCheck } from "lucide-react";
import {  useRef } from "react";
import {
  BookOpen,
  Search,
  Bell,
  UserRound,
  Headphones,
  House,
  LibraryBig,
  Bookmark,
  Settings,
  BarChart3,
  Target,
  ChevronDown,
  X,
  Clock3,
   LayoutDashboard,
} from "lucide-react";

const navItems = [
  {
    label: "Home",
    href: "/",
    icon: House,
  },
  {
    label: "Search",
    href: "/search",
    icon: Search,
  },
  {
    label: "Library",
    href: "/library",
    icon: LibraryBig,
  },
  {
    label: "Write",
    href: "/write",
    icon: PenLine,
  },
  // {
  //   label: "Audio",
  //   href: "/audio",
  //   icon: Headphones,
  // },
  // {
  //   label: "Audio",
  //   href: "/audio",
  //   icon: Headphones,
  // },
  // {
  //   label: "My Reading",
  //   // href: "/library/shelves",
  //     href: "/my-reading",
  //   icon: Bookmark,
  // },
];

// const profileItems = [
//   {
//     label: "My Profile",
//     href: "/profile",
//     icon: UserRound,
//   },
//   {
//     label: "Reading Statistics",
//     href: "/profile/statistics",
//     icon: BarChart3,
//   },
//   {
//     label: "Reading Goals",
//     href: "/profile/goals",
//     icon: Target,
//   },
//   {
//     label: "Reading History",
//     href: "/library/history",
//     icon: Clock3,
//   },
//   {
//     label: "Settings",
//     href: "/profile/settings",
//     icon: Settings,
//   },


const profileItems = [
  {
    label: "My Profile",
    href: "/profile",
    icon: UserRound,
  },
  {
    label: "Dashboard",
    href: "/",
    icon: House,
  },
  {
    label: "My Library",
    href: "/library",
    icon: LibraryBig,
  },
  {
    label: "Explore genre",
    href: "/search",
    icon: Search,
  },
  {
    label: "Auther Center",
    href: "/write",
    icon:  PenLine,
  },
  {
    label: "Settings",
    href: "/profile/settings",
    icon: Settings,
  },
];



type NotificationItem = {
  id: string;
  type: "NEW_BOOK";
  title: string;
  message: string;
  bookId: string;
  createdAt: string;
  isRead: boolean;
};

export default function DesktopNavigation() {
  const pathname = usePathname();
  const router = useRouter();

  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
const [loggingOut, setLoggingOut] = useState(false);
 const [error, setError] = useState("");

  // const [userName, setUserName] = useState("Account");
  const [userName, setUserName] = useState("");
  const notificationRef = useRef<HTMLDivElement>(null);

  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
const [unreadCount, setUnreadCount] = useState(0);
const [notificationLoading, setNotificationLoading] = useState(false);
// here changes  add this line 
const profileRef = useRef<HTMLDivElement>(null);    
const fetchNotifications = async () => {
  try {
    setNotificationLoading(true);

    const response = await fetch("/api/notifications", {
      credentials: "same-origin",
      cache: "no-store",
    });

    if (response.status === 401) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }

    if (!response.ok) {
      throw new Error("Unable to fetch notifications");
    }

    const data = await response.json();

    setNotifications(
      Array.isArray(data.notifications)
        ? data.notifications
        : []
    );

    setUnreadCount(data.unreadCount || 0);
  } catch (error) {
    console.error("Notification loading failed:", error);
  } finally {
    setNotificationLoading(false);
  }
};


useEffect(() => {
  if (!userName) {
    setNotifications([]);
    setUnreadCount(0);
    return;
  }

  fetchNotifications();

  const interval = setInterval(fetchNotifications, 30000);

  return () => clearInterval(interval);
}, [userName]);


// useEffect(() => {
//   if (!userName.trim()) {
//     setNotifications([]);
//     setUnreadCount(0);
//     return;
//   }

//   fetchNotifications();

//   const interval = setInterval(fetchNotifications, 30000);

//   return () => clearInterval(interval);
// }, [userName]);

const markNotificationRead = async (notificationId: string) => {
  try {
    const response = await fetch("/api/notifications", {
      method: "PATCH",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ notificationId }),
    });

    if (!response.ok) {
      throw new Error("Unable to mark notification as read");
    }

    setNotifications((previous) =>
      previous.map((item) =>
        item.id === notificationId
          ? { ...item, isRead: true }
          : item
      )
    );

    setUnreadCount((previous) => Math.max(0, previous - 1));
  } catch (error) {
    console.error(error);
  }
};

const markAllNotificationsRead = async () => {
  try {
    const response = await fetch("/api/notifications", {
      method: "PATCH",
      credentials: "same-origin",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ markAllRead: true }),
    });

    if (!response.ok) {
      throw new Error("Unable to mark all as read");
    }

    setNotifications((previous) =>
      previous.map((item) => ({ ...item, isRead: true }))
    );

    setUnreadCount(0);
  } catch (error) {
    console.error(error);
  }
};

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const query = search.trim();

    if (!query) return;

    router.push(`/discover?q=${encodeURIComponent(query)}`);

    setSearch("");
    setSearchOpen(false);
  };
  


//   useEffect(() => {
//   async function fetchUser() {
//     try {
//       const response = await fetch("/api/auth/me", {
//         cache: "no-store",
//         credentials: "same-origin",
//       });

//       const data = await response.json();

//       if (response.ok && data.success) {
//         const account = data.user || data.admin;

//         if (account?.name || account?.email) {
//           setUserName(account.name || account.email);
//         }
//       }
//     } catch (error) {
//       console.error("Unable to fetch account:", error);
//     }
//   }

//   fetchUser();
// }, []);



useEffect(() => {
  let active = true;

  async function fetchUser() {
    try {
      const response = await fetch("/api/auth/me", {
        cache: "no-store",
        credentials: "same-origin",
      });

      if (response.status === 401) {
        if (active) setUserName("");
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to verify account");
      }

      const data = await response.json();

      if (!active) return;

      if (data.success) {
        const account = data.user || data.admin;

        setUserName(account?.name || account?.email || "");
      }
    } 
    catch (error) {
      console.error("Unable to fetch account:", error);
       
    }
  }

  fetchUser();

  return () => {
    active = false;
  };
}, []);

async function handleLogout() {
  try {
    setLoggingOut(true);

    const response = await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "same-origin",
    });

    if (!response.ok) {
      throw new Error("Unable to logout.");
    }

    router.replace("/admin/login");
    router.refresh();
  } catch (error) {
    console.error("Logout error:", error);
    setError("Logout failed. Please try again.");
    setLoggingOut(false);
  }
}



const [user, setUser] = useState<any>(null);
const [authLoading, setAuthLoading] = useState(true);

const fetchUser = async () => {
  try {
    const response = await fetch("/api/auth/me", {
      credentials: "same-origin",
      cache: "no-store",
    });

    if (response.status === 401) {
      setUser(null);
      return;
    }

    if (!response.ok) {
      throw new Error("Unable to verify account");
    }

    const data = await response.json();

    setUser(data.success ? data.user || data.admin || null : null);
  } catch (error) {
    console.error("Account check failed:", error);
    setUser(null);
  } finally {
    setAuthLoading(false);
  }
};

useEffect(() => {
  fetchUser();
}, []);

// here changes  add this line 
useEffect(() => {
  const handleClickOutside = (event: MouseEvent) => {
    if (
      profileRef.current &&
      !profileRef.current.contains(event.target as Node)
    ) {
      setProfileOpen(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);


useEffect(() => {
  const handleOutsideClick = (event: MouseEvent) => {
    if (
      notificationRef.current &&
      !notificationRef.current.contains(event.target as Node)
    ) {
      setNotificationOpen(false);
    }
  };

  document.addEventListener("mousedown", handleOutsideClick);

  return () => {
    document.removeEventListener("mousedown", handleOutsideClick);
  };
}, []);

  return (
    // <header className="sticky top-0 z-50 hidden border-b border-[#EAE7DF] bg-[#FAF9F5]/95 backdrop-blur-xl lg:block">
<header className="sticky top-0 z-50 hidden border-b theme-border bg-[var(--background)]/95 backdrop-blur-xl lg:block">
      {/* Main Header */}
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between gap-6 px-8 xl:px-12">

        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#203B30] text-white shadow-sm">
            <BookOpen size={21} strokeWidth={1.8} />
          </div>

          <span className="text-[24px] font-bold tracking-tight text-[#2f644f]">
            BookNest<span className="text-[#A77B45]">.</span>
          </span>
        </Link>

        {/* Navigation */}
        <nav className="flex h-full items-center gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              // <Link
              //   key={item.href}
              //   href={item.href}
              //   aria-current={active ? "page" : undefined}
              //   className={`relative flex h-11 items-center gap-2 rounded-xl px-4 text-[13px] transition-all duration-200 ${
              //     active
              //       ? "bg-[#EAF0E9] font-semibold text-[#203B30]"
              //       : "font-medium text-[#718078] hover:bg-[#F0EEE7] hover:text-[#29203b]"
              //   }`}
              // >
              //   <Icon size={17} strokeWidth={active ? 2.2 : 1.8} />
              //   {item.label}
              // </Link>

              <Link
  key={item.href}
  href={item.href}
  aria-current={active ? "page" : undefined}
  // className={`relative flex h-11 items-center gap-2 rounded-xl px-4 text-[13px] transition-all duration-200 ${
  //   active
  //     ? "bg-[#EAF0E9] font-semibold text-[#203B30]"
  //     : "font-medium text-[#718078] hover:bg-[#F0EEE7] hover:text-[#203B30]"
  
  // }`}
//   className={`relative flex h-11 items-center gap-2 px-4 text-[13px] transition-all duration-200 ${
//   active
//     ? "font-semibold text-[#0e925d]"
//     : "font-medium text-[#718078] hover:text-[#203B30]"
// }`}

className={`relative flex h-11 items-center gap-2 px-4 text-[14px] transition-all duration-200 ${
  active
   
  ? "font-semibold text-[#066e45]"
  : "font-medium text-[var(--text-secondary)] hover:text-[#09774b]"
}`}
>
  <Icon size={17} strokeWidth={active ? 2.2 : 1.8} />
  {item.label}

  {/* {active && (
    <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-[#203B30]" />
  )} */}
  {/* {active && (
  <span className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-[#203B30]" />
)} */}


</Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2">

          {/* Search */}
          {/* <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search books"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#557363] transition hover:bg-[#EAF0E9] hover:text-[#203B30]"
          >
            <Search size={20} strokeWidth={1.8} />
          </button> */}
            {/* {!userName && (
    <Link
      href="/admin/login"
      className="rounded-full bg-[#244B3A] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#193B2D]"
    >
      Login
    </Link>
  )}
  {userName && (
    <div className="relative">
    </div>
  )} */}



  

          {/* Notifications */}
          <div className="relative">
            {/* <button
              type="button"
              onClick={() => setNotificationOpen(!notificationOpen)}
              aria-label="Notifications"
              aria-expanded={notificationOpen}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl text-[#557363] transition hover:bg-[#EAF0E9]"
            >
              <Bell size={20} strokeWidth={1.8} />
            </button> */}


            <button
  type="button"
  onClick={() => {
    setNotificationOpen((previous) => !previous);

    if (!notificationOpen && userName) {
      fetchNotifications();
    }
  }}

//   onClick={() => {
//   const willOpen = !notificationOpen;

//   setNotificationOpen(willOpen);

//   if (willOpen && userName.trim()) {
//     fetchNotifications();
//   }
// }}

  aria-label={`Notifications, ${unreadCount} unread`}
  className="relative rounded-full p-2 text-[#9fa8a4] transition hover:bg-[#EAF0E9]"
>
  <Bell size={20} />

  {unreadCount > 0 && (
    <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D85B45] px-1 text-[9px] font-bold text-white">
      {unreadCount > 99 ? "99+" : unreadCount}
    </span>
  )}
</button>

            {/* {notificationOpen && (
              <>
                <button
                  type="button"
                  aria-label="Close notifications"
                  onClick={() => setNotificationOpen(false)}
                  className="fixed inset-0 z-40 cursor-default"
                />

                <div className="absolute right-0 top-full z-50 mt-3 w-72 rounded-2xl border border-[#E8E5DC] bg-white p-4 shadow-xl shadow-[#203B30]/10">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-[#203B30]">
                      Notifications
                    </h3>

                    <button
                      type="button"
                      onClick={() => setNotificationOpen(false)}
                      aria-label="Close"
                    >
                      <X size={16} className="text-[#899084]" />
                    </button>
                  </div>

                  <div className="py-8 text-center">
                    <Bell
                      size={25}
                      className="mx-auto mb-3 text-[#A77B45]"
                    />

                    <p className="text-sm font-semibold text-[#203B30]">
                      You're all caught up
                    </p>

                    <p className="mt-1 text-xs text-[#899084]">
                      New notifications will appear here.
                    </p>
                  </div>
                </div>
              </>
            )} */}

<div className="relative" ref={notificationRef}>
            {notificationOpen && (
  <>
    <button
      type="button"
      // aria-label="Close notifications"
      onClick={() => setNotificationOpen(false)}
        aria-label="Open notifications"
  aria-expanded={notificationOpen}
      // className="fixed inset-0 z-40 cursor-default"
       className="fixed inset-0 z-40 cursor-default bg-black/20"
    />
    
     {/* <button
  type="button"
  onClick={() => setNotificationOpen(true)}
  aria-label="Open notifications"
  aria-expanded={notificationOpen}
>
  <Bell size={20} />
</button> */}

    {/* <div className="absolute right-0 top-full z-50 mt-3 w-[340px] max-w-[90vw] overflow-hidden rounded-2xl border border-[#E8E5DC] bg-white shadow-xl shadow-[#203B30]/10"> */}
 <div
      className="absolute right-0 top-full z-50 mt-3 w-[340px] max-w-[90vw] overflow-hidden rounded-2xl border theme-border shadow-2xl shadow-black/20"
      style={{
        backgroundColor: "var(--surface)",
        opacity: 1,
        isolation: "isolate",
      }}
    >
      {/* <div className="flex items-center justify-between border-b border-[#7c786a] p-4"> */}
       <div
        className="flex items-center justify-between border-b theme-border p-4"
        style={{ backgroundColor: "var(--surface)" }}
      >
        <div>
          {/* <h3 className="font-bold text-[#203B30]"> */}
           <h3 className="font-bold theme-heading">
            Notifications
          </h3>
          {/* <p className="mt-1 text-xs text-[#899084]"> */}
           <p className="mt-1 text-xs theme-muted">
            {unreadCount} unread notifications
          </p>
        </div>

        <button
          type="button"
          onClick={markAllNotificationsRead}
          disabled={unreadCount === 0}
          // className="text-xs font-semibold text-[#315443] disabled:opacity-40"
           className="text-xs font-semibold text-[var(--primary)] transition hover:opacity-75 disabled:opacity-40"
        >
          Mark all read
        </button>
      </div>

      <div className="max-h-[380px] overflow-y-auto">

        {notificationLoading && notifications.length === 0 ? (
          // <p className="p-8 text-center text-sm text-[#899084]">
           <p className="p-8 text-center text-sm theme-muted">
            Loading notifications...
          </p>
        ) : notifications.length === 0 ? (
          // <div className="py-10 text-center">
           <div
            className="py-10 text-center"
            style={{ backgroundColor: "var(--surface)" }}
          >
            <Bell
              size={25}
              // className="mx-auto mb-3 text-[#A77B45]"
                className="mx-auto mb-3 text-[var(--accent)]"
            />
            {/* <p className="text-sm font-semibold text-[#203B30]"> */}
            <p className="text-sm font-semibold theme-heading">
              You're all caught up
            </p>
            {/* <p className="mt-1 text-xs text-[#899084]"> */}
            <p className="mt-1 text-xs theme-muted">
              New book announcements will appear here.
            </p>
          </div>
        ) : (
          notifications.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={async () => {
                if (!item.isRead) {
                  await markNotificationRead(item.id);
                }

                setNotificationOpen(false);
                router.push(
                  `/books/${encodeURIComponent(item.bookId)}`
                );
              }}
              // className={`flex w-full items-start gap-3 border-b border-[#F0EEE7] p-4 text-left transition hover:bg-[#F8F9F6] ${
              //   !item.isRead ? "bg-[#F3F7F2]" : ""
              // }`}
                className="flex w-full items-start gap-3 border-b theme-border p-4 text-left transition hover:bg-[var(--surface-hover)]"
              style={{
                backgroundColor: item.isRead
                  ? "var(--surface)"
                  : "var(--surface-secondary)",
              }}
            >
              {/* <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E9] text-[#315443]"> */}
                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-hover)] text-[var(--primary)]">
                <BookOpen size={19} />
              </div>

              <div className="min-w-0 flex-1">
                {/* <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#203B30]"> */}
                    <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold theme-heading">
                    {item.title}
                  </p>

                  {!item.isRead && (
                    // <span className="h-2 w-2 shrink-0 rounded-full bg-[#66876B]" />
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" />
                  )}
                </div>

                {/* <p className="mt-1 text-xs text-[#718078]"> */}
                 <p className="mt-1 text-xs theme-muted">
                  {item.message}
                </p>

                {/* <p className="mt-2 text-[11px] text-[#A0A69C]">
                  {new Date(item.createdAt).toLocaleDateString()}
                </p> */}
                {/* <p className="mt-1 text-xs text-gray-500"> */}
                  <p className="mt-2 text-[11px] theme-muted">
  {new Date(item.createdAt).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })}
</p>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  </>
)}





          </div></div>

        

          {/* Profile */}

{/* <div className="relative ml-1"> */}
{/* <div className="relative ml-1">
  {!userName ? (
    <Link
      href="/admin/login"
      className="inline-flex items-center justify-center rounded-full bg-[#244B3A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#193B2D]"
    >
      Login
    </Link>
  ) : (
    <>
      <button
        type="button"
        onClick={() => setProfileOpen((prev) => !prev)}
        aria-label="Open profile menu"
        aria-expanded={profileOpen}
        className={`flex items-center gap-2 rounded-full border px-2 py-1.5 transition ${
          profileOpen
            ? "border-[#557363] bg-[#EAF0E9]"
            : "border-[#E8E5DC] bg-white hover:border-[#557363]"
        }`}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF0E9] text-[#315443]">
          <UserRound size={17} />
        </div>

        <span className="max-w-[140px] truncate text-sm font-semibold text-[#203B30]">
          {userName}
        </span>

        <ChevronDown
          size={14}
          className={`mr-1 text-[#899084] transition-transform ${
            profileOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {profileOpen && (
        <>
          <button
            type="button"
            aria-label="Close profile menu"
            onClick={() => setProfileOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-[#E8E5DC] bg-white p-2 shadow-xl shadow-[#203B30]/10">
            <div className="border-b border-[#F0EEE7] px-3 py-3">
              <p className="text-sm font-bold text-[#203B30]">
                {userName}
              </p>

              <p className="mt-1 text-xs text-[#899084]">
                Manage your reading journey
              </p>
            </div>

            <div className="py-1">
              {profileItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setProfileOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-[#557363] transition hover:bg-[#F0EEE7] hover:text-[#203B30]"
                  >
                    <Icon size={17} />
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="my-1 border-t border-[#F0EEE7]" />

            <button
              type="button"
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold text-red-600 transition hover:bg-red-50"
            >
              <LogOut size={17} />
              Logout
            </button>

            <div className="my-1 border-t border-[#F0EEE7]" />

            <Link
              href="/admin/books"
              onClick={() => setProfileOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold text-[#A77B45] transition hover:bg-[#F0EEE7]"
            >
              <LayoutDashboard size={17} />
              Admin Dashboard
            </Link>
          </div>
        </>
      )}
    </>
  )}
</div>  */}


         
<div className="relative ml-1 " ref={profileRef}>
  {!userName ? (
    <Link
      href="/admin/login"
      // className="inline-flex items-center justify-center rounded-full bg-[#244B3A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#193B2D]"
   className="inline-flex items-center justify-center rounded-full bg-[#244B3A] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#193B2D]"
   
   >
      Login
    </Link>
  ) : (
    <>
      <button
        type="button"
        onClick={() => setProfileOpen((prev) => !prev)}
        aria-label="Open profile menu"
        aria-expanded={profileOpen}
        // className={`flex items-center gap-2 rounded-full border px-2 py-1.5 transition
         className={`flex items-center gap-2 rounded-full border px-2 py-1.5 transition
           ${
          profileOpen
            // ? "border-[#557363] bg-[#EAF0E9]"
            // : "border-[#E8E5DC] bg-white hover:border-[#557363]"
             ? "border-[var(--primary)] bg-[var(--surface-secondary)]"
            : "theme-border theme-surface hover:border-[var(--primary)]"
        }`}
      >
        {/* <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EAF0E9] text-[#315443]"> */}
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--primary)]">

          <UserRound size={17} />
        </div>

        {/* <span className="max-w-[140px] truncate text-sm font-semibold text-[#203B30]"> */}
          <span className="max-w-[140px] truncate text-sm font-semibold theme-heading">
          {userName}
        </span>

        <ChevronDown
          size={14}
          className={`mr-1 text-[var(--muted)] transition-transform ${
            profileOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {profileOpen && (
        // <div className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-[#E8E5DC] bg-white p-2 shadow-xl shadow-[#203B30]/10">
           <div
    className="absolute right-0 top-full z-[9999] mt-3 w-64 overflow-hidden rounded-2xl border theme-border p-2 shadow-2xl shadow-black/20"
    style={{
      backgroundColor: "var(--surface)",
      opacity: 1,
      isolation: "isolate",
    }}
  >

         {/* <div className="border-b border-[#F0EEE7] px-3 py-3">
            <p className="text-sm font-bold text-[#203B30]"> */}
             <div className="border-b theme-border px-3 py-3">
            <p className="text-sm font-bold theme-heading">
              {userName}
            </p>

            {/* <p className="mt-1 text-xs text-[#899084]"> */}
             <p className="mt-1 text-xs theme-muted">
              Manage your reading journey
            </p>
          </div>

          <div className="py-1">
            {profileItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setProfileOpen(false)}
                  // className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-[#557363] transition hover:bg-[#F0EEE7] hover:text-[#203B30]"
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-medium text-[var(--primary)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--heading)]"

             >
                  <Icon size={17} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* <div className="my-1 border-t border-[#F0EEE7]" /> */}
             <div className="my-1 border-t theme-border" />

          <button
            type="button"
            onClick={() => {
              setProfileOpen(false);
              handleLogout();
            }}
            // className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold text-red-600 transition hover:bg-red-50"
          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold text-red-600 transition hover:bg-red-500/10"

         >
            <LogOut size={17} />
            Logout
          </button>

          {/* <div className="my-1 border-t border-[#F0EEE7]" /> */}
             <div className="my-1 border-t theme-border" />

          <Link
            href="/admin/books"
            onClick={() => setProfileOpen(false)}
            // className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold text-[#A77B45] transition hover:bg-[#F0EEE7]"
            className="flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold text-[var(--accent)] transition hover:bg-[var(--surface-hover)]"
            
          >
            <LayoutDashboard size={17} />
            Admin Dashboard
          </Link>
        </div>
      )}
    </>
  )}
</div>
   
          {/* </div> */}
        </div>
      </div>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center bg-[#203B30]/30 px-5 pt-[15vh] backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSearchOpen(false);
            }
          }}
        >
          <div className="w-full max-w-xl rounded-2xl border border-[#E8E5DC] bg-[#FAF9F5] p-5 shadow-2xl">

            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#203B30]">
                  Discover Books
                </h2>

                <p className="mt-1 text-xs text-[#899084]">
                  Search books, authors and topics.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="rounded-lg p-2 text-[#899084] transition hover:bg-[#EAE7DF]"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleSearch} className="relative">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#899084]"
              />

              <input
                autoFocus
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search books, authors, topics..."
                className="h-14 w-full rounded-xl border border-[#E3E1D8] bg-white pl-12 pr-24 text-sm text-[#203B30] outline-none transition placeholder:text-[#A0A69D] focus:border-[#557363] focus:ring-2 focus:ring-[#557363]/10"
              />

              <button
                type="submit"
                disabled={!search.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg bg-[#203B30] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#315443] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Search
              </button>
            </form>

            <div className="mt-5">
              <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-[#899084]">
                Popular Searches
              </p>

              <div className="flex flex-wrap gap-2">
                {[
                  "Personal Finance",
                  "Self Improvement",
                  "Business",
                  "Psychology",
                  "Productivity",
                ].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      router.push(
                        `/discover?q=${encodeURIComponent(item)}`
                      );
                      setSearchOpen(false);
                    }}
                    className="rounded-full border border-[#E3E1D8] bg-white px-3 py-2 text-xs font-medium text-[#557363] transition hover:border-[#557363] hover:bg-[#EAF0E9]"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

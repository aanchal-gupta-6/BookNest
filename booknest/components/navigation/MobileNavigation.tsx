
// "use client";

// import { usePathname, useRouter } from "next/navigation";
// import {
//   House,
//   Search,
//   LibraryBig,
//   Headphones,
//   UserRound,
// } from "lucide-react";

// const navigationItems = [
//   {
//     id: "home",
//     label: "Home",
//     icon: House,
//     href: "/",
//   },
//   {
//     id: "search",
//     label: "Search",
//     icon: Search,
//     href: "/search",
//   },
//   {
//     id: "library",
//     label: "Library",
//     icon: LibraryBig,
//     href: "/library",
//   },
//   {
//     id: "audio",
//     label: "Audio",
//     icon: Headphones,
//     href: "/audio",
//   },
//   {
//     id: "profile",
//     label: "Profile",
//     icon: UserRound,
//     href: "/profile",
//   },
// ];

// export default function MobileNavigation() {
//   const pathname = usePathname();
//   const router = useRouter();

//   const isActive = (href: string) => {
//     if (href === "/") {
//       return pathname === "/";
//     }

//     return pathname === href || pathname.startsWith(`${href}/`);
//   };

//   const handleNavigation = (href: string) => {
//     if (pathname !== href) {
//       router.push(href);
//     }
//   };

//   return (
//     <nav
//       aria-label="Mobile navigation"
//       className="fixed inset-x-0 bottom-0 z-[9999] border-t border-[#E3E1D8] bg-[#FAF9F5]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(32,59,48,0.06)] backdrop-blur-xl md:hidden"
//     >
//       <div className="mx-auto grid max-w-xl grid-cols-5">
//         {navigationItems.map((item) => {
//           const Icon = item.icon;
//           const active = isActive(item.href);

//           return (
//             <button
//               key={item.id}
//               type="button"
//               aria-label={item.label}
//               aria-current={active ? "page" : undefined}
//               onClick={() => handleNavigation(item.href)}
//               className={`relative flex min-h-[64px] flex-col items-center justify-center gap-1 transition-all duration-200 active:scale-95 ${
//                 active
//                   ? "text-[#244B3A]"
//                   : "text-[#899084] hover:text-[#244B3A]"
//               }`}
//             >
//               {active && (
//                 <span className="absolute top-0 h-[3px] w-8 rounded-b-full bg-[#315443]" />
//               )}

//               <Icon
//                 size={22}
//                 strokeWidth={active ? 2.4 : 1.8}
//               />

//               <span
//                 className={`text-[10px] sm:text-xs ${
//                   active ? "font-bold" : "font-medium"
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







"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Ellipsis } from "lucide-react";
import { PanelLeft } from "lucide-react";
import {  Bell } from "lucide-react";
import MobileNotifications from "@/components/navigation/MobileNotifications";
import {
  House,
  Search,
   PenLine,
  LibraryBig,
  LogIn, 
  SquarePen,
  // Headphones,
  NotebookPen,
  Signature ,
  Menu,
  UserRound,
  Pencil,
  //  WritingHand,
  X,
  ChevronRight,
  BookOpen,
  Bookmark,
  BarChart3,
  Target,
  Clock3,
  Settings,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
} from "lucide-react";
// import { Headphones, PenLine as WritingHand } from "lucide-react";

const navigationItems = [
  { id: "home", label: "Home", icon: House, href: "/" },
  { id: "search", label: "Search", icon: Search, href: "/search" },
  { id: "library", label: "Library", icon: LibraryBig, href: "/library" },
  // { id: "audio", label: "Audio", icon: Headphones, href: "/audio" },
  { id: "Write", label: "Write", icon:PenLine , href: "/write" },
];

// const profileItems = [
//    {
//     label: "Dashboard",
//     description: "Dashboard",
//     icon: House,
//     href: "/",
//   },
//   {
//     label: "My Profile",
//     description: "Manage your personal information",
//     // icon: Menu,
//     icon: UserRound,
//     href: "/profile",
//   },
//   {
//    label: "Explore genre",
//    description: "Browse and explore books",
//    icon: Search,
//    href: "/search",
//     section: "DISCOVER BOOKS",
//  },
//   {
//     label: "My Library",
//     description: "Explore your book collection",
//     icon: LibraryBig,
//     href: "/library",
    
//   },
//   // {
//   //   label: "Dashboard",
//   //   description: "Dashboard",
//   //   icon: House,
//   //   href: "/",
//   // },
//   // {
//   //   label: "Reading Statistics",
//   //   description: "Track your reading activity",
//   //   icon: BarChart3,
//   //   href: "/profile/statistics",
//   // },
//   // {
//   //   label: "Reading Goals",
//   //   description: "Manage your reading targets",
//   //   icon: Target,
//   //   href: "/profile/goals",
//   // },
//   // {
//   //   label: "Reading History",
//   //   description: "Your reading history",
//   //   icon: Clock3,
//   //   href: "/library/history",
//   // },
//   {
//     label: "Settings",
//     description: "Manage account preferences",
//     icon: Settings,
//     href: "/profile/settings",
//   },
// ];
const profileItems = [
   {
    label: "My Profile",
    description: "Manage your personal information",
    icon: UserRound,
    href: "/profile",
    section: "MY ACCOUNT",
  },
  {
    label: "Dashboard",
    description: "Your reading dashboard",
    icon: House,
    href: "/",
    section: "DISCOVER BOOKS",
  },
    {
    label: "My Library",
    description: "Explore your book collection",
    icon: LibraryBig,
    href: "/library",
    section: "DISCOVER BOOKS",
  },
  // {
  //   label: "My Profile",
  //   description: "Manage your personal information",
  //   icon: UserRound,
  //   href: "/profile",
  //   section: "MY ACCOUNT",
  // },
  {
    label: "Explore genre",
    description: "Browse and explore books",
    icon: Search,
    href: "/search",
    section: "DISCOVER BOOKS",
  },
  {
    label: "Auther Center",
    description: "Manage and publish your books",
    icon:   PenLine,
    href: "/write",
    section: "SELF PUBLISHING",
  },
  {
    label: "Admin Dashboard",
    description: "Manage and publish books",
    icon:   LayoutDashboard,
    href: "/admin/books",
    section: "ADMIN",
  },
  {
    label: "Settings",
    description: "Manage account preferences",
    icon: Settings,
    href: "/profile/settings",
    section: "SETTINGS",
  },
];

type Account = {
  name?: string;
  email?: string;
  id?: string;
   phone?: string;
  role?: string;
  avatar?: string;
  profileImage?: string;
};

// type Account = {
//   name?: string;
//   email?: string;
//   phone?: string;
//   role?: string;
//   avatar?: string;
//   profileImage?: string;
// };
export default function MobileNavigation() {
  const pathname = usePathname();
  const router = useRouter();

  const [profileOpen, setProfileOpen] = useState(false);
  const [account, setAccount] = useState<Account | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logout, setlogout] = useState(true);

  // Fetch logged-in account
  useEffect(() => {
    let active = true;

    async function fetchAccount() {
      try {
        setLoading(true);

        const response = await fetch("/api/auth/me", {
          credentials: "same-origin",
          cache: "no-store",
        });

        if (!response.ok) {
          if (active) {
            setAccount(null);
            setIsAdmin(false);
          }
          return;
        }

        const data = await response.json();

        if (!active) return;

        setAccount(data.user || data.admin || null);
        setIsAdmin(Boolean(data.admin && !data.user));
      } catch (error) {
        console.error("Account loading error:", error);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchAccount();

    return () => {
      active = false;
    };
  }, []);

  // Prevent background scrolling while drawer is open
  useEffect(() => {
    if (!profileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [profileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const handleNavigation = (href: string) => {
    setProfileOpen(false);

    if (pathname !== href) {
      router.push(href);
    }
  };

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
      });

      if (!response.ok) {
        throw new Error("Unable to logout");
      }

      setProfileOpen(false);
      router.replace("/");
      router.refresh();
    } catch (error) {
      console.error("Logout error:", error);
      setLoggingOut(false);
    }
  };

  const initials = (name?: string) => {
    return (
      name
        ?.trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase() || "R"
    );
  };


 const [unreadCount, setUnreadCount] = useState(0);

  // useEffect(() => {
  //   let mounted = true;

  //   const fetchNotifications = async () => {
  //     try {
  //       const response = await fetch("/api/notifications", {
  //         cache: "no-store",
  //       });

  //       if (!response.ok) return;

  //       const data = await response.json();

  //       if (mounted && data.success) {
  //         setUnreadCount(data.unreadCount || 0);
  //       }
  //     } catch (error) {
  //       console.error("Notification fetch error:", error);
  //     }
  //   };

  //   fetchNotifications();

  //   return () => {
  //     mounted = false;
  //   };
  // }, []);
  
const hideNavigation = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/admin/login",
];

if (
  hideNavigation.includes(pathname) ||
  pathname.startsWith("/read/")
) {
  return null;
}


  return (
    <>



 <header className="sticky top-0 z-40 flex items-center justify-between border-b theme-border bg-[var(--background)]/95 px-4 py-3 backdrop-blur-xl md:hidden">

      <Link href="/" className="flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#285845] text-[#D7B98C]">
          <BookOpen size={20} />
        </div>

        <span className="text-lg font-bold tracking-tight text-[#245a44]">
          BookNest
        </span>
      </Link>

      {/* <Link
        href="/notifications"
        aria-label={`Notifications, ${unreadCount} unread`}
        className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E5DC] bg-white text-[#203B30] transition hover:bg-[#EAF0E9]"
      >
        <Bell size={20} />

        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A77B45] px-1 text-[10px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </Link>  */}
       <MobileNotifications />
    </header>

      {/* <nav
  aria-label="Mobile navigation"
  className="fixed inset-x-0 bottom-0 z-[9999] border-t theme-border bg-[var(--background)]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(32,59,48,0.06)] backdrop-blur-xl md:hidden"
>
        <div className="mx-auto grid max-w-xl grid-cols-5">

          {navigationItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                onClick={() => handleNavigation(item.href)}
                className={`relative flex min-h-[64px] flex-col items-center justify-center gap-1 transition-all duration-200 active:scale-95 ${
                  active
                    ? "text-[#244B3A]"
                    : "text-[#899084] hover:text-[#244B3A]"
                }`}
              >
                {active && (
                  <span className="absolute top-0 h-[3px] w-8 rounded-b-full bg-[#315443]" />
                )}

                <Icon size={22} strokeWidth={active ? 2.4 : 1.8} />

                <span className={`text-[10px] sm:text-xs ${
                  active ? "font-bold" : "font-medium"
                }`}>
                  {item.label}
                </span>
              </button>
            );
          })}

      
          <button
            type="button"
            aria-label="Open profile menu"
            aria-expanded={profileOpen}
            onClick={() => setProfileOpen(true)}
            className={`relative flex min-h-[64px] flex-col items-center justify-center gap-1 transition-all active:scale-95 ${
              profileOpen || pathname.startsWith("/profile")
                ? "text-[#244B3A]"
                : "text-[#899084] hover:text-[#244B3A]"
            }`}
          >
            {(profileOpen || pathname.startsWith("/profile")) && (
              <span className="absolute top-0 h-[3px] w-8 rounded-b-full bg-[#315443]" />
            )}
            <PanelLeft size={23} strokeWidth={1.9} />

            <span className={`text-[10px] sm:text-xs ${
              profileOpen ? "font-bold" : "font-medium"
            }`}>
              Menu
            </span>
          </button>
        </div>
      </nav> */}

      <nav
  aria-label="Mobile navigation"
  className="fixed inset-x-0 bottom-0 z-[9999] border-t theme-border bg-[var(--background)]/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_rgba(32,59,48,0.06)] backdrop-blur-xl md:hidden"
>
  <div className="mx-auto grid max-w-xl grid-cols-5">
    {navigationItems.map((item) => {
      const Icon = item.icon;
      const active = isActive(item.href);

      return (
        <button
          key={item.id}
          type="button"
          aria-label={item.label}
          aria-current={active ? "page" : undefined}
          onClick={() => handleNavigation(item.href)}
          className={`relative flex min-h-[64px] flex-col items-center justify-center gap-1 transition-all duration-200 active:scale-95 ${
            active
              ? "text-[var(--primary)]"
              : "text-[var(--muted)] hover:text-[var(--heading)]"
          }`}
        >
          {active && (
            <span className="absolute top-0 h-[3px] w-8 rounded-b-full bg-[var(--primary)]" />
          )}

          <Icon size={22} strokeWidth={active ? 2.4 : 1.8} />

          <span className={`text-[10px] sm:text-xs ${
            active ? "font-bold" : "font-medium"
          }`}>
            {item.label}
          </span>
        </button>
      );
    })}

    {/* Profile Button */}
    <button
      type="button"
      aria-label="Open profile menu"
      aria-expanded={profileOpen}
      onClick={() => setProfileOpen(true)}
      className={`relative flex min-h-[64px] flex-col items-center justify-center gap-1 transition-all active:scale-95 ${
        profileOpen || pathname.startsWith("/profile")
          ? "text-[var(--primary)]"
          : "text-[var(--muted)] hover:text-[var(--heading)]"
      }`}
    >
      {(profileOpen || pathname.startsWith("/profile")) && (
        <span className="absolute top-0 h-[3px] w-8 rounded-b-full bg-[var(--primary)]" />
      )}

      <PanelLeft size={23} strokeWidth={1.9} />

      <span className={`text-[10px] sm:text-xs ${
        profileOpen ? "font-bold" : "font-medium"
      }`}>
        Menu
      </span>
    </button>
  </div>
</nav>


      {/* {profileOpen && (
        <div className="fixed inset-0 z-[10000] md:hidden">
          <button
            type="button"
            aria-label="Close profile menu"
            onClick={() => setProfileOpen(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
          />
          <aside
            className="absolute inset-y-0 left-0 flex w-[min(340px,88vw)] flex-col bg-[#FAF9F5] shadow-2xl animate-in slide-in-from-left duration-300"
          >
            <div className="flex items-center justify-between border-b border-[#EAE7DF] px-5 py-5">

              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#203B30] text-white">
                  <BookOpen size={20} />
                </div>

                <span className="text-xl font-bold tracking-tight text-[#203B30]">
                  BookNest<span className="text-[#A77B45]">.</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() => setProfileOpen(false)}
                aria-label="Close drawer"
                className="rounded-full p-2 text-[#718078] transition hover:bg-[#EAE7DF]"
              >
                <X size={20} />
              </button>

            </div>
<div className="border-b border-[#EAE7DF] px-5 py-6">

  <Link
    href="/profile"
    onClick={() => setProfileOpen(false)}
    className="block w-full rounded-xl border border-[#E5E5E5] p-3 transition-colors hover:border-[#315443] hover:bg-[#F3F6F1]"
  >
    <div className="flex items-center gap-3">

      <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#203B30] text-lg font-bold text-white">

        {account?.avatar ? (
          <img
            src={account.avatar}
            alt={account.name || "Profile"}
            className="h-full w-full rounded-full object-cover"
          />
        ) : account ? (
          initials(account.name)
        ) : (
          <Menu size={23} />
        )}

      </div>

      <div className="min-w-0 flex-1">

        <h3 className="truncate text-base font-bold text-[#203B30]">
          {loading
            ? "Loading account..."
            : account?.name || "Welcome to BookNest"}
        </h3>

        <p className="mt-1 truncate text-xs text-[#899084]">
          {account?.email || "Sign in to your account"}
        </p>

        {account && (
          <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#EAF0E9] px-2.5 py-1 text-[10px] font-semibold text-[#315443]">
            <ShieldCheck size={12} />
            {isAdmin ? "Administrator" : "Reader"}
          </div>
        )}

      </div>

    </div>
  </Link>

  {!account && !loading && (
    <button
      type="button"
      onClick={() => handleNavigation("/login")}
      className="mt-4 w-full rounded-xl bg-[#203B30] py-3 text-sm font-semibold text-white"
    >
      Login to BookNest
    </button>
  )}
</div> */}

{profileOpen && (
  <div className="fixed inset-0 z-[10000] md:hidden">

    {/* Background Overlay */}
    <button
      type="button"
      aria-label="Close profile menu"
      onClick={() => setProfileOpen(false)}
      className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
    />

    {/* Sliding Drawer */}
    <aside className="absolute inset-y-0 left-0 flex w-[min(340px,88vw)] flex-col theme-bg theme-text shadow-2xl animate-in slide-in-from-left duration-300">

      {/* Drawer Header */}
      <div className="flex items-center justify-between border-b theme-border px-5 py-5">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#203B30] text-white">
            <BookOpen size={20} />
          </div>

          <span className="text-xl font-bold tracking-tight theme-heading">
            BookNest<span className="text-[var(--accent)]">.</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setProfileOpen(false)}
          aria-label="Close drawer"
          className="rounded-full p-2 text-[var(--muted)] transition hover:bg-[var(--surface-hover)]"
        >
          <X size={20} />
        </button>
      </div>

      {/* Account Information */}
      <div className="border-b theme-border px-5 py-6">
        <Link
          href="/profile"
          onClick={() => setProfileOpen(false)}
          className="block w-full rounded-xl border theme-border p-3 transition-colors hover:border-[#315443] hover:bg-[var(--surface-hover)]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#203B30] text-lg font-bold text-white">
              {account?.avatar ? (
                <img
                  src={account.avatar}
                  alt={account.name || "Profile"}
                  className="h-full w-full rounded-full object-cover"
                />
              ) : account ? (
                initials(account.name)
              ) : (
                <Menu size={23} />
              )}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="truncate text-base font-bold theme-heading">
                {/* {loading
                  ? "Loading account..."
                  : account?.name || "Welcome to BookNest"} */}
                  {account?.name || "Welcome to BookNest"}
              </h3>

              <p className="mt-1 truncate text-xs text-[var(--muted)]">
                {account?.email || "Sign in to your account"}
              </p>

              {account && (
                <div className="mt-2 inline-flex items-center gap-1 rounded-full bg-[var(--surface-secondary)] px-2.5 py-1 text-[10px] font-semibold text-[var(--primary)]">
                  <ShieldCheck size={12} />
                  {isAdmin ? "Administrator" : "Reader"}
                </div>
              )}
            </div>
          </div>
        </Link>

        {/* {!account && !loading && (
          <button
            type="button"
            onClick={() => handleNavigation("/admin/login")}
            className="mt-4 w-full rounded-xl bg-[#203B30] py-3 text-sm font-semibold text-white transition hover:bg-[#315443]"
          >
            Login to BookNest
          </button>
        )} */}

        {!account && !loading && (
  <div className="mt-4 space-y-2">
    <button
      type="button"
      onClick={() => handleNavigation("/admin/login")}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#315443] py-3.5 text-sm font-semibold text-white transition hover:bg-[#244B3A]"
    >
      <LogIn size={18} />
      Login to BookNest
    </button>

    <p className="text-center text-xs text-[var(--muted)]">
      New to BookNest? Create your account.
    </p>
  </div>
)}
      </div>


              {/* Drawer Menu */}
{/* <div className="flex-1 overflow-y-auto px-3 py-5">

  {["MY ACCOUNT", "DISCOVER BOOKS","SELF PUBLISHING", "SETTINGS"].map((section) => {
    const items = profileItems.filter(
      (item) => item.section === section
    );

    return (
      <div key={section} className="mb-7">

        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#A0A69D]">
          {section}
        </p>

        <div className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavigation(item.href)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                  active
                    ? "bg-[#EAF0E9] text-[#203B30]"
                    : "text-[#557363] hover:bg-[#F0EEE7]"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    active
                      ? "bg-white text-[#315443]"
                      : "bg-[#F0EEE7] text-[#557363]"
                  }`}
                >
                  <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">
                    {item.label}
                  </p>

                  <p className="mt-0.5 text-[10px] text-[#899084]">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  })}
              {isAdmin && (
                <div className="mt-6">
                  <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#A0A69D]">
                    ADMINISTRATION
                  </p>

                  <button
                    type="button"
                    onClick={() => handleNavigation("/admin/books")}
                    className="flex w-full items-center gap-3 rounded-xl bg-[#203B30] px-3 py-3 text-left text-white transition hover:bg-[#315443]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
                      <LayoutDashboard size={20} />
                    </div>

                    <div className="flex-1">
                      <p className="text-sm font-semibold">
                        Admin Dashboard
                      </p>
                      <p className="mt-0.5 text-[10px] text-white/70">
                        Manage your BookNest platform
                      </p>
                    </div>

                    <ChevronRight size={17} />
                  </button>
                </div>
              )}

            </div> */}

            <div className="flex-1 overflow-y-auto px-3 py-5">
  {["MY ACCOUNT", "DISCOVER BOOKS", "SELF PUBLISHING","ADMIN", "SETTINGS"].map((section) => {
    const items = profileItems.filter(
      (item) => item.section === section
    );

    return (
      <div key={section} className="mb-7">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
          {section}
        </p>

        <div className="space-y-1">
          {items.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNavigation(item.href)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                  active
                    ? "bg-[var(--surface-secondary)] text-[var(--heading)]"
                    : "text-[var(--foreground)] hover:bg-[var(--surface-hover)]"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    active
                      ? "bg-[var(--surface)] text-[var(--primary)]"
                      : "bg-[var(--surface-secondary)] text-[var(--muted)]"
                  }`}
                >
                  <Icon size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">
                    {item.label}
                  </p>

                  <p className="mt-0.5 text-[10px] text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  })}

  {/* Admin Dashboard */}
  {isAdmin && (
    <div className="mt-6">
      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
        ADMINISTRATION
      </p>

      <button
        type="button"
        onClick={() => handleNavigation("/admin/books")}
        className="flex w-full items-center gap-3 rounded-xl bg-[#203B30] px-3 py-3 text-left text-white transition hover:bg-[#315443]"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10">
          <LayoutDashboard size={20} />
        </div>

        <div className="flex-1">
          <p className="text-sm font-semibold">
            Admin Dashboard
          </p>
          <p className="mt-0.5 text-[10px] text-white/70">
            Manage your BookNest platform
          </p>
        </div>

        <ChevronRight size={17} />
      </button>
    </div>
  )}
</div>

            {/* Drawer Footer */}
            {/* <div className="border-t border-[#EAE7DF] p-4">

              {account && (
                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50"
                >
                  <LogOut size={19} />
                  {loggingOut ? "Logging out..." : "Logout"}
                </button>
              )}

              <p className="mt-3 text-center text-[10px] text-[#A0A69D]">
                BookNest · Your personal reading space
              </p>

            </div>

          </aside>
        </div>
      )} */}

      <div className="border-t theme-border p-4">
  {account && (
    <button
      type="button"
      onClick={handleLogout}
      disabled={loggingOut}
        className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/20 theme-surface py-4 text-sm font-bold text-red-600"

      // className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-500/10 disabled:opacity-50"
    >
      <LogOut size={19} />
      {loggingOut ? "Logging out..." : "Logout"}
    </button>
  )}


  {/* Login / Logout */}
{/* {!account ? (
<Link
  href="/login"
  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#315443] py-4 text-sm font-bold text-white"
>
  <LogIn size={18} />
  Login to BookNest
</Link>
) : (
<button
  type="button" 
  // onClick={logout}
  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/20 theme-surface py-4 text-sm font-bold text-red-600"
>
  <LogOut size={18} />
  Sign Out
</button>
)} */}

  <p className="mt-3 text-center text-[10px] text-[var(--muted)]">
    BookNest · Your personal reading space
  </p>
</div>

</aside>
</div>
)}
    </>
  );
}




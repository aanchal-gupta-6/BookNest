
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  UserRound,
  BookOpen,
  Bookmark,
  BookMarked,
  BarChart3,
  Target,
  Clock3,
  Settings,
  PenLine,
  Edit3,
  ChevronRight,
  Loader2,
  Mail,
  CalendarDays,
  LibraryBig,
  Headphones,
  House,
  Search,
  LayoutDashboard,
} from "lucide-react";

// type Account = {
//   name?: string;
//   email?: string;
//   phone?: string;
//   bio?: string;
//   avatar?: string;
//   profileImage?: string;
//   interests?: string[];
//   createdAt?: string;
// };
type Account = {
  name?: string;
  email?: string;
  phone?: string;
  bio?: string;
  avatar?: string;
  profileImage?: string;
  avatarStorageKey?: string;
  avatarMimeType?: string;
  interests?: string[];
  createdAt?: string;
};

const quickLinks = [
  {
    title: "Dashboard",
    description: "Dashboard",
    icon: House,
    href: "/",
  },
  {
    title: "My Library",
    description: "Your personal book collection",
    icon: LibraryBig,
    href: "/library",
  },
  {
    title: "Search",
    description: "Browse and explore books",
    icon: Search,
    href: "/search",
  },
  {
    title: "Write",
    description: "Write and publish your books",
    icon: PenLine,
    href: "/profile/statistics",
  },
  // {
  //   title: "Admin Dashboard",
  //   description: "Manage and publish books",
  //   icon: LayoutDashboard,
  //   href: "/admin/books",
  // },
  // {
  //   title: "Reading Goals",
  //   description: "Your reading targets",
  //   icon: Target,
  //   href: "/profile/goals",
  // },
  // {
  //   title: "Reading History",
  //   description: "Previously opened books",
  //   icon: Clock3,
  //   href: "/library/history",
  // },
  // {
  //   title: "Audio Books",
  //   description: "Explore your audio experience",
  //   icon: Headphones,
  //   href: "/audio",
  // },

   
];

export default function ProfilePage() {
  const [account, setAccount] = useState<Account | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadAccount() {
      try {
        const response = await fetch("/api/auth/me", {
          credentials: "same-origin",
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load your profile.");
        }

        const user = data.user || data.admin || null;

        if (active) {
          setAccount(user);
          setIsAdmin(Boolean(data.admin && !data.user));
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load your profile."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadAccount();

    return () => {
      active = false;
    };
  }, []);

  const initials =
    account?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0])
      .join("")
      .toUpperCase() || "R";

  if (loading) {
    return (
      // <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5]">
      //   <div className="flex items-center gap-3 text-sm font-medium text-[#315443]">
      //     <Loader2 size={20} className="animate-spin" />
      //     Loading your profile...
      //   </div>
      // </main>
//       <main className="theme-bg flex min-h-screen items-center justify-center">
//   <div className="flex items-center gap-3 text-sm font-medium text-[var(--primary)]">
//     <Loader2 size={20} className="animate-spin" />
//     Loading your profile...
//   </div>
// </main>

<main className="theme-bg theme-text min-h-screen">
  <div className="mx-auto max-w-5xl animate-pulse space-y-6 p-4 sm:p-6">
    {/* Profile Header */}
    <div className="flex items-center gap-4">
      <div className="h-20 w-20 rounded-full bg-[var(--surface-secondary)]" />
      <div className="flex-1 space-y-3">
        <div className="h-5 w-40 rounded bg-[var(--surface-secondary)]" />
        <div className="h-3 w-56 max-w-full rounded bg-[var(--surface-secondary)]" />
      </div>
    </div>

    {/* Profile Details */}
    <div className="rounded-2xl border theme-border p-5">
      <div className="mb-6 h-5 w-36 rounded bg-[var(--surface-secondary)]" />
      <div className="grid gap-5 sm:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="space-y-2">
            <div className="h-3 w-24 rounded bg-[var(--surface-secondary)]" />
            <div className="h-10 rounded-lg bg-[var(--surface-secondary)]" />
          </div>
        ))}
      </div>
    </div>

    {/* Additional Section */}
    <div className="h-32 rounded-2xl bg-[var(--surface-secondary)]" />
  </div>
</main>
    );
  }

  if (!account) {
    return (
      // <main className="flex min-h-screen items-center justify-center bg-[#FAF9F5] px-5">
      //   <div className="w-full max-w-sm rounded-3xl border border-[#E8E7DF] bg-white p-7 text-center">


  //     <main className="min-h-screen theme-bg theme-text pb-24">
  // <div className="mx-auto max-w-7xl px-5 py-10 md:px-8"></div>

//  <main className="theme-bg flex min-h-screen  items-center justify-center px-5">

<main className="theme-bg fixed inset-0 flex items-center justify-center overflow-y-auto  min-h-screen w-full theme-text pb-28 px-5">
  <div className="theme-card theme-text w-full max-w-sm rounded-3xl border theme-border p-7 text-center">
    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--surface-secondary)] text-[var(--primary)]">

            <UserRound size={30} />
          </div>

          {/* <h1 className="mt-5 text-xl font-bold text-[#203B30]">
            Welcome to BookNest
          </h1> */}

   <h1 className="mt-5 text-xl font-bold text-[var(--heading)]">
      Welcome to BookNest
    </h1>
          {/* <p className="mt-2 text-sm text-[#899084]"> */}
          <p className="mt-2 text-sm text-[var(--muted)]">
            Sign in to access your profile and reading activity.
          </p>

          {error && (
            // <p className="mt-3 text-xs text-red-500">
              <p className="mt-3 text-xs text-red-500">
              {error}</p>
          )}

          <Link
            href="/login"
            // className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#315443] py-3.5 text-sm font-bold text-white"
         className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#315443] py-3.5 text-sm font-bold text-white"

         >
            Login to BookNest
            <ArrowRight size={17} />
          </Link>
        </div>
      </main>
    );
  }

  // const avatar = account.avatar || account.profileImage;

  const avatar = account.avatarStorageKey
  ? `/api/profile/avatar`
  : account.avatar || account.profileImage || "";

  return (
    // <main className="min-h-screen bg-[#FAF9F5] pb-28 text-[#263B30]">
    <main className="min-h-screen theme-bg theme-text pb-28">
      <div className="mx-auto w-full max-w-6xl px-7">
      {/* <div className="mx-auto max-w-4xl max-w-none px-4 sm:px-6"> */}

        {/* Header */}
        {/* <header className="sticky top-0 z-20 -mx-4 flex items-center justify-between border-b border-[#EAE9E1] bg-[#FAF9F5]/95 px-4 py-4 backdrop-blur-xl sm:-mx-6 sm:px-6">
          <div className="flex items-center gap-3"> */}
          <header className="sticky top-0 z-20 -mx-4 flex items-center justify-between border-b theme-border bg-[var(--background)]/95 px-4 py-4 backdrop-blur-xl sm:-mx-6 sm:px-6">
  <div className="flex items-center gap-3">
            <Link
              href="/"
               className="flex h-10 w-10 items-center justify-center rounded-xl border theme-border theme-surface text-[var(--primary)]"

               aria-label="Back to home"
            >
              <ArrowLeft size={19} />
            </Link>

            <div>
              {/* <h1 className="text-lg font-bold">My Profile</h1> */}
                <h1 className="text-lg font-bold text-[var(--heading)]"></h1>
              {/* <p className="text-xs text-[#92968C]"> */}
              <p className="text-xs text-[var(--muted)]">
                Your BookNest account
              </p>
            </div>
          </div>

          <Link
            href="/profile/settings"
            // className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E7DF] bg-white text-[#315443]"
             className="flex h-10 w-10 items-center justify-center rounded-xl border theme-border theme-surface text-[var(--primary)]"
            aria-label="Settings"
          >
            <Settings size={19} />
          </Link>
        </header>

        <div className="pt-7">

          {/* Profile Hero */}
          {/* <section className="relative overflow-hidden rounded-3xl bg-[#203B30] p-6 text-white sm:p-8">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
            <div className="absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-white/[0.04]" />

            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">

              <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white/20 bg-[#456B55] text-3xl font-bold"> */}
              <section className="relative overflow-hidden rounded-3xl bg-[#203B30] p-6 text-white sm:p-8">
  <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border-[35px] border-white/[0.04]" />
  <div className="absolute -bottom-24 right-24 h-48 w-48 rounded-full bg-white/[0.04]" />

  <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
    <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white/20 bg-[#456B55] text-3xl font-bold">


                {avatar ? (
                  // <img
                  //   src={avatar}
                  //   alt="Profile"
                  //   className="h-full w-full object-cover"
                  // />
                 <img
  src={avatar || "/default-avatar.png"}
  alt="Profile"
  className="h-24 w-24 rounded-full object-cover"
  //  className="h-full w-full object-cover"
  onError={(e) => {
    console.error("Avatar image failed:", e.currentTarget.src);
  }}
/>
                ) : (
                  initials
                )}
              </div>

              {/* <div className="min-w-0 flex-1">
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/80"> */}

                  <div className="min-w-0 flex-1">
      <div className="mb-2 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/80">
                    {isAdmin ? "Administrator" : "Reader"}
                  </span>
                </div>

                {/* <h2 className="truncate text-2xl font-bold sm:text-3xl"> */}
                 <h2 className="truncate text-2xl font-bold sm:text-3xl">
                  {account.name || "BookNest Reader"}
                </h2>

                {/* <p className="mt-2 flex items-center gap-2 truncate text-sm text-white/65"> */}
                  <p className="mt-2 flex items-center gap-2 truncate text-sm text-white/65">
                  <Mail size={15} />
                  {account.email}
                </p>

                {account.phone && (
                  <p className="mt-1 text-xs text-white/60">
                    {account.phone}
                  </p>
                )}
              </div>

              <Link
                href="/profile/edit"
                // className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#203B30] transition hover:bg-[#F0EEE7]"
                // className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#203B30] transition hover:bg-[#F0EEE7]"
 className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#203B30] transition hover:bg-[#F0EEE7]"
              >
                <Edit3 size={16} />
                Edit Profile
              </Link>
            </div>
          </section>

          {/* About */}
          {/* <section className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#244B3A]"> */}
              <section className="mt-7">
  <div className="mb-3 flex items-center justify-between">
    <h2 className="text-sm font-bold text-[var(--primary)]">
                ABOUT ME
              </h2>

              <Link
                href="/profile/edit"
                // className="text-xs font-semibold text-[#557363]"
                 className="text-xs font-semibold text-[var(--accent)]"
              >
                Edit
              </Link>
            </div>

            {/* <div className="rounded-2xl border border-[#E8E7DF] bg-white p-5">
              <p className="text-sm leading-7 text-[#788177]"> */}
              <div className="theme-card rounded-2xl border theme-border p-5">
    <p className="text-sm leading-7 text-[var(--muted)]">
                {account.bio || "Add a short introduction about yourself and your reading interests."}
              </p>

              {account.interests && account.interests.length > 0 && (
                // <div className="mt-5 border-t border-[#F0EFE9] pt-4">
                //   <p className="mb-3 text-xs font-bold text-[#657267]">
                <div className="mt-5 border-t border-[var(--border)] pt-4">
        <p className="mb-3 text-xs font-bold text-[var(--muted)]">
                    MY READING INTERESTS
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {account.interests.map((interest) => (
                      <span
                        key={interest}
                        // className="rounded-full bg-[#EAF0E9] px-3 py-1.5 text-xs font-semibold text-[#315443]"
                     className="rounded-full bg-[var(--surface-secondary)] px-3 py-1.5 text-xs font-semibold text-[var(--primary)]"

                     >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Reading Activity */}
          {/* <section className="mt-8">
            <div className="mb-4">
              <h2 className="text-sm font-bold text-[#244B3A]">
                MY READING ACTIVITY
              </h2>
              <p className="mt-1 text-xs text-[#899084]">
                Your personal reading space
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                 {
                  label: "Dashboard",
                  icon: House,
                  href: "/",
                },
                {
                  label: "My Library",
                  icon: LibraryBig,
                  href: "/library",
                },
                // {
                //   label: "Saved Books",
                //   icon: Bookmark,
                //   href: "/saved",
                // },
                {
                  label: "Search",
                  icon: Search,
                  href: "/search",
                },
                {
                  label: "Write",
                  icon: PenLine,
                  // icon: ,
                  href: "/profile/goals",
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="group rounded-2xl border border-[#E8E7DF] bg-white p-4 transition hover:border-[#B8C8BA] hover:bg-[#F5F7F2]"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF0E9] text-[#315443]">
                      <Icon size={21} />
                    </div>

                    <p className="text-sm font-bold text-[#35483D]">
                      {item.label}
                    </p>

                    <div className="mt-3 flex justify-end text-[#A0A69D] transition group-hover:translate-x-1">
                      <ArrowRight size={16} />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section> */}

          {/* Account Shortcuts */}
          <section className="mt-8">
            <div className="mb-3">
              {/* <h2 className="text-sm font-bold text-[#244B3A]"> */}
                <h2 className="text-sm font-bold text-[var(--primary)]">
                QUICK ACCESS
              </h2>
              {/* <p className="mt-1 text-xs text-[#899084]"> */}
              <p className="mt-1 text-xs text-[var(--muted)]">
                Everything you need in one place
              </p>
            </div>

            {/* <div className="overflow-hidden rounded-2xl border border-[#E8E7DF] bg-white"> */}
              <div className="theme-card overflow-hidden rounded-2xl border theme-border">
              {quickLinks.map((item, index) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    // className={`flex items-center gap-3 px-4 py-4 transition hover:bg-[#F7F7F2]
                       className={`flex items-center gap-3 px-4 py-4 transition hover:bg-[var(--surface-hover)]
                     ${
                      index !== quickLinks.length - 1
                        ? "border-b border-[#F0EFE9]"
                        : ""
                    }`}
                  >
                    {/* <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0F3ED] text-[#315443]"> */}
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--primary)]">
                      <Icon size={19} />
                    </div>

                    <div className="min-w-0 flex-1">
                      {/* <p className="text-sm font-semibold text-[#35483D]"> */}
                               <p className="text-sm font-semibold text-[var(--heading)]">
                        {item.title}
                      </p>
                      {/* <p className="mt-0.5 text-xs text-[#92968C]"> */}
                          <p className="mt-0.5 text-xs text-[var(--muted)]">
                        {item.description}
                      </p>
                    </div>

                    <ChevronRight
                      size={18}
                      className="text-[#A0A69D]"
                    />
                  </Link>
                );
              })}
            </div>
          </section>

          {/* Author Center */}
          {/* <section className="mt-7 overflow-hidden rounded-2xl border border-[#E8E7DF] bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F6EBDD] text-[#A77B45]"> */}
               
               <section className="theme-card mt-7 overflow-hidden rounded-2xl border theme-border p-5">
  <div className="flex items-center gap-3">
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--accent)]">
                <PenLine size={23} />
              </div>

              <div className="min-w-0 flex-1">
                {/* <h3 className="text-sm font-bold text-[#35483D]"> */}
                   <h3 className="text-sm font-bold text-[var(--heading)]">
                  Author Center
                </h3>
                {/* <p className="mt-1 text-xs text-[#92968C]"> */}
                 <p className="mt-1 text-xs text-[var(--muted)]">
                  Create, manage and publish your books
                </p>
              </div>

              <Link
                href="/author"
                aria-label="Open Author Center"
                // className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F6EBDD] text-[#A77B45]"
             className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--primary)]"
             >
                <ArrowRight size={18} />
              </Link>
            </div>
          </section>
          
          {/* <section className="mt-7 overflow-hidden rounded-2xl border border-[#E8E7DF] bg-white p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F6EBDD] text-[#A77B45]"> */}
                
                            <section className="theme-card mt-7 overflow-hidden rounded-2xl border theme-border p-5">
  <div className="flex items-center gap-3">
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--accent)]">
                
                {/* <PenLine size={23} /> */}
                <LayoutDashboard size={17} />
              </div>

              <div className="min-w-0 flex-1">
                {/* <h3 className="text-sm font-bold text-[#35483D]"> */}
                 <h3 className="text-sm font-bold text-[var(--heading)]">
                  Admin Dashboard
                </h3>
                {/* <p className="mt-1 text-xs text-[#92968C]"> */}
                 <p className="mt-1 text-xs text-[var(--muted)]">
                  manage and publish books
                </p>
              </div>

              <Link
                href="/admin/books"
                aria-label="Open Author Center"
                 className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface-secondary)] text-[var(--primary)]"
             >
               <ArrowRight size={18} />
              </Link>
            </div>
          </section>

          {/* Account Information */}
          <section className="mt-8 mb-8">
            {/* <h2 className="mb-3 text-sm font-bold text-[#244B3A]"> */}
             <h2 className="mb-3 text-sm font-bold text-[var(--primary)]">
              ACCOUNT INFORMATION
            </h2>

            {/* <div className="rounded-2xl border border-[#E8E7DF] bg-white p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F3ED] text-[#315443]"> */}
                  
                   <div className="theme-card rounded-2xl border theme-border p-5">
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--primary)]">
                  
                  <CalendarDays size={19} />
                </div>

                <div>
                  {/* <p className="text-xs text-[#92968C]"> */}
                    <p className="text-xs text-[var(--muted)]">
                    Member since
                  </p>
                  {/* <p className="mt-1 text-sm font-semibold text-[#35483D]"> */}
                   <p className="mt-1 text-sm font-semibold text-[var(--heading)]">
                    {account.createdAt
                      ? new Date(account.createdAt).toLocaleDateString(
                          "en-IN",
                          { month: "long", year: "numeric" }
                        )
                      : "BookNest Member"}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Settings shortcut */}
          <Link
            href="/profile/settings"
            // className="mb-6 flex items-center justify-between rounded-2xl border border-[#E8E7DF] bg-white p-4 transition hover:bg-[#F7F7F2]"
         className="mb-6 flex items-center justify-between rounded-2xl border theme-border theme-card p-4 transition hover:bg-[var(--surface-hover)]"

         >
            <div className="flex items-center gap-3">
              {/* <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0F3ED] text-[#315443]"> */}
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--primary)]">
                <Settings size={19} />
              </div>
              <div>
                <p className="text-sm font-semibold theme-heading">Settings</p>
      <p className="mt-1 text-xs theme-muted">
                  Manage your BookNest preferences
                </p>
              </div>
            </div>

            <ChevronRight size={18} className="text-[#A0A69D]" />
          </Link>

          {isAdmin && (
            <Link
              href="/admin/books"
              // className="mb-6 flex items-center justify-between rounded-2xl bg-[#203B30] p-4 text-white"
            className="mb-6 flex items-center justify-between rounded-2xl bg-[#203B30] p-4 text-white transition hover:bg-[#294A3B]"

           >
              <div>
                {/* <p className="text-sm font-bold">Admin Dashboard</p>
                <p className="mt-1 text-xs text-white/65"> */}
                <p className="text-sm font-bold">Admin Dashboard</p>
      <p className="mt-1 text-xs text-white/65">
                  Manage the BookNest platform
                </p>
              </div>
              <ArrowRight size={19} />
            </Link>
          )}

        </div>
      </div>
    </main>
  );
}

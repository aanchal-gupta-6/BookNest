
"use client";

import { useState } from "react";
import Link from "next/link";
import { useTheme } from "@/app/context/ThemeContext";
import {
  ArrowLeft,
  ChevronRight,
  UserRound,
  BookOpen,
  Bell,
  ShieldCheck,
  Moon,
  Sun,
  Type,
  AlignJustify,
  Download,
  LockKeyhole,
  HelpCircle,
  Info,
  LogOut,
  Smartphone,
  Mail,
  Bookmark,
  History,
  Highlighter,
  HardDrive,
  Languages,
  Eye,
  Target,
  Palette,
  Trash2,
  Settings2,
} from "lucide-react";

export default function SettingsPage() {
  // const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [readingReminders, setReadingReminders] = useState(true);
  const [newBooks, setNewBooks] = useState(true);
  const [recommendations, setRecommendations] = useState(true);
  const [fontSize, setFontSize] = useState("Medium");
  const [lineSpacing, setLineSpacing] = useState("Comfortable");
  const [fontFamily, setFontFamily] = useState("Serif");
  const [pageLayout, setPageLayout] = useState("Single Page");
  const [autoSave, setAutoSave] = useState(true);
const { isDark, toggleTheme, theme } = useTheme();

  const toggleClass = (enabled: boolean) =>
    `relative h-6 w-11 rounded-full transition ${
      enabled ? "bg-[#315443]" : "bg-[#D9DCD5]"
    }`;

  // const Toggle = ({
  //   enabled,
  //   onChange,
  // }: {
  //   enabled: boolean;
  //   onChange: () => void;
  // }) => (
  //   <button
  //     type="button"
  //     onClick={onChange}
  //     aria-pressed={enabled}
  //     className={toggleClass(enabled)}
  //   >
  //     <span
  //       className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${
  //         enabled ? "left-6" : "left-1"
  //       }`}
  //     />
  //   </button>
  // );
  
  const Toggle = ({
  enabled,
  onChange,
}: {
  enabled: boolean;
  onChange: () => void;
}) => (
  <button
    type="button"
    onClick={onChange}
    aria-pressed={enabled}
    className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
      enabled
        ? "bg-[#315443]"
        : "bg-[var(--surface-secondary)] border border-[var(--border)]"
    }`}
  >
    <span
      className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all duration-200 ${
        enabled ? "left-6" : "left-1"
      }`}
    />
  </button>
);


  // const Section = ({
  //   title,
  //   description,
  //   children,
  // }: {
  //   title: string;
  //   description?: string;
  //   children: React.ReactNode;
  // }) => (
  //   <section className="mb-7">
  //     <div className="mb-3">
  //       <h2 className="text-xs font-bold tracking-widest text-[#315443]">
  //         {title}
  //       </h2>
  //       {description && (
  //         <p className="mt-1 text-xs text-[#899084]">{description}</p>
  //       )}
  //     </div>
  //     <div className="overflow-hidden rounded-2xl border border-[#E8E7DF] bg-white">
  //       {children}
  //     </div>
  //   </section>
  // );

  const Section = ({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) => (
  <section className="mb-7">
    <div className="mb-3">
      <h2 className="text-xs font-bold tracking-widest text-[var(--accent)]">
        {title}
      </h2>

      {description && (
        <p className="mt-1 text-xs text-[var(--muted)]">
          {description}
        </p>
      )}
    </div>

    <div className="overflow-hidden rounded-2xl border theme-border theme-card">
      {children}
    </div>
  </section>
);

  // const SettingRow = ({
  //   icon: Icon,
  //   title,
  //   subtitle,
  //   action,
  //   href,
  //   onClick,
  // }: {
  //   icon: React.ElementType;
  //   title: string;
  //   subtitle?: string;
  //   action?: React.ReactNode;
  //   href?: string;
  //   onClick?: () => void;
  // }) => {
  //   const content = (
  //     <div className="flex items-center gap-3 border-b border-[#F0EFE9] px-4 py-4 last:border-0">
  //       <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F2F4EF] text-[#315443]">
  //         <Icon size={19} />
  //       </div>
  //       <div className="min-w-0 flex-1">
  //         <p className="text-sm font-semibold text-[#263B30]">{title}</p>
  //         {subtitle && (
  //           <p className="mt-1 text-xs text-[#92968C]">{subtitle}</p>
  //         )}
  //       </div>
  //       {action || (
  //         <ChevronRight size={18} className="text-[#A0A398]" />
  //       )}
  //     </div>
  //   );

  //   if (href) {
  //     return (
  //       <Link
  //         href={href}
  //         className="block transition-colors hover:bg-[#FAFAF6]"
  //       >
  //         {content}
  //       </Link>
  //     );
  //   }

  //   if (onClick) {
  //     return (
  //       <button
  //         type="button"
  //         onClick={onClick}
  //         className="block w-full text-left transition-colors hover:bg-[#FAFAF6]"
  //       >
  //         {content}
  //       </button>
  //     );
  //   }

  //   return content;
  // };



  const SettingRow = ({
  icon: Icon,
  title,
  subtitle,
  action,
  href,
  onClick,
}: {
  icon: React.ElementType;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  href?: string;
  onClick?: () => void;
}) => {
  const content = (
    <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-4 last:border-0">

      {/* Icon */}
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-secondary)] text-[var(--primary)]">
        <Icon size={19} />
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-[var(--heading)]">
          {title}
        </p>

        {subtitle && (
          <p className="mt-1 text-xs text-[var(--muted)]">
            {subtitle}
          </p>
        )}
      </div>

      {/* Action */}
      {action || (
        <ChevronRight
          size={18}
          className="shrink-0 text-[var(--muted)]"
        />
      )}
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="block transition-colors hover:bg-[var(--surface-hover)]"
      >
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="block w-full text-left transition-colors hover:bg-[var(--surface-hover)]"
      >
        {content}
      </button>
    );
  }

  return content;
};

  // const Select = ({
  //   value,
  //   onChange,
  //   options,
  // }: {
  //   value: string;
  //   onChange: (value: string) => void;
  //   options: string[];
  // }) => (
  //   <select
  //     value={value}
  //     onChange={(e) => onChange(e.target.value)}
  //     className="max-w-[135px] rounded-lg border border-[#E8E7DF] bg-[#FAF9F5] px-2 py-2 text-xs font-medium text-[#315443] outline-none"
  //   >
  //     {options.map((option) => (
  //       <option key={option}>{option}</option>
  //     ))}
  //   </select>
  // );

  const Select = ({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    className="theme-input max-w-[135px] rounded-lg border px-2 py-2 text-xs font-medium outline-none"
  >
    {options.map((option) => (
      <option key={option} value={option}>
        {option}
      </option>
    ))}
  </select>
);

  const logout = async () => {
    if (!window.confirm("Are you sure you want to sign out?")) return;

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      window.location.href = "/";
    } catch {
      alert("Unable to log out. Please try again.");
    }
  };

  

  return (
    // <main className="min-h-screen bg-[#FAF9F5] pb-28 text-[#263B30]">
    //   <div className="mx-auto max-w-3xl px-4 sm:px-6">
    <main className="min-h-screen theme-bg theme-text pb-28">
  <div className="mx-auto max-w-5xl px-4 sm:px-6">

        {/* Header */}
        {/* <header className="sticky top-0 z-20 -mx-4 flex items-center gap-3 border-b border-[#EAE9E1] bg-[#FAF9F5]/95 px-4 py-4 backdrop-blur-xl sm:-mx-6 sm:px-6"> */}
            <header className="sticky top-0 z-20 -mx-4 flex items-center gap-3 border-b theme-border bg-[var(--background)]/95 px-4 py-4 backdrop-blur-xl sm:-mx-6 sm:px-6">
          <Link
            href="/profile"
            className="flex h-10 w-10 items-center justify-center rounded-xl border theme-border theme-surface text-[var(--primary)] transition hover:bg-[var(--surface-hover)]"
            // className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E7DF] bg-white text-[#315443]"
          >
            <ArrowLeft size={19} />
          </Link>
          <div>
            {/* <h1 className="text-lg font-bold"> */}
                    <h1 className="text-lg font-bold theme-heading">
              Settings</h1>
            {/* <p className="text-xs text-[#92968C]"> */}
             <p className="text-xs text-[var(--muted)]">
              Personalize your reading journey
            </p>
          </div>
        </header>

        <div className="pt-7">

          {/* Account */}
          <Section
            title="ACCOUNT"
            description="Manage your personal account"
          >
            <SettingRow
              icon={UserRound}
              title="Personal Information"
              subtitle="Name, profile photo and personal details"
              href="/profile"
              // href="/profile/edit"
            />
            {/* <SettingRow
              icon={Mail}
              title="Email Preferences"
              subtitle="Manage your communication preferences"
            /> */}
            <SettingRow
              icon={LockKeyhole}
              title="Password & Security"
              subtitle="Manage your account password"
            />
          </Section>

          {/* Reading */}
          <Section
            title="READING EXPERIENCE"
            description="Make every book comfortable to read"
          >
            {/* <SettingRow
              icon={Type}
              title="Font Size"
              subtitle="Adjust reader text size"
              action={
                <Select
                  value={fontSize}
                  onChange={setFontSize}
                  options={["Small", "Medium", "Large", "Extra Large"]}
                />
              }
            />
            <SettingRow
              icon={Type}
              title="Font Family"
              subtitle="Choose your reading typography"
              action={
                <Select
                  value={fontFamily}
                  onChange={setFontFamily}
                  options={["Serif", "Sans Serif", "Monospace"]}
                />
              }
            />
            <SettingRow
              icon={AlignJustify}
              title="Line Spacing"
              subtitle="Control reading line height"
              action={
                <Select
                  value={lineSpacing}
                  onChange={setLineSpacing}
                  options={["Compact", "Comfortable", "Relaxed"]}
                />
              }
            />
            <SettingRow
              icon={BookOpen}
              title="Page Layout"
              subtitle="Choose your reading layout"
              action={
                <Select
                  value={pageLayout}
                  onChange={setPageLayout}
                  options={["Single Page", "Continuous", "Two Pages"]}
                />
              }
            /> */}
            {/* <SettingRow
              icon={darkMode ? Moon : Sun}
              title="Dark Reading Mode"
              subtitle="Use a darker reading appearance"
              action={
                <Toggle
                  enabled={darkMode}
                  onChange={() => setDarkMode(!darkMode)}
                />
              }
            /> */}



<SettingRow
  icon={isDark ? Moon : Sun}
  title={isDark ? "Dark Mode" : "Light Mode"}
  subtitle={
    isDark
      ? "Dark appearance is enabled across BookNest"
      : "Light appearance is enabled across BookNest"
  }
  action={
    <Toggle
      enabled={isDark}
      onChange={toggleTheme}
    />
  }
/>

            {/* <SettingRow
              icon={Eye}
              title="Auto Save Reading Progress"
              subtitle="Remember your last reading position"
              action={
                <Toggle
                  enabled={autoSave}
                  onChange={() => setAutoSave(!autoSave)}
                />
              }
            /> */}
          </Section>

          {/* Library */}
          {/* <Section
            title="MY LIBRARY"
            description="Manage your reading activity"
          >
            <SettingRow
              icon={Bookmark}
              title="Saved Books"
              subtitle="Access your saved collection"
              href="/saved"
            />
            <SettingRow
              icon={History}
              title="Reading History"
              subtitle="Books you have recently opened"
              href="/history"
            />
            <SettingRow
              icon={Highlighter}
              title="Bookmarks & Highlights"
              subtitle="Your saved reading notes"
              href="/bookmarks"
            />
            <SettingRow
              icon={Target}
              title="Reading Goals"
              subtitle="Track your reading progress"
              href="/goals"
            />
          </Section> */}

          {/* Downloads */}
          <Section
            title="DOWNLOADS & STORAGE"
            description="Manage your offline reading"
          >
            <SettingRow
              icon={Download}
              title="Downloaded Books"
              subtitle="View your downloaded ebooks"
              href="/downloads"
            />
            <SettingRow
              icon={HardDrive}
              title="Storage Management"
              subtitle="Manage locally stored reading files"
              href="/downloads"
            />
          </Section>

          {/* Notifications */}
          <Section
            title="NOTIFICATIONS"
            description="Choose which updates you receive"
          >
            <SettingRow
              icon={Bell}
              title="Push Notifications"
              subtitle="Receive BookNest updates"
              action={
                <Toggle
                  enabled={notifications}
                  onChange={() => setNotifications(!notifications)}
                />
              }
            />
            <SettingRow
              icon={BookOpen}
              title="New Book Alerts"
              subtitle="Discover newly published books"
              action={
                <Toggle
                  enabled={newBooks}
                  onChange={() => setNewBooks(!newBooks)}
                />
              }
            />
            <SettingRow
              icon={Smartphone}
              title="Reading Reminders"
              subtitle="Reminders to continue reading"
              action={
                <Toggle
                  enabled={readingReminders}
                  onChange={() => setReadingReminders(!readingReminders)}
                />
              }
            />
            <SettingRow
              icon={Palette}
              title="Book Recommendations"
              subtitle="Personalized book suggestions"
              action={
                <Toggle
                  enabled={recommendations}
                  onChange={() => setRecommendations(!recommendations)}
                />
              }
            />
          </Section>

          {/* Privacy */}
          <Section
            title="PRIVACY & SECURITY"
            description="Your account and reading privacy"
          >
            <SettingRow
              icon={ShieldCheck}
              title="Privacy Settings"
              subtitle="Manage your privacy preferences"
            />
            <SettingRow
              icon={Smartphone}
              title="Active Sessions"
              subtitle="Manage devices signed into your account"
            />
            <SettingRow
              icon={Trash2}
              title="Delete Account"
              subtitle="Permanently remove your BookNest account"
            />
          </Section>

          {/* Support */}
          <Section
            title="SUPPORT & ABOUT"
            description="We're here to help"
          >
            <SettingRow
              icon={HelpCircle}
              title="Help & Support"
            />
            <SettingRow
              icon={Languages}
              title="Language"
              subtitle="English"
            />
            <SettingRow
              icon={Info}
              title="About BookNest"
              subtitle="Version 1.0.0"
            />
          </Section>

          {/* Logout */}
          {/* <button
            type="button"
            onClick={logout}
             className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/20 theme-surface py-4 text-sm font-bold text-red-400 transition hover:bg-red-500/10"
            // className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-100 bg-white py-4 text-sm font-bold text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={18} />
            Sign Out
          </button> */}
          <button
  type="button"
  onClick={logout}
  className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/20 theme-surface py-4 text-sm font-bold text-red-400 transition hover:bg-red-500/10"
>
  <LogOut size={18} />
  Sign Out
</button>

          {/* <p className="mt-7 text-center text-xs text-[#A0A398]">
            Made for readers, by BookNest.
          </p> */}
          <p className="mt-7 text-center text-xs text-[var(--muted)]">
  Made for readers, by BookNest.
</p>

        </div>
      </div>
    </main>
  );
}


"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell, BookOpen, CheckCheck } from "lucide-react";

type NotificationItem = {
  id: string;
  type: "NEW_BOOK";
  title: string;
  message: string;
  bookId: string;
  createdAt: string;
  isRead: boolean;
};

export default function MobileNotifications() {
  const router = useRouter();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);

  const fetchNotifications = async () => {
    try {
      setLoading(true);

      const response = await fetch("/api/notifications", {
        credentials: "same-origin",
        cache: "no-store",
      });

      if (!response.ok) {
        if (response.status === 401) {
          setNotifications([]);
          setUnreadCount(0);
        }
        return;
      }

      const data = await response.json();

      if (data.success) {
        setNotifications(data.notifications || []);
        setUnreadCount(data.unreadCount || 0);
      }
    } catch (error) {
      console.error("Notification error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchNotifications();
    }
  }, [isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const markNotificationRead = async (id: string) => {
    try {
      const response = await fetch("/api/notifications", {
        method: "PATCH",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ notificationId: id }),
      });

      if (!response.ok) return false;

      setNotifications((previous) =>
        previous.map((item) =>
          item.id === id ? { ...item, isRead: true } : item
        )
      );

      setUnreadCount((previous) => Math.max(0, previous - 1));

      return true;
    } catch (error) {
      console.error("Mark notification error:", error);
      return false;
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

      if (!response.ok) return;

      setNotifications((previous) =>
        previous.map((item) => ({ ...item, isRead: true }))
      );

      setUnreadCount(0);
    } catch (error) {
      console.error("Mark all notifications error:", error);
    }
  };

  const handleNotificationClick = async (item: NotificationItem) => {
    if (!item.isRead) {
      const success = await markNotificationRead(item.id);
      if (!success) return;
    }

    setIsOpen(false);

    router.push(`/books/${encodeURIComponent(item.bookId)}`);
  };

  return (
    // <div className="relative md:hidden" ref={dropdownRef}>
    //   {/* Notification Bell */}
    //   <button
    //     type="button"
    //     onClick={() => setIsOpen((previous) => !previous)}
    //     aria-label={`Notifications, ${unreadCount} unread`}
    //     aria-expanded={isOpen}
    //     className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#abb4b0] transition hover:bg-[#EAF0E9]"
    //   >
    //     <Bell size={21} />

    //     {unreadCount > 0 && (
    //       <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D85B45] px-1 text-[9px] font-bold text-white">
    //         {unreadCount > 99 ? "99+" : unreadCount}
    //       </span>
    //     )}
    //   </button>

    //   {/* Notification Dropdown */}
    //   {isOpen && (
    //     <>
    //       <button
    //         type="button"
    //         aria-label="Close notifications"
    //         onClick={() => setIsOpen(false)}
    //         className="fixed inset-0 z-40 cursor-default bg-black/10"
    //       />

    //       <div className="absolute right-0 top-full z-50 mt-3 w-[min(350px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-[#E8E5DC] bg-white shadow-xl shadow-[#203B30]/15">

    //         {/* Header */}
    //         <div className="flex items-center justify-between border-b border-[#F0EEE7] p-4">
    //           <div>
    //             <h3 className="text-sm font-bold text-[#203B30]">
    //               Notifications
    //             </h3>

    //             <p className="mt-1 text-xs text-[#899084]">
    //               {unreadCount} unread notifications
    //             </p>
    //           </div>

    //           <button
    //             type="button"
    //             onClick={markAllNotificationsRead}
    //             disabled={unreadCount === 0}
    //             className="flex items-center gap-1 text-xs font-semibold text-[#315443] disabled:opacity-40"
    //           >
    //             <CheckCheck size={15} />
    //             Mark all read
    //           </button>
    //         </div>

    //         {/* Notification List */}
    //         <div className="max-h-[65vh] overflow-y-auto overscroll-contain">

    //           {loading && notifications.length === 0 ? (
    //             <p className="p-8 text-center text-sm text-[#899084]">
    //               Loading notifications...
    //             </p>
    //           ) : notifications.length === 0 ? (
    //             <div className="py-10 text-center">
    //               <Bell
    //                 size={27}
    //                 className="mx-auto mb-3 text-[#A77B45]"
    //               />

    //               <p className="text-sm font-semibold text-[#203B30]">
    //                 You're all caught up
    //               </p>

    //               <p className="mt-1 text-xs text-[#899084]">
    //                 New book announcements will appear here.
    //               </p>
    //             </div>
    //           ) : (
    //             notifications.map((item) => (
    //               <button
    //                 key={item.id}
    //                 type="button"
    //                 onClick={() => handleNotificationClick(item)}
    //                 className={`flex w-full items-start gap-3 border-b border-[#F0EEE7] p-4 text-left transition active:bg-[#EAF0E9] ${
    //                   !item.isRead ? "bg-[#F3F7F2]" : "bg-white"
    //                 }`}
    //               >
    //                 <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E9] text-[#315443]">
    //                   <BookOpen size={19} />
    //                 </div>

    //                 <div className="min-w-0 flex-1">
    //                   <div className="flex items-center justify-between gap-2">
    //                     <p className="text-sm font-semibold text-[#203B30]">
    //                       {item.title}
    //                     </p>

    //                     {!item.isRead && (
    //                       <span className="h-2 w-2 shrink-0 rounded-full bg-[#66876B]" />
    //                     )}
    //                   </div>

    //                   <p className="mt-1 text-xs leading-relaxed text-[#718078]">
    //                     {item.message}
    //                   </p>

    //                   <p className="mt-2 text-[11px] text-gray-500">
    //                     {new Date(item.createdAt).toLocaleString("en-IN", {
    //                       day: "2-digit",
    //                       month: "short",
    //                       year: "numeric",
    //                       hour: "2-digit",
    //                       minute: "2-digit",
    //                       hour12: true,
    //                     })}
    //                   </p>
    //                 </div>
    //               </button>
    //             ))
    //           )}
    //         </div>
    //       </div>
    //     </>
    //   )}
    // </div>


 <div className="relative isolate md:hidden" ref={dropdownRef}>
  {/* Notification Bell */}
  <button
    type="button"
    onClick={() => setIsOpen((previous) => !previous)}
    aria-label={`Notifications, ${unreadCount} unread`}
    aria-expanded={isOpen}
    className="relative flex h-10 w-10 items-center justify-center rounded-full text-[var(--muted)] transition hover:bg-[var(--surface-hover)] hover:text-[var(--primary)]"
  >
    <Bell size={21} />

    {unreadCount > 0 && (
      <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D85B45] px-1 text-[9px] font-bold text-white">
        {unreadCount > 99 ? "99+" : unreadCount}
      </span>
    )}
  </button>

  {/* Notification Dropdown */}
  {isOpen && (
    <>
      <button
        type="button"
        aria-label="Close notifications"
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-[100] cursor-default bg-black/20"
      />

      <div
        className="absolute right-0 top-full z-[101] mt-3 w-[min(350px,calc(100vw-24px))] overflow-hidden rounded-2xl border border-[var(--border)] shadow-2xl shadow-black/25"
        style={{
          backgroundColor: "var(--card)",
          opacity: 1,
          isolation: "isolate",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between border-b border-[var(--border)] p-4"
          style={{ backgroundColor: "var(--surface)" }}
        >
          <div>
            <h3 className="text-sm font-bold text-[var(--heading)]">
              Notifications
            </h3>

            <p className="mt-1 text-xs text-[var(--muted)]">
              {unreadCount} unread notifications
            </p>
          </div>

          <button
            type="button"
            onClick={markAllNotificationsRead}
            disabled={unreadCount === 0}
            className="flex items-center gap-1 text-xs font-semibold text-[var(--primary)] transition hover:text-[var(--accent)] disabled:opacity-40"
          >
            <CheckCheck size={15} />
            Mark all read
          </button>
        </div>

        {/* Notification List */}
        <div className="max-h-[65vh] overflow-y-auto overscroll-contain">
          {loading && notifications.length === 0 ? (
            <p
              className="p-8 text-center text-sm"
              style={{
                backgroundColor: "var(--card)",
                color: "var(--muted)",
              }}
            >
              Loading notifications...
            </p>
          ) : notifications.length === 0 ? (
            <div
              className="py-10 text-center"
              style={{ backgroundColor: "var(--card)" }}
            >
              <Bell
                size={27}
                className="mx-auto mb-3 text-[var(--accent)]"
              />

              <p className="text-sm font-semibold text-[var(--heading)]">
                You're all caught up
              </p>

              <p className="mt-1 text-xs text-[var(--muted)]">
                New book announcements will appear here.
              </p>
            </div>
          ) : (
            notifications.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNotificationClick(item)}
                className="flex w-full items-start gap-3 border-b border-[var(--border)] p-4 text-left transition hover:bg-[var(--surface-hover)]"
                style={{
                  backgroundColor: item.isRead
                    ? "var(--card)"
                    : "var(--surface-secondary)",
                }}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-hover)] text-[var(--primary)]">
                  <BookOpen size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--heading)]">
                      {item.title}
                    </p>

                    {!item.isRead && (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" />
                    )}
                  </div>

                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
                    {item.message}
                  </p>

                  <p className="mt-2 text-[11px] text-[var(--muted)]">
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
</div>
  );
}

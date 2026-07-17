import { useEffect, useRef, useState } from "react";
import { Bell, X } from "lucide-react";
import supabase from "../lib/supabase";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const dropdownRef = useRef(null);

  useEffect(() => {
    loadNotifications();
  }, []);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
    };
  }, []);

  async function loadNotifications() {
    try {
      setLoading(true);

      const [
        notesResult,
        internshipsResult,
        announcementsResult,
      ] = await Promise.all([
        supabase
          .from("notes")
          .select("id, title, created_at")
          .order("created_at", {
            ascending: false,
          })
          .limit(3),

        supabase
          .from("internships")
          .select("id, company, role, created_at")
          .order("created_at", {
            ascending: false,
          })
          .limit(3),

        supabase
          .from("announcements")
          .select("id, title, created_at")
          .order("created_at", {
            ascending: false,
          })
          .limit(3),
      ]);

      if (notesResult.error) {
        console.error(
          "Notification Notes Error:",
          notesResult.error
        );
      }

      if (internshipsResult.error) {
        console.error(
          "Notification Internships Error:",
          internshipsResult.error
        );
      }

      if (announcementsResult.error) {
        console.error(
          "Notification Announcements Error:",
          announcementsResult.error
        );
      }

      const notesNotifications = (
        notesResult.data || []
      ).map((note) => ({
        id: `note-${note.id}`,
        type: "note",
        icon: "📚",
        title: note.title || "New note uploaded",
        description: "A new study note is available.",
        createdAt: note.created_at,
      }));

      const internshipNotifications = (
        internshipsResult.data || []
      ).map((internship) => ({
        id: `internship-${internship.id}`,
        type: "internship",
        icon: "💼",
        title:
          internship.role ||
          "New internship opportunity",
        description:
          internship.company ||
          "Company not specified",
        createdAt: internship.created_at,
      }));

      const announcementNotifications = (
        announcementsResult.data || []
      ).map((announcement) => ({
        id: `announcement-${announcement.id}`,
        type: "announcement",
        icon: "📢",
        title:
          announcement.title ||
          "New announcement",
        description:
          "A new campus announcement was posted.",
        createdAt: announcement.created_at,
      }));

      const combinedNotifications = [
        ...notesNotifications,
        ...internshipNotifications,
        ...announcementNotifications,
      ]
        .sort(
          (first, second) =>
            new Date(second.createdAt) -
            new Date(first.createdAt)
        )
        .slice(0, 8);

      setNotifications(combinedNotifications);
    } catch (error) {
      console.error(
        "Notification Loading Error:",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      className="relative"
      ref={dropdownRef}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="relative w-11 h-11 rounded-xl bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:bg-gray-50 transition"
        aria-label="Open notifications"
        aria-expanded={open}
      >
        <Bell
          size={22}
          className="text-gray-700"
        />

        {notifications.length > 0 && (
          <span className="absolute -top-1 -right-1 min-w-5 h-5 px-1 bg-red-600 text-white text-xs rounded-full flex items-center justify-center">
            {notifications.length > 9
              ? "9+"
              : notifications.length}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-[340px] sm:w-96 max-w-[90vw] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50">
          <div className="p-5 border-b border-gray-200 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Notifications
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Latest campus activity
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100 transition"
              aria-label="Close notifications"
            >
              <X size={20} />
            </button>
          </div>

          <div className="max-h-[430px] overflow-y-auto">
            {loading ? (
              <NotificationLoader />
            ) : notifications.length === 0 ? (
              <div className="p-8 text-center">
                <Bell
                  size={40}
                  className="mx-auto text-gray-300"
                />

                <p className="text-gray-500 mt-3">
                  No notifications available.
                </p>
              </div>
            ) : (
              <div>
                {notifications.map(
                  (notification) => (
                    <div
                      key={notification.id}
                      className="p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition"
                    >
                      <div className="flex gap-3">
                        <div className="text-2xl shrink-0">
                          {notification.icon}
                        </div>

                        <div className="min-w-0">
                          <p className="font-semibold text-gray-900 truncate">
                            {notification.title}
                          </p>

                          <p className="text-sm text-gray-500 mt-1">
                            {notification.description}
                          </p>

                          <p className="text-xs text-gray-400 mt-2">
                            {formatNotificationDate(
                              notification.createdAt
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  )
                )}
              </div>
            )}
          </div>

          <div className="p-4 border-t border-gray-200">
            <button
              type="button"
              onClick={loadNotifications}
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2.5 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {loading
                ? "Refreshing..."
                : "Refresh Notifications"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function NotificationLoader() {
  return (
    <div className="p-8 flex flex-col items-center">
      <div className="w-9 h-9 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />

      <p className="text-gray-500 mt-3">
        Loading notifications...
      </p>
    </div>
  );
}

function formatNotificationDate(date) {
  if (!date) {
    return "Date unavailable";
  }

  const createdDate = new Date(date);

  if (Number.isNaN(createdDate.getTime())) {
    return "Date unavailable";
  }

  const difference =
    Date.now() - createdDate.getTime();

  const minutes = Math.floor(
    difference / (1000 * 60)
  );

  const hours = Math.floor(
    difference / (1000 * 60 * 60)
  );

  const days = Math.floor(
    difference / (1000 * 60 * 60 * 24)
  );

  if (minutes < 1) {
    return "Just now";
  }

  if (minutes < 60) {
    return `${minutes} minute${
      minutes === 1 ? "" : "s"
    } ago`;
  }

  if (hours < 24) {
    return `${hours} hour${
      hours === 1 ? "" : "s"
    } ago`;
  }

  if (days < 7) {
    return `${days} day${
      days === 1 ? "" : "s"
    } ago`;
  }

  return createdDate.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}
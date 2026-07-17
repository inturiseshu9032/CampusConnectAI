import { useEffect, useState } from "react";
import {
  BookOpen,
  Briefcase,
  CalendarDays,
  ClipboardCheck,
} from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import supabase from "../lib/supabase";
import FacultyDashboard from "./FacultyDashboard";
import AttendanceChart from "../components/charts/AttendanceChart";
import NotificationBell from "../components/NotificationBell";

export default function Dashboard() {
  const [profile, setProfile] = useState(null);
  const [notesCount, setNotesCount] = useState(0);
  const [internshipCount, setInternshipCount] = useState(0);
  const [attendance, setAttendance] = useState([]);
  const [todayClasses, setTodayClasses] = useState([]);

  const [recentNotes, setRecentNotes] = useState([]);
  const [recentInternships, setRecentInternships] =
    useState([]);
  const [recentAnnouncements, setRecentAnnouncements] =
    useState([]);

  const [loading, setLoading] = useState(true);
  const [dashboardError, setDashboardError] =
    useState("");

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {
      setLoading(true);
      setDashboardError("");

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        throw userError;
      }

      if (!user) {
        throw new Error(
          "User session was not found. Please log in again."
        );
      }

      // Load user profile
      const {
        data: profileData,
        error: profileError,
      } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (profileError) {
        throw profileError;
      }

      if (!profileData) {
        throw new Error("User profile was not found.");
      }

      setProfile(profileData);

      /*
       * Faculty members use a separate dashboard.
       * Avoid loading unnecessary student dashboard queries.
       */
      if (profileData.role === "faculty") {
        return;
      }

      const today = new Date().toLocaleDateString(
        "en-US",
        {
          weekday: "long",
        }
      );

      const [
        notesResult,
        internshipsResult,
        timetableResult,
        recentNotesResult,
        recentInternshipsResult,
        recentAnnouncementsResult,
      ] = await Promise.all([
        // Notes count
        supabase
          .from("notes")
          .select("*", {
            count: "exact",
            head: true,
          }),

        // Internship count
        supabase
          .from("internships")
          .select("*", {
            count: "exact",
            head: true,
          }),

        // Today's timetable
        supabase
          .from("timetable")
          .select("*")
          .eq("day", today)
          .order("start_time", {
            ascending: true,
          }),

        // Recent notes
        supabase
          .from("notes")
          .select("id, title, created_at")
          .order("created_at", {
            ascending: false,
          })
          .limit(3),

        // Recent internships
        supabase
          .from("internships")
          .select(
            "id, company, role, created_at"
          )
          .order("created_at", {
            ascending: false,
          })
          .limit(3),

        // Recent announcements
        supabase
          .from("announcements")
          .select("id, title, created_at")
          .order("created_at", {
            ascending: false,
          })
          .limit(3),
      ]);

      // Handle notes count
      if (notesResult.error) {
        console.error(
          "Notes Count Error:",
          notesResult.error
        );
      } else {
        setNotesCount(notesResult.count || 0);
      }

      // Handle internship count
      if (internshipsResult.error) {
        console.error(
          "Internship Count Error:",
          internshipsResult.error
        );
      } else {
        setInternshipCount(
          internshipsResult.count || 0
        );
      }

      // Handle timetable
      if (timetableResult.error) {
        console.error(
          "Timetable Error:",
          timetableResult.error
        );
      } else {
        setTodayClasses(
          timetableResult.data || []
        );
      }

      // Handle recent notes
      if (recentNotesResult.error) {
        console.error(
          "Recent Notes Error:",
          recentNotesResult.error
        );
      } else {
        setRecentNotes(
          recentNotesResult.data || []
        );
      }

      // Handle recent internships
      if (recentInternshipsResult.error) {
        console.error(
          "Recent Internships Error:",
          recentInternshipsResult.error
        );
      } else {
        setRecentInternships(
          recentInternshipsResult.data || []
        );
      }

      // Handle recent announcements
      if (recentAnnouncementsResult.error) {
        console.error(
          "Recent Announcements Error:",
          recentAnnouncementsResult.error
        );
      } else {
        setRecentAnnouncements(
          recentAnnouncementsResult.data || []
        );
      }

      // Load student attendance
      if (profileData.role === "student") {
        const {
          data: attendanceData,
          error: attendanceError,
        } = await supabase
          .from("attendance_records")
          .select("*")
          .eq("student_id", user.id);

        if (attendanceError) {
          console.error(
            "Attendance Error:",
            attendanceError
          );
        } else {
          setAttendance(attendanceData || []);
        }
      }
    } catch (error) {
      console.error(
        "Dashboard Loading Error:",
        error
      );

      setDashboardError(
        error.message ||
          "Unable to load the dashboard."
      );
    } finally {
      setLoading(false);
    }
  }

  function calculateAttendance() {
    if (attendance.length === 0) {
      return 0;
    }

    const presentClasses = attendance.filter(
      (item) =>
        item.status?.toLowerCase() ===
        "present"
    ).length;

    return (
      (presentClasses / attendance.length) *
      100
    ).toFixed(1);
  }

  if (loading) {
    return (
      <MainLayout>
        <DashboardLoader />
      </MainLayout>
    );
  }

  if (dashboardError) {
    return (
      <MainLayout>
        <div className="max-w-3xl mx-auto bg-red-50 border border-red-200 rounded-2xl p-8">
          <h1 className="text-2xl font-bold text-red-600">
            Unable to load dashboard
          </h1>

          <p className="text-gray-600 mt-3">
            {dashboardError}
          </p>

          <button
            type="button"
            onClick={loadDashboard}
            className="mt-6 bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition"
          >
            Try Again
          </button>
        </div>
      </MainLayout>
    );
  }

  if (profile?.role === "faculty") {
    return <FacultyDashboard />;
  }

  const attendancePercentage =
    calculateAttendance();

return (
  <MainLayout>
    <div className="max-w-7xl mx-auto">
      <div className="mb-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Welcome, {profile?.full_name || "User"} 👋
          </h1>

          <p className="text-gray-500 mt-3">
            {profile?.role === "admin"
              ? "Administrator Dashboard"
              : `${
                  profile?.department ||
                  "Department not assigned"
                } ${
                  profile?.semester
                    ? `• Semester ${profile.semester}`
                    : ""
                }`}
          </p>
        </div>

        <NotificationBell />
      </div>

        {/* DASHBOARD STATISTICS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <DashboardCard
            title="Available Notes"
            value={notesCount}
            icon={BookOpen}
          />

          <DashboardCard
            title="Internships"
            value={internshipCount}
            icon={Briefcase}
          />

          {profile?.role === "student" && (
            <DashboardCard
              title="Attendance"
              value={`${attendancePercentage}%`}
              icon={ClipboardCheck}
            />
          )}

          <DashboardCard
            title="Today's Classes"
            value={todayClasses.length}
            icon={CalendarDays}
          />
        </div>

        {/* RECENT ACTIVITY */}
        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Recent Activity
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <RecentActivityCard
              title="Recent Notes"
              icon="📚"
              items={recentNotes.map((note) => ({
                id: note.id,
                title: note.title,
                subtitle: formatDate(
                  note.created_at
                ),
              }))}
              emptyMessage="No notes are available."
            />

            <RecentActivityCard
              title="Recent Internships"
              icon="💼"
              items={recentInternships.map(
                (internship) => ({
                  id: internship.id,
                  title:
                    internship.role ||
                    "Internship opportunity",
                  subtitle: `${
                    internship.company ||
                    "Company not specified"
                  } • ${formatDate(
                    internship.created_at
                  )}`,
                })
              )}
              emptyMessage="No internships are available."
            />

            <RecentActivityCard
              title="Announcements"
              icon="📢"
              items={recentAnnouncements.map(
                (announcement) => ({
                  id: announcement.id,
                  title: announcement.title,
                  subtitle: formatDate(
                    announcement.created_at
                  ),
                })
              )}
              emptyMessage="No announcements are available."
            />
          </div>
        </section>

        {/* TODAY'S SCHEDULE */}
        <section className="mt-10 bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            📅 Today's Schedule
          </h2>

          {todayClasses.length === 0 ? (
            <EmptyState message="No classes are scheduled for today." />
          ) : (
            <div className="space-y-4">
              {todayClasses.map((item) => (
                <div
                  key={item.id}
                  className="border border-gray-200 rounded-xl p-5 flex flex-col md:flex-row md:justify-between md:items-center gap-4 hover:border-blue-300 hover:shadow-sm transition"
                >
                  <div>
                    <h3 className="text-xl font-bold text-blue-600">
                      {item.subject ||
                        "Subject not assigned"}
                    </h3>

                    <p className="text-gray-500 mt-1">
                      {item.faculty_name ||
                        "Faculty not assigned"}
                    </p>
                  </div>

                  <div className="md:text-right">
                    <p className="font-semibold text-gray-800">
                      {formatTime(
                        item.start_time
                      )}{" "}
                      -{" "}
                      {formatTime(item.end_time)}
                    </p>

                    <p className="text-gray-500 mt-1">
                      📍{" "}
                      {item.room ||
                        "Room not assigned"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* ATTENDANCE INFORMATION */}
        {profile?.role === "student" &&
          attendance.length === 0 && (
            <div className="mt-8 bg-yellow-50 border border-yellow-200 p-6 rounded-2xl">
              <h2 className="text-xl font-bold text-yellow-700">
                Attendance not available
              </h2>

              <p className="text-gray-600 mt-2">
                No attendance records have been
                added yet.
              </p>
            </div>
          )}

        {/* ATTENDANCE WARNING */}
        {profile?.role === "student" &&
          attendance.length > 0 &&
          Number(attendancePercentage) < 75 && (
            <div className="mt-8 bg-red-50 border border-red-200 p-6 rounded-2xl">
              <h2 className="text-xl font-bold text-red-600">
                ⚠️ Attendance Warning
              </h2>

              <p className="text-gray-600 mt-2">
                Your overall attendance is{" "}
                {attendancePercentage}%. You need
                at least 75% attendance.
              </p>
            </div>
          )}

        {/* ATTENDANCE SUCCESS */}
        {profile?.role === "student" &&
          attendance.length > 0 &&
          Number(attendancePercentage) >= 75 && (
            <div className="mt-8 bg-green-50 border border-green-200 p-6 rounded-2xl">
              <h2 className="text-xl font-bold text-green-700">
                ✅ Good Attendance
              </h2>

              <p className="text-gray-600 mt-2">
                Your overall attendance is{" "}
                {attendancePercentage}%.
              </p>
            </div>
          )}

        {/* ATTENDANCE CHART */}
        {profile?.role === "student" &&
          attendance.length > 0 && (
            <div className="mt-10">
              <AttendanceChart
                attendance={attendance}
              />
            </div>
          )}
      </div>
    </MainLayout>
  );

}

function DashboardCard({
  title,
  value,
  icon: Icon,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl hover:-translate-y-1 transition duration-300">
      <div className="flex justify-between items-center gap-4">
        <div>
          <p className="text-gray-500">
            {title}
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
            {value}
          </h2>
        </div>

        <div className="bg-blue-100 p-4 rounded-xl shrink-0">
          <Icon
            size={30}
            className="text-blue-600"
          />
        </div>
      </div>
    </div>
  );
}

function RecentActivityCard({
  title,
  icon,
  items,
  emptyMessage,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center gap-3 mb-5">
        <span className="text-2xl">
          {icon}
        </span>

        <h3 className="text-xl font-bold text-gray-900">
          {title}
        </h3>
      </div>

      {items.length === 0 ? (
        <EmptyState message={emptyMessage} />
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="border-b border-gray-100 pb-3 last:border-b-0 last:pb-0"
            >
              <p className="font-semibold text-gray-800">
                {item.title ||
                  "Title not available"}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function DashboardLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />

      <p className="text-gray-500 mt-4">
        Loading dashboard...
      </p>
    </div>
  );
}

function EmptyState({ message }) {
  return (
    <p className="text-gray-500">
      {message}
    </p>
  );
}

function formatDate(date) {
  if (!date) {
    return "Date unavailable";
  }

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Date unavailable";
  }

  return parsedDate.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}

function formatTime(time) {
  if (!time) {
    return "Time not assigned";
  }

  const parts = time.split(":");

  if (parts.length < 2) {
    return time;
  }

  const temporaryDate = new Date();

  temporaryDate.setHours(
    Number(parts[0]),
    Number(parts[1]),
    0
  );

  return temporaryDate.toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }
  );
}
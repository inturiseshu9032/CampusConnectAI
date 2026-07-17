import { useEffect, useState } from "react";
import {
  BookOpen,
  Briefcase,
  Users,
  ClipboardCheck,
  RefreshCw,
} from "lucide-react";

import MainLayout from "../layouts/MainLayout";
import supabase from "../lib/supabase";
import NotificationBell from "../components/NotificationBell";

export default function FacultyDashboard() {
  const [notes, setNotes] = useState(0);
  const [internships, setInternships] = useState(0);
  const [students, setStudents] = useState(0);

  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      setErrorMessage("");

      const [
        notesResult,
        internshipsResult,
        studentsResult,
      ] = await Promise.all([
        supabase
          .from("notes")
          .select("*", {
            head: true,
            count: "exact",
          }),

        supabase
          .from("internships")
          .select("*", {
            head: true,
            count: "exact",
          }),

        supabase
          .from("profiles")
          .select("*", {
            head: true,
            count: "exact",
          })
          .eq("role", "student"),
      ]);

      if (notesResult.error) {
        console.error(
          "Notes Count Error:",
          notesResult.error
        );
      }

      if (internshipsResult.error) {
        console.error(
          "Internship Count Error:",
          internshipsResult.error
        );
      }

      if (studentsResult.error) {
        console.error(
          "Student Count Error:",
          studentsResult.error
        );
      }

      setNotes(notesResult.count || 0);
      setInternships(
        internshipsResult.count || 0
      );
      setStudents(studentsResult.count || 0);

      const firstError =
        notesResult.error ||
        internshipsResult.error ||
        studentsResult.error;

      if (firstError) {
        setErrorMessage(
          firstError.message ||
            "Some dashboard data could not be loaded."
        );
      }
    } catch (error) {
      console.error(
        "Faculty Dashboard Error:",
        error
      );

      setErrorMessage(
        error.message ||
          "Unable to load faculty dashboard."
      );
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <MainLayout>
        <FacultyLoader />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              Faculty Dashboard 👨‍🏫
            </h1>

            <p className="text-gray-500 mt-3">
              Manage notes, internships, students and
              attendance.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <NotificationBell />

            <button
              type="button"
              onClick={loadData}
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-xl hover:bg-blue-700 transition"
            >
              <RefreshCw size={19} />
              Refresh
            </button>
          </div>
        </div>

        {/* ERROR MESSAGE */}
        {errorMessage && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
            {errorMessage}
          </div>
        )}

        {/* DASHBOARD CARDS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <FacultyCard
            title="Notes Uploaded"
            value={notes}
            icon={BookOpen}
          />

          <FacultyCard
            title="Internships"
            value={internships}
            icon={Briefcase}
          />

          <FacultyCard
            title="Students"
            value={students}
            icon={Users}
          />

          <FacultyCard
            title="Attendance"
            value="Manage"
            icon={ClipboardCheck}
          />
        </div>

        {/* QUICK ACTIONS */}
        <section className="mt-10 bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Quick Actions
          </h2>

          <p className="text-gray-500 mt-2">
            Access frequently used faculty features.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            <QuickAction
              href="/upload"
              title="Upload Notes"
              description="Add study materials"
              icon="📚"
            />

            <QuickAction
              href="/add-internship"
              title="Add Internship"
              description="Post a new opportunity"
              icon="💼"
            />

            <QuickAction
              href="/faculty-attendance"
              title="Mark Attendance"
              description="Update student attendance"
              icon="✅"
            />

            <QuickAction
              href="/timetable"
              title="View Timetable"
              description="Check class schedule"
              icon="📅"
            />
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

function FacultyCard({
  title,
  value,
  icon: Icon,
}) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition duration-300">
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

function QuickAction({
  href,
  title,
  description,
  icon,
}) {
  return (
    <a
      href={href}
      className="border border-gray-200 rounded-xl p-5 hover:border-blue-300 hover:bg-blue-50 transition"
    >
      <div className="text-3xl">
        {icon}
      </div>

      <h3 className="font-bold text-gray-900 mt-3">
        {title}
      </h3>

      <p className="text-sm text-gray-500 mt-1">
        {description}
      </p>
    </a>
  );
}

function FacultyLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />

      <p className="text-gray-500 mt-4">
        Loading faculty dashboard...
      </p>
    </div>
  );
}
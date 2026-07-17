import { Link } from "react-router-dom";
import {
  BookOpen,
  Bot,
  Briefcase,
  CalendarCheck,
  GraduationCap,
  Users,
} from "lucide-react";

export default function LandingPage() {
  const features = [
    {
      title: "Notes Sharing",
      description:
        "Faculty can upload study materials and students can access them anytime.",
      icon: BookOpen,
    },
    {
      title: "AI Assistant",
      description:
        "Students can ask academic questions and receive quick AI-powered help.",
      icon: Bot,
    },
    {
      title: "Internship Portal",
      description:
        "Explore internships posted by faculty and placement coordinators.",
      icon: Briefcase,
    },
    {
      title: "Attendance Tracking",
      description:
        "Track attendance percentage and receive low-attendance warnings.",
      icon: CalendarCheck,
    },
    {
      title: "Role-Based Access",
      description:
        "Separate dashboards and permissions for students, faculty, and admins.",
      icon: Users,
    },
    {
      title: "Academic Dashboard",
      description:
        "View timetable, announcements, notes, internships, and statistics.",
      icon: GraduationCap,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-xl">
            <GraduationCap size={28} />
          </div>

          <h1 className="text-2xl font-bold">
            CampusConnect AI
          </h1>
        </div>

        <div className="flex gap-3">
          <Link
            to="/login"
            className="px-5 py-2 rounded-lg border border-slate-600 hover:bg-slate-800 transition"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 transition"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      <section className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <span className="inline-block bg-blue-500/10 text-blue-400 px-4 py-2 rounded-full mb-6">
            Smart College Management Platform
          </span>

          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            Connect students, faculty and opportunities in one platform.
          </h2>

          <p className="text-slate-400 text-lg mt-6 max-w-2xl">
            CampusConnect AI combines academic resources,
            attendance, internships, announcements and AI
            assistance into one secure college portal.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <Link
              to="/signup"
              className="bg-blue-600 px-7 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Get Started
            </Link>

            <Link
              to="/login"
              className="border border-slate-600 px-7 py-3 rounded-xl font-semibold hover:bg-slate-800 transition"
            >
              Open Dashboard
            </Link>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
          <div className="grid grid-cols-2 gap-5">
            <StatCard value="3" label="User Roles" />
            <StatCard value="7+" label="Core Modules" />
            <StatCard value="24/7" label="AI Support" />
            <StatCard value="100%" label="Cloud Based" />
          </div>
        </div>
      </section>

      <section className="bg-white text-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold">
              Everything your campus needs
            </h2>

            <p className="text-gray-500 mt-4">
              A complete academic and placement management system.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {features.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="border rounded-2xl p-7 hover:shadow-xl transition"
              >
                <div className="w-fit bg-blue-100 p-3 rounded-xl">
                  <Icon className="text-blue-600" size={28} />
                </div>

                <h3 className="text-xl font-bold mt-5">
                  {title}
                </h3>

                <p className="text-gray-500 mt-3">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="text-center text-slate-500 py-8">
        © 2026 CampusConnect AI. Built for smarter campuses.
      </footer>
    </div>
  );
}

function StatCard({ value, label }) {
  return (
    <div className="bg-slate-800 rounded-2xl p-6">
      <p className="text-3xl font-bold text-blue-400">
        {value}
      </p>

      <p className="text-slate-400 mt-2">
        {label}
      </p>
    </div>
  );
}
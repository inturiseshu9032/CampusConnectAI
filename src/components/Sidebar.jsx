import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Upload,
  Bot,
  Briefcase,
  PlusCircle,
  ClipboardCheck,
  CalendarDays,
  User,
  LogOut,
  ShieldCheck,
  Settings as SettingsIcon,
} from "lucide-react";

import supabase from "../lib/supabase";

export default function Sidebar({
  onNavigate = () => {},
}) {
  const navigate = useNavigate();

  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRole();
  }, []);

  async function loadRole() {
    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) {
        throw userError;
      }

      if (!user) {
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (error) {
        throw error;
      }

      setRole(data?.role || "");
    } catch (error) {
      console.error(
        "Sidebar Role Error:",
        error
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    const { error } =
      await supabase.auth.signOut();

    if (error) {
      console.error("Logout Error:", error);
      alert("Unable to log out.");
      return;
    }

    onNavigate();
    navigate("/login", {
      replace: true,
    });
  }

  return (
    <aside className="h-screen bg-slate-950 text-white flex flex-col shadow-xl">
      <div className="px-6 py-7 border-b border-slate-800">
        <h1 className="text-2xl font-bold">
          CampusConnect AI
        </h1>

        <p className="text-slate-400 text-sm mt-1 capitalize">
          {loading
            ? "Loading..."
            : `${role || "user"} portal`}
        </p>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
        <NavLink
          to="/dashboard"
          onClick={onNavigate}
          className={navLinkClass}
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        {role === "student" && (
          <>
            <NavLink
              to="/notes"
              onClick={onNavigate}
              className={navLinkClass}
            >
              <BookOpen size={20} />
              Notes
            </NavLink>

            <NavLink
              to="/ai-assistant"
              onClick={onNavigate}
              className={navLinkClass}
            >
              <Bot size={20} />
              AI Assistant
            </NavLink>

            <NavLink
              to="/internships"
              onClick={onNavigate}
              className={navLinkClass}
            >
              <Briefcase size={20} />
              Internships
            </NavLink>

            <NavLink
              to="/attendance"
              onClick={onNavigate}
              className={navLinkClass}
            >
              <ClipboardCheck size={20} />
              Attendance
            </NavLink>

            <NavLink
              to="/timetable"
              onClick={onNavigate}
              className={navLinkClass}
            >
              <CalendarDays size={20} />
              Timetable
            </NavLink>
          </>
        )}

        {role === "faculty" && (
          <>
            <NavLink
              to="/upload"
              onClick={onNavigate}
              className={navLinkClass}
            >
              <Upload size={20} />
              Upload Notes
            </NavLink>

            <NavLink
              to="/notes"
              onClick={onNavigate}
              className={navLinkClass}
            >
              <BookOpen size={20} />
              Manage Notes
            </NavLink>

            <NavLink
              to="/add-internship"
              onClick={onNavigate}
              className={navLinkClass}
            >
              <PlusCircle size={20} />
              Add Internship
            </NavLink>

            <NavLink
              to="/internships"
              onClick={onNavigate}
              className={navLinkClass}
            >
              <Briefcase size={20} />
              Internships
            </NavLink>

            <NavLink
              to="/faculty-attendance"
              onClick={onNavigate}
              className={navLinkClass}
            >
              <ClipboardCheck size={20} />
              Mark Attendance
            </NavLink>

            <NavLink
              to="/timetable"
              onClick={onNavigate}
              className={navLinkClass}
            >
              <CalendarDays size={20} />
              Timetable
            </NavLink>
          </>
        )}

        {role === "admin" && (
          <NavLink
            to="/admin"
            onClick={onNavigate}
            className={navLinkClass}
          >
            <ShieldCheck size={20} />
            Admin Panel
          </NavLink>
        )}
        <NavLink
  to="/settings"
  onClick={onNavigate}
  className={navLinkClass}
>
  <SettingsIcon size={20} />
  Settings
</NavLink>

        <NavLink
          to="/profile"
          onClick={onNavigate}
          className={navLinkClass}
        >
          <User size={20} />
          Profile
        </NavLink>
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-300 hover:bg-red-500/10 hover:text-red-200 transition"
        >
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}

function navLinkClass({ isActive }) {
  return `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
    isActive
      ? "bg-blue-600 text-white shadow-md"
      : "text-slate-300 hover:bg-slate-800 hover:text-white"
  }`;
}
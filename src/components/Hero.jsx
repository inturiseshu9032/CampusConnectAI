import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import supabase from "../lib/supabase";
import heroImage from "../assets/hero.png";

export default function Hero() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function getUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
    }

    getUser();
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    window.location.reload();
  }

  return (
    <section className="min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-8">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>

          <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
            🚀 AI Powered Student Platform
          </span>

          <h1 className="text-6xl font-extrabold text-white mt-8 leading-tight">
            One Platform for
            <span className="text-blue-500"> Every Student</span>
          </h1>

          <p className="text-gray-300 text-xl mt-8 leading-9">
            Upload Notes, Track Attendance, Discover Internships,
            Join Study Groups and Learn Faster with AI.
          </p>

          <div className="flex gap-6 mt-10">

            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl"
                >
                  Dashboard
                </Link>

                <button
                  onClick={handleLogout}
                  className="border border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/signup"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl"
                >
                  Get Started
                </Link>

                <Link
                  to="/login"
                  className="border border-white text-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition"
                >
                  Login
                </Link>
              </>
            )}

          </div>

        </div>
        </div>
            <img
  src={heroImage}
  alt="Hero"
  className="w-full max-w-md rounded-2xl shadow-lg"
/>

    </section>
  );
}
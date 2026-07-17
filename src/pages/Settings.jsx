import { useEffect, useState } from "react";
import { LockKeyhole, LogOut, Moon, Save, Sun } from "lucide-react";
import { useNavigate } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import supabase from "../lib/supabase";

export default function Settings() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const [loading, setLoading] = useState(true);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    loadSettings();
  }, []);

  async function loadSettings() {
    try {
      setLoading(true);

      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        throw error;
      }

      if (!user) {
        navigate("/login", {
          replace: true,
        });
        return;
      }

      setEmail(user.email || "");

      const savedTheme =
        localStorage.getItem("campusconnect-theme");

      const isDark = savedTheme === "dark";

      setDarkMode(isDark);
      applyTheme(isDark);
    } catch (error) {
      console.error("Settings Error:", error);

      setErrorMessage(
        error.message || "Unable to load settings."
      );
    } finally {
      setLoading(false);
    }
  }

  function applyTheme(enabled) {
    const root = document.documentElement;

    if (enabled) {
      root.classList.add("dark");

      localStorage.setItem(
        "campusconnect-theme",
        "dark"
      );
    } else {
      root.classList.remove("dark");

      localStorage.setItem(
        "campusconnect-theme",
        "light"
      );
    }
  }

  function handleThemeChange() {
    const updatedTheme = !darkMode;

    setDarkMode(updatedTheme);
    applyTheme(updatedTheme);
  }

  async function handlePasswordUpdate(event) {
    event.preventDefault();

    setMessage("");
    setErrorMessage("");

    if (!newPassword || !confirmPassword) {
      setErrorMessage(
        "Enter and confirm your new password."
      );
      return;
    }

    if (newPassword.length < 6) {
      setErrorMessage(
        "Password must contain at least 6 characters."
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage(
        "New password and confirmation do not match."
      );
      return;
    }

    try {
      setPasswordLoading(true);

      const { error } =
        await supabase.auth.updateUser({
          password: newPassword,
        });

      if (error) {
        throw error;
      }

      setNewPassword("");
      setConfirmPassword("");

      setMessage(
        "Password updated successfully."
      );
    } catch (error) {
      console.error(
        "Password Update Error:",
        error
      );

      setErrorMessage(
        error.message ||
          "Unable to update your password."
      );
    } finally {
      setPasswordLoading(false);
    }
  }

  async function handleLogout() {
    const { error } =
      await supabase.auth.signOut();

    if (error) {
      console.error("Logout Error:", error);

      setErrorMessage(
        "Unable to log out. Please try again."
      );
      return;
    }

    navigate("/login", {
      replace: true,
    });
  }

  if (loading) {
    return (
      <MainLayout>
        <div className="min-h-[60vh] flex flex-col items-center justify-center">
          <div className="w-11 h-11 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />

          <p className="text-gray-500 mt-4">
            Loading settings...
          </p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Settings
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-3">
            Manage your account, password and appearance.
          </p>
        </div>

        {message && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 p-4 rounded-xl">
            {message}
          </div>
        )}

        {errorMessage && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl">
            {errorMessage}
          </div>
        )}

        <div className="space-y-8">
          {/* ACCOUNT INFORMATION */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Account Information
            </h2>

            <div className="mt-6">
              <label
                htmlFor="settings-email"
                className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
              >
                Email address
              </label>

              <input
                id="settings-email"
                type="email"
                value={email}
                disabled
                className="w-full border border-gray-300 dark:border-slate-700 rounded-xl px-4 py-3 bg-gray-100 dark:bg-slate-800 text-gray-500 dark:text-gray-400"
              />

              <p className="text-sm text-gray-500 mt-2">
                Your login email cannot be changed from this page.
              </p>
            </div>
          </section>

          {/* PASSWORD */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6 md:p-8">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 dark:bg-blue-500/10 p-3 rounded-xl">
                <LockKeyhole
                  className="text-blue-600 dark:text-blue-400"
                  size={24}
                />
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Change Password
                </h2>

                <p className="text-gray-500 dark:text-gray-400 mt-1">
                  Use a strong password with at least six characters.
                </p>
              </div>
            </div>

            <form
              onSubmit={handlePasswordUpdate}
              className="mt-7 space-y-5"
            >
              <div>
                <label
                  htmlFor="new-password"
                  className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
                >
                  New password
                </label>

                <input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(event) =>
                    setNewPassword(event.target.value)
                  }
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  className="w-full border border-gray-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label
                  htmlFor="confirm-password"
                  className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2"
                >
                  Confirm new password
                </label>

                <input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(event) =>
                    setConfirmPassword(
                      event.target.value
                    )
                  }
                  placeholder="Confirm new password"
                  autoComplete="new-password"
                  className="w-full border border-gray-300 dark:border-slate-700 dark:bg-slate-800 dark:text-white rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <button
                type="submit"
                disabled={passwordLoading}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition"
              >
                <Save size={19} />

                {passwordLoading
                  ? "Updating..."
                  : "Update Password"}
              </button>
            </form>
          </section>

          {/* APPEARANCE */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Appearance
            </h2>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="bg-purple-100 dark:bg-purple-500/10 p-3 rounded-xl">
                  {darkMode ? (
                    <Moon
                      size={24}
                      className="text-purple-600 dark:text-purple-400"
                    />
                  ) : (
                    <Sun
                      size={24}
                      className="text-yellow-600"
                    />
                  )}
                </div>

                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Dark mode
                  </p>

                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Switch between light and dark appearance.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleThemeChange}
                aria-pressed={darkMode}
                className={`relative w-14 h-8 rounded-full transition ${
                  darkMode
                    ? "bg-blue-600"
                    : "bg-gray-300"
                }`}
              >
                <span
                  className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow transition-transform ${
                    darkMode
                      ? "translate-x-6"
                      : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </section>

          {/* LOGOUT */}
          <section className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              Session
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Sign out of your CampusConnect AI account.
            </p>

            <button
              type="button"
              onClick={handleLogout}
              className="mt-6 w-full sm:w-auto flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition"
            >
              <LogOut size={19} />
              Logout
            </button>
          </section>
        </div>
      </div>
    </MainLayout>
  );
}
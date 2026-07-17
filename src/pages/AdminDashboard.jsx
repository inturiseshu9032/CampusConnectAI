import { useEffect, useMemo, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import supabase from "../lib/supabase";
import {
  Users,
  GraduationCap,
  UserCog,
  ShieldCheck,
  Search,
  RefreshCw,
} from "lucide-react";

export default function AdminDashboard() {
  const [profiles, setProfiles] = useState([]);
  const [currentUserId, setCurrentUserId] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const [loading, setLoading] = useState(true);
  const [updatingUserId, setUpdatingUserId] =
    useState("");

  const [successMessage, setSuccessMessage] =
    useState("");
  const [errorMessage, setErrorMessage] =
    useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers() {
    try {
      setLoading(true);
      setErrorMessage("");
      setSuccessMessage("");

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) {
        throw authError;
      }

      if (!user) {
        throw new Error(
          "User session not found. Please log in again."
        );
      }

      setCurrentUserId(user.id);

      const { data, error } = await supabase
        .from("profiles")
        .select(
          "id, full_name, email, department, semester, role, created_at"
        )
        .order("created_at", {
          ascending: false,
        });

      if (error) {
        throw error;
      }

      setProfiles(data || []);
    } catch (error) {
      console.error("Users Loading Error:", error);

      setErrorMessage(
        error.message || "Unable to load users."
      );
    } finally {
      setLoading(false);
    }
  }

  async function changeRole(user, newRole) {
    setSuccessMessage("");
    setErrorMessage("");

    if (user.role === newRole) {
      return;
    }

    if (
      user.id === currentUserId &&
      user.role === "admin" &&
      newRole !== "admin"
    ) {
      setErrorMessage(
        "You cannot remove your own admin role."
      );
      return;
    }

    const confirmChange = window.confirm(
      `Change ${user.full_name || "this user"} from ${
        user.role
      } to ${newRole}?`
    );

    if (!confirmChange) {
      return;
    }

    try {
      setUpdatingUserId(user.id);

      const { error } = await supabase
        .from("profiles")
        .update({
          role: newRole,
        })
        .eq("id", user.id);

      if (error) {
        throw error;
      }

      setProfiles((previousProfiles) =>
        previousProfiles.map((profile) =>
          profile.id === user.id
            ? {
                ...profile,
                role: newRole,
              }
            : profile
        )
      );

      setSuccessMessage(
        `${user.full_name || "User"} is now a ${newRole}.`
      );
    } catch (error) {
      console.error("Role Update Error:", error);

      setErrorMessage(
        error.message || "Unable to update user role."
      );
    } finally {
      setUpdatingUserId("");
    }
  }

  const filteredProfiles = useMemo(() => {
    const value = searchTerm.trim().toLowerCase();

    if (!value) {
      return profiles;
    }

    return profiles.filter((user) => {
      const searchableText = [
        user.full_name,
        user.email,
        user.department,
        user.semester,
        user.role,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(value);
    });
  }, [profiles, searchTerm]);

  const students = profiles.filter(
    (user) => user.role === "student"
  ).length;

  const faculty = profiles.filter(
    (user) => user.role === "faculty"
  ).length;

  const admins = profiles.filter(
    (user) => user.role === "admin"
  ).length;

  if (loading) {
    return (
      <MainLayout>
        <AdminLoader />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              🛡️ Admin Dashboard
            </h1>

            <p className="text-gray-500 mt-3">
              Manage CampusConnect AI users and roles.
            </p>
          </div>

          <button
            type="button"
            onClick={loadUsers}
            className="w-full md:w-auto flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition"
          >
            <RefreshCw size={19} />
            Refresh Users
          </button>
        </div>

        {/* SUCCESS MESSAGE */}
        {successMessage && (
          <div className="mb-6 bg-green-50 border border-green-200 text-green-700 rounded-xl p-4">
            {successMessage}
          </div>
        )}

        {/* ERROR MESSAGE */}
        {errorMessage && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
            {errorMessage}
          </div>
        )}

        {/* STATISTICS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AdminCard
            title="Total Users"
            value={profiles.length}
            icon={Users}
          />

          <AdminCard
            title="Students"
            value={students}
            icon={GraduationCap}
          />

          <AdminCard
            title="Faculty"
            value={faculty}
            icon={UserCog}
          />

          <AdminCard
            title="Admins"
            value={admins}
            icon={ShieldCheck}
          />
        </div>

        {/* USER MANAGEMENT */}
        <section className="bg-white rounded-2xl shadow-lg mt-10 overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                User Management
              </h2>

              <p className="text-gray-500 mt-1">
                Showing {filteredProfiles.length} of{" "}
                {profiles.length} users.
              </p>
            </div>

            <div className="relative w-full lg:w-96">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="search"
                value={searchTerm}
                onChange={(event) =>
                  setSearchTerm(event.target.value)
                }
                placeholder="Search name, email, role..."
                className="w-full border border-gray-300 rounded-xl pl-12 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {filteredProfiles.length === 0 ? (
            <div className="p-12 text-center">
              <Users
                size={45}
                className="mx-auto text-gray-300"
              />

              <h3 className="text-xl font-bold text-gray-800 mt-4">
                No users found
              </h3>

              <p className="text-gray-500 mt-2">
                Try searching with another name, email or role.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px]">
                <thead className="bg-slate-900 text-white">
                  <tr>
                    <th className="p-4 text-left">
                      User
                    </th>

                    <th className="p-4 text-left">
                      Department
                    </th>

                    <th className="p-4 text-left">
                      Semester
                    </th>

                    <th className="p-4 text-left">
                      Role
                    </th>

                    <th className="p-4 text-left">
                      Change Role
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProfiles.map((user) => {
                    const isCurrentUser =
                      user.id === currentUserId;

                    const isUpdating =
                      updatingUserId === user.id;

                    return (
                      <tr
                        key={user.id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition"
                      >
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <UserAvatar
                              name={user.full_name}
                            />

                            <div>
                              <div className="flex items-center gap-2">
                                <p className="font-bold text-gray-900">
                                  {user.full_name || "User"}
                                </p>

                                {isCurrentUser && (
                                  <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded-full">
                                    You
                                  </span>
                                )}
                              </div>

                              <p className="text-sm text-gray-500 mt-1">
                                {user.email ||
                                  "Email unavailable"}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="p-4 text-gray-700">
                          {user.department || "-"}
                        </td>

                        <td className="p-4 text-gray-700">
                          {user.role === "student"
                            ? user.semester || "-"
                            : "-"}
                        </td>

                        <td className="p-4">
                          <RoleBadge role={user.role} />
                        </td>

                        <td className="p-4">
                          <select
                            value={user.role}
                            disabled={isUpdating}
                            onChange={(event) =>
                              changeRole(
                                user,
                                event.target.value
                              )
                            }
                            className="border border-gray-300 px-3 py-2 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            <option value="student">
                              Student
                            </option>

                            <option value="faculty">
                              Faculty
                            </option>

                            <option value="admin">
                              Admin
                            </option>
                          </select>

                          {isUpdating && (
                            <p className="text-sm text-blue-600 mt-2">
                              Updating...
                            </p>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </MainLayout>
  );
}

function AdminCard({
  title,
  value,
  icon: Icon,
}) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition duration-300">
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

function RoleBadge({ role }) {
  const roleClass =
    role === "admin"
      ? "bg-purple-100 text-purple-700"
      : role === "faculty"
      ? "bg-blue-100 text-blue-700"
      : "bg-green-100 text-green-700";

  return (
    <span
      className={`inline-flex px-3 py-1 rounded-full text-sm font-semibold capitalize ${roleClass}`}
    >
      {role || "student"}
    </span>
  );
}

function UserAvatar({ name }) {
  const firstLetter =
    name?.trim()?.charAt(0)?.toUpperCase() || "U";

  return (
    <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold shrink-0">
      {firstLetter}
    </div>
  );
}

function AdminLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />

      <p className="text-gray-500 mt-4">
        Loading users...
      </p>
    </div>
  );
}
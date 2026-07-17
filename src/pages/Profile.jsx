import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import supabase from "../lib/supabase";
import { User, Mail, Phone, GraduationCap } from "lucide-react";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (error) {
      console.error("Profile Error:", error);
      setLoading(false);
      return;
    }

    setProfile({
      ...data,
      email: user.email,
    });

    setLoading(false);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function updateProfile() {
    setSaving(true);

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profile.full_name,
        phone: profile.phone,
        bio: profile.bio,
        department: profile.department,
        semester: profile.semester,
        roll_number: profile.roll_number,
        designation: profile.designation,
      })
      .eq("id", profile.id);

    setSaving(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Profile updated successfully ✅");

    loadProfile();
  }

  if (loading) {
    return (
      <MainLayout>
        <p className="text-xl">Loading profile...</p>
      </MainLayout>
    );
  }

  if (!profile) {
    return (
      <MainLayout>
        <p>Profile not found.</p>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold mb-8">
          👤 My Profile
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="bg-slate-900 text-white rounded-2xl p-8 shadow-lg">

            <div className="w-28 h-28 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
              <User size={55} />
            </div>

            <h2 className="text-2xl font-bold text-center mt-6">
              {profile.full_name || "User"}
            </h2>

            <p className="text-blue-400 text-center mt-2 capitalize">
              {profile.role}
            </p>

            <div className="mt-8 space-y-5">

              <div className="flex gap-3 items-center">
                <Mail size={20} />

                <span className="text-gray-300 break-all">
                  {profile.email}
                </span>
              </div>

              <div className="flex gap-3 items-center">
                <Phone size={20} />

                <span className="text-gray-300">
                  {profile.phone || "Phone not added"}
                </span>
              </div>

              <div className="flex gap-3 items-center">
                <GraduationCap size={20} />

                <span className="text-gray-300">
                  {profile.role === "student"
                    ? `${profile.department || "Department"} • Semester ${
                        profile.semester || "-"
                      }`
                    : profile.designation || "Faculty"}
                </span>
              </div>

            </div>

          </div>

          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8">

            <h2 className="text-2xl font-bold mb-6">
              Profile Information
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

              <ProfileInput
                label="Full Name"
                name="full_name"
                value={profile.full_name || ""}
                onChange={handleChange}
              />

              <ProfileInput
                label="Email"
                value={profile.email || ""}
                disabled
              />

              <ProfileInput
                label="Phone"
                name="phone"
                value={profile.phone || ""}
                onChange={handleChange}
              />

              {profile.role === "student" && (
                <>
                  <ProfileInput
                    label="Roll Number"
                    name="roll_number"
                    value={profile.roll_number || ""}
                    onChange={handleChange}
                  />

                  <ProfileInput
                    label="Department"
                    name="department"
                    value={profile.department || ""}
                    onChange={handleChange}
                  />

                  <ProfileInput
                    label="Semester"
                    name="semester"
                    value={profile.semester || ""}
                    onChange={handleChange}
                  />
                </>
              )}

              {profile.role === "faculty" && (
                <ProfileInput
                  label="Designation"
                  name="designation"
                  value={profile.designation || ""}
                  onChange={handleChange}
                />
              )}

            </div>

            <div className="mt-6">

              <label className="block font-semibold mb-2">
                Bio
              </label>

              <textarea
                name="bio"
                value={profile.bio || ""}
                onChange={handleChange}
                rows="5"
                placeholder="Tell us about yourself..."
                className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />

            </div>

            <button
              onClick={updateProfile}
              disabled={saving}
              className="mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-8 py-3 rounded-xl"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

          </div>

        </div>

      </div>
    </MainLayout>
  );
}

function ProfileInput({
  label,
  name,
  value,
  onChange,
  disabled = false,
}) {
  return (
    <div>
      <label className="block font-semibold mb-2">
        {label}
      </label>

      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:text-gray-500"
      />
    </div>
  );
}
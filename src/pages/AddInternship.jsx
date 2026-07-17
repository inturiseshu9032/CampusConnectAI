import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import supabase from "../lib/supabase";

export default function AddInternship() {
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  const [company, setCompany] = useState("");
  const [internshipRole, setInternshipRole] = useState("");
  const [location, setLocation] = useState("");
  const [stipend, setStipend] = useState("");
  const [internshipType, setInternshipType] = useState("");
  const [description, setDescription] = useState("");
  const [applyLink, setApplyLink] = useState("");
  const [deadline, setDeadline] = useState("");

  useEffect(() => {
    checkUserRole();
  }, []);

  async function checkUserRole() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (error) {
      console.error("Role error:", error);
      setLoading(false);
      return;
    }

    setRole(data.role);
    setLoading(false);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (role !== "faculty") {
      alert("Only faculty can add internships");
      return;
    }

    if (
      !company ||
      !internshipRole ||
      !location ||
      !internshipType ||
      !applyLink
    ) {
      alert("Please fill all required fields");
      return;
    }

    const { error } = await supabase
      .from("internships")
      .insert({
        company,
        role: internshipRole,
        location,
        stipend,
        internship_type: internshipType,
        description,
        apply_link: applyLink,
        deadline: deadline || null,
      });

    if (error) {
      alert(error.message);
      return;
    }

    alert("Internship added successfully!");

    setCompany("");
    setInternshipRole("");
    setLocation("");
    setStipend("");
    setInternshipType("");
    setDescription("");
    setApplyLink("");
    setDeadline("");
  }

  if (loading) {
    return (
      <MainLayout>
        <h1 className="text-2xl font-bold">
          Loading...
        </h1>
      </MainLayout>
    );
  }

  if (role !== "faculty") {
    return (
      <MainLayout>
        <div className="flex items-center justify-center min-h-[70vh]">
          <div className="bg-white p-10 rounded-2xl shadow-lg text-center">
            <h1 className="text-5xl mb-4">🔒</h1>

            <h2 className="text-3xl font-bold text-red-600">
              Access Denied
            </h2>

            <p className="text-gray-600 mt-4">
              Only faculty members can add internships.
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          💼 Add Internship
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-2xl shadow-lg space-y-5"
        >
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Internship Role"
            value={internshipRole}
            onChange={(e) => setInternshipRole(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Stipend"
            value={stipend}
            onChange={(e) => setStipend(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <select
            value={internshipType}
            onChange={(e) => setInternshipType(e.target.value)}
            className="w-full border p-3 rounded-lg"
          >
            <option value="">Select Internship Type</option>
            <option value="Remote">Remote</option>
            <option value="Onsite">Onsite</option>
            <option value="Hybrid">Hybrid</option>
          </select>

          <textarea
            placeholder="Internship Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border p-3 rounded-lg"
            rows="4"
          />

          <input
            type="url"
            placeholder="Apply Link"
            value={applyLink}
            onChange={(e) => setApplyLink(e.target.value)}
            className="w-full border p-3 rounded-lg"
          />

          <div>
            <label className="block text-gray-600 mb-2">
              Application Deadline
            </label>

            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full border p-3 rounded-lg"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
          >
            Add Internship
          </button>
        </form>
      </div>
    </MainLayout>
  );
}
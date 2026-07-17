import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import InternshipCard from "../components/InternshipCard";
import InternshipFilters from "../components/InternshipFilters";
import supabase from "../lib/supabase";

export default function Internships() {
  const [internships, setInternships] = useState([]);
  const [role, setRole] = useState("");

  const [search, setSearch] = useState("");
  const [company, setCompany] = useState("");
  const [type, setType] = useState("");

  useEffect(() => {
    fetchInternships();
    getUserRole();
  }, []);

  async function getUserRole() {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      console.error("User error:", userError);
      return;
    }

    const { data, error } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (error) {
      console.error("Role error:", error);
      return;
    }

    const userRole =
      data?.role?.trim().toLowerCase() || "";

    console.log("INTERNSHIP USER ROLE:", userRole);

    setRole(userRole);
  }

  async function fetchInternships() {
    const { data, error } = await supabase
      .from("internships")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

    if (error) {
      console.error("Internship fetch error:", error);
      return;
    }

    setInternships(data || []);
  }

  async function deleteInternship(id) {
    if (role !== "faculty") {
      alert("Only faculty can delete internships.");
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this internship?"
    );

    if (!confirmDelete) return;

    const { error } = await supabase
      .from("internships")
      .delete()
      .eq("id", id);

    if (error) {
      console.error("Delete error:", error);
      alert(error.message);
      return;
    }

    setInternships((currentInternships) =>
      currentInternships.filter(
        (internship) => internship.id !== id
      )
    );

    alert("Internship deleted successfully.");
  }

  const filtered = internships.filter((job) => {
    const searchValue = search.toLowerCase();

    const matchSearch =
      job.company
        ?.toLowerCase()
        .includes(searchValue) ||
      job.role
        ?.toLowerCase()
        .includes(searchValue);

    const matchCompany =
      company === "" ||
      job.company === company;

    const matchType =
      type === "" ||
      job.internship_type === type;

    return (
      matchSearch &&
      matchCompany &&
      matchType
    );
  });

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <h1 className="text-4xl font-bold">
            💼 Internship Portal
          </h1>

          <p className="text-gray-500 mt-2">
            Explore internship opportunities and build your career.
          </p>
        </div>

        <InternshipFilters
          search={search}
          setSearch={setSearch}
          company={company}
          setCompany={setCompany}
          type={type}
          setType={setType}
        />

        <div className="grid lg:grid-cols-2 gap-6">
          {filtered.map((job) => (
            <InternshipCard
              key={job.id}
              job={job}
              role={role}
              onDelete={
                role === "faculty"
                  ? deleteInternship
                  : undefined
              }
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center mt-20 text-gray-500 text-xl">
            No internships found.
          </div>
        )}

      </div>
    </MainLayout>
  );
}
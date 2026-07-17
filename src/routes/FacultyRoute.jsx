import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import supabase from "../lib/supabase";

export default function FacultyRoute({ children }) {
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkFaculty();
  }, []);

  async function checkFaculty() {
    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      console.log("AUTH USER:", user);

      if (userError || !user) {
        console.error("USER ERROR:", userError);
        setRole("unauthenticated");
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("id, email, role")
        .eq("id", user.id)
        .single();

      console.log("PROFILE DATA:", data);
      console.log("PROFILE ERROR:", error);

      if (error) {
        setRole("error");
        return;
      }

      const userRole = data?.role
        ?.trim()
        .toLowerCase();

      console.log("FINAL ROLE:", userRole);

      setRole(userRole || "unknown");
    } catch (error) {
      console.error("FACULTY CHECK ERROR:", error);

      setRole("error");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold">
          Checking faculty access...
        </h1>
      </div>
    );
  }

  if (role !== "faculty") {
    console.log(
      "ACCESS DENIED. CURRENT ROLE:",
      role
    );

    return <Navigate to="/dashboard" replace />;
  }

  return children;
}
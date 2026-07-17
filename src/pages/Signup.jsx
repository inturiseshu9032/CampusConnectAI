import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import supabase from "../lib/supabase";

export default function Signup() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [role, setRole] = useState("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup(e) {
    e.preventDefault();

    if (
      !fullName ||
      !department ||
      !semester ||
      !role ||
      !email ||
      !password
    ) {
      alert("Please fill all fields");
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      alert(error.message);
      return;
    }

    if (!data.user) {
      alert("User creation failed");
      return;
    }

    const { error: profileError } = await supabase
      .from("profiles")
      .insert({
        id: data.user.id,
        full_name: fullName,
        email: email,
        department: department,
        semester: semester,
        role: role,
      });

    if (profileError) {
      alert(profileError.message);
      return;
    }

    alert(`Account created as ${role}`);

    navigate("/login");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 py-10">

      <form
        onSubmit={handleSignup}
        className="bg-slate-900 p-8 rounded-xl w-96 shadow-lg"
      >

        <h1 className="text-3xl text-white font-bold mb-6 text-center">
          Create Account
        </h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full mb-4 p-3 rounded bg-slate-800 text-white"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <select
          className="w-full mb-4 p-3 rounded bg-slate-800 text-white"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">Select Department</option>
          <option value="CSE">CSE</option>
          <option value="CSM">CSM</option>
          <option value="AIML">AIML</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
        </select>

        <select
          className="w-full mb-4 p-3 rounded bg-slate-800 text-white"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
        >
          <option value="">Select Semester</option>
          <option value="1">Semester 1</option>
          <option value="2">Semester 2</option>
          <option value="3">Semester 3</option>
          <option value="4">Semester 4</option>
          <option value="5">Semester 5</option>
          <option value="6">Semester 6</option>
          <option value="7">Semester 7</option>
          <option value="8">Semester 8</option>
        </select>

        {/* ROLE SELECTION */}

        <div className="mb-4">
          <p className="text-gray-300 mb-2">
            Select Account Type
          </p>

          <div className="grid grid-cols-2 gap-3">

            <button
              type="button"
              onClick={() => setRole("student")}
              className={`p-3 rounded-lg ${
                role === "student"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-800 text-gray-300"
              }`}
            >
              🎓 Student
            </button>

            <button
              type="button"
              onClick={() => setRole("faculty")}
              className={`p-3 rounded-lg ${
                role === "faculty"
                  ? "bg-green-600 text-white"
                  : "bg-slate-800 text-gray-300"
              }`}
            >
              👨‍🏫 Faculty
            </button>

          </div>
        </div>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 rounded bg-slate-800 text-white"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 p-3 rounded bg-slate-800 text-white"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded"
        >
          Sign Up
        </button>

        <p className="text-gray-400 mt-6 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400">
            Login
          </Link>
        </p>

      </form>

    </div>
  );
}
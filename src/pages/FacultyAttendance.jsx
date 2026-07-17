import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import supabase from "../lib/supabase";

export default function FacultyAttendance() {
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const [subject, setSubject] = useState("");

  const [attendanceDate, setAttendanceDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [loading, setLoading] = useState(false);

  async function loadStudents() {
    if (
      !department ||
      !semester ||
      !subject ||
      !attendanceDate
    ) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    const { data: studentData, error: studentError } =
      await supabase
        .from("profiles")
        .select("id, full_name, email")
        .eq("role", "student")
        .eq("department", department)
        .eq("semester", semester);

    if (studentError) {
      alert(studentError.message);
      setLoading(false);
      return;
    }

    const { data: existingAttendance, error } =
      await supabase
        .from("attendance_records")
        .select("student_id, status")
        .eq("department", department)
        .eq("semester", semester)
        .eq("subject", subject)
        .eq("attendance_date", attendanceDate);

    if (error) {
      alert(error.message);
      setLoading(false);
      return;
    }

    const attendanceMap = {};

    studentData?.forEach((student) => {
      const existing = existingAttendance?.find(
        (record) =>
          record.student_id === student.id
      );

      attendanceMap[student.id] =
        existing?.status || "present";
    });

    setStudents(studentData || []);
    setAttendance(attendanceMap);

    setLoading(false);
  }

  function changeAttendance(studentId, status) {
    setAttendance((previous) => ({
      ...previous,
      [studentId]: status,
    }));
  }

  async function saveAttendance() {
    if (students.length === 0) {
      alert("No students loaded");
      return;
    }

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Please login again");
      return;
    }

    const records = students.map((student) => ({
      student_id: student.id,
      subject: subject.trim(),
      department,
      semester,
      attendance_date: attendanceDate,
      status: attendance[student.id],
      marked_by: user.id,
    }));

    const { error } = await supabase
      .from("attendance_records")
      .upsert(records, {
        onConflict:
          "student_id,subject,attendance_date",
      });

    if (error) {
      console.error(error);
      alert(error.message);
      return;
    }

    alert("Attendance saved successfully ✅");

    await loadStudents();
  }

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold mb-2">
          📝 Mark Attendance
        </h1>

        <p className="text-gray-500 mb-8">
          Select class details and mark student attendance
        </p>

        <div className="bg-white p-6 rounded-2xl shadow-lg">

          <div className="grid md:grid-cols-5 gap-4">

            <select
              value={department}
              onChange={(e) =>
                setDepartment(e.target.value)
              }
              className="border p-3 rounded-lg"
            >
              <option value="">
                Department
              </option>

              <option value="CSE">CSE</option>
              <option value="CSM">CSM</option>
              <option value="AIML">AIML</option>
              <option value="IT">IT</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
            </select>

            <select
              value={semester}
              onChange={(e) =>
                setSemester(e.target.value)
              }
              className="border p-3 rounded-lg"
            >
              <option value="">
                Semester
              </option>

              {[1, 2, 3, 4, 5, 6, 7, 8].map(
                (sem) => (
                  <option
                    key={sem}
                    value={sem}
                  >
                    Semester {sem}
                  </option>
                )
              )}

            </select>

            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={(e) =>
                setSubject(e.target.value)
              }
              className="border p-3 rounded-lg"
            />

            <input
              type="date"
              value={attendanceDate}
              onChange={(e) =>
                setAttendanceDate(e.target.value)
              }
              className="border p-3 rounded-lg"
            />

            <button
              onClick={loadStudents}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
            >
              {loading
                ? "Loading..."
                : "Load Students"}
            </button>

          </div>

        </div>

        {students.length > 0 && (
          <div className="bg-white rounded-2xl shadow-lg mt-8 overflow-hidden">

            <div className="p-6 border-b">
              <h2 className="text-xl font-bold">
                {subject}
              </h2>

              <p className="text-gray-500">
                {department} • Semester {semester} •{" "}
                {attendanceDate}
              </p>
            </div>

            <table className="w-full">

              <thead className="bg-slate-900 text-white">
                <tr>
                  <th className="p-4 text-left">
                    Student
                  </th>

                  <th className="p-4">
                    Present
                  </th>

                  <th className="p-4">
                    Absent
                  </th>
                </tr>
              </thead>

              <tbody>

                {students.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-4">
                      <p className="font-bold">
                        {student.full_name ||
                          "Student"}
                      </p>

                      <p className="text-gray-500 text-sm">
                        {student.email}
                      </p>
                    </td>

                    <td className="text-center">

                      <input
                        type="radio"
                        name={`attendance-${student.id}`}
                        checked={
                          attendance[student.id] ===
                          "present"
                        }
                        onChange={() =>
                          changeAttendance(
                            student.id,
                            "present"
                          )
                        }
                      />

                    </td>

                    <td className="text-center">

                      <input
                        type="radio"
                        name={`attendance-${student.id}`}
                        checked={
                          attendance[student.id] ===
                          "absent"
                        }
                        onChange={() =>
                          changeAttendance(
                            student.id,
                            "absent"
                          )
                        }
                      />

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

            <div className="p-6">

              <button
                onClick={saveAttendance}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg"
              >
                Save Attendance
              </button>

            </div>

          </div>
        )}

      </div>
    </MainLayout>
  );
}
import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import supabase from "../lib/supabase";

export default function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAttendance();
  }, []);

  async function fetchAttendance() {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from("attendance_records")
      .select("*")
      .eq("student_id", user.id)
      .order("attendance_date", { ascending: false });

    if (error) {
      console.error("Attendance Error:", error);
      setLoading(false);
      return;
    }

    setAttendance(data || []);
    setLoading(false);
  }

  function calculateSubjectAttendance() {
    const subjects = {};

    attendance.forEach((record) => {
      if (!subjects[record.subject]) {
        subjects[record.subject] = {
          subject: record.subject,
          present: 0,
          total: 0,
        };
      }

      subjects[record.subject].total += 1;

      if (record.status === "present") {
        subjects[record.subject].present += 1;
      }
    });

    return Object.values(subjects);
  }

  const subjectAttendance = calculateSubjectAttendance();

  function calculateOverallAttendance() {
    if (attendance.length === 0) return 0;

    const presentClasses = attendance.filter(
      (record) => record.status === "present"
    ).length;

    return (
      (presentClasses / attendance.length) *
      100
    ).toFixed(1);
  }

  const overallAttendance = calculateOverallAttendance();

  if (loading) {
    return (
      <MainLayout>
        <p className="text-xl">
          Loading attendance...
        </p>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto">

        <div className="mb-10">
          <h1 className="text-4xl font-bold">
            📊 My Attendance
          </h1>

          <p className="text-gray-500 mt-3">
            View your subject-wise attendance
          </p>
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-8 shadow-lg mb-10">

          <p className="text-lg">
            Overall Attendance
          </p>

          <h2 className="text-6xl font-bold mt-3">
            {overallAttendance}%
          </h2>

          <p className="mt-4">
            {Number(overallAttendance) >= 75
              ? "✅ Good attendance"
              : "⚠️ Attendance below 75%"}
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

          {subjectAttendance.map((item) => {
            const percentage =
              item.total === 0
                ? 0
                : (
                    (item.present / item.total) *
                    100
                  ).toFixed(1);

            return (
              <div
                key={item.subject}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
              >
                <h2 className="text-2xl font-bold text-blue-600">
                  {item.subject}
                </h2>

                <div className="mt-6">

                  <div className="flex justify-between">
                    <span className="text-gray-500">
                      Classes Attended
                    </span>

                    <span className="font-bold">
                      {item.present} / {item.total}
                    </span>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-3 mt-4">

                    <div
                      className={`h-3 rounded-full ${
                        Number(percentage) >= 75
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                      style={{
                        width: `${percentage}%`,
                      }}
                    />

                  </div>

                  <h3
                    className={`text-3xl font-bold mt-5 ${
                      Number(percentage) >= 75
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {percentage}%
                  </h3>

                  {Number(percentage) < 75 && (
                    <p className="text-red-500 mt-3">
                      ⚠️ Attendance shortage
                    </p>
                  )}

                </div>

              </div>
            );
          })}

        </div>

        {attendance.length === 0 && (
          <div className="bg-white rounded-2xl shadow p-10 text-center mt-10">

            <h2 className="text-2xl font-bold">
              No Attendance Available
            </h2>

            <p className="text-gray-500 mt-3">
              Attendance has not been marked by faculty yet.
            </p>

          </div>
        )}

      </div>
    </MainLayout>
  );
}
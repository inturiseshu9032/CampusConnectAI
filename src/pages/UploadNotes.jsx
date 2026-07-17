import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import supabase from "../lib/supabase";

export default function UploadNotes() {
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [file, setFile] = useState(null);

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
      console.error(error);
      setLoading(false);
      return;
    }

    setRole(data.role);
    setLoading(false);
  }

  async function handleUpload(e) {
    e.preventDefault();

    if (role !== "faculty") {
      alert("Only faculty can upload notes");
      return;
    }

    if (!title || !subject || !file) {
      alert("Please fill all fields");
      return;
    }

    const safeFileName = file.name
      .replace(/\s+/g, "-")
      .replace(/[()]/g, "")
      .replace(/[^a-zA-Z0-9._-]/g, "");

    const fileName = `${Date.now()}-${safeFileName}`;

    const { error: uploadError } = await supabase.storage
      .from("notes")
      .upload(fileName, file);

    if (uploadError) {
      alert(uploadError.message);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("notes")
      .getPublicUrl(fileName);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { error: insertError } = await supabase
      .from("notes")
      .insert({
        title,
        subject,
        file_url: urlData.publicUrl,
        file_path: fileName,
        uploaded_by: user.id,
      });

    if (insertError) {
      alert(insertError.message);
      return;
    }

    alert("Notes uploaded successfully");

    setTitle("");
    setSubject("");
    setFile(null);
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
            <h1 className="text-4xl mb-4">🔒</h1>

            <h2 className="text-3xl font-bold text-red-600">
              Access Denied
            </h2>

            <p className="text-gray-600 mt-4">
              Only faculty members can upload notes.
            </p>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          📤 Upload Notes
        </h1>

        <form
          onSubmit={handleUpload}
          className="bg-white p-8 rounded-2xl shadow-lg"
        >
          <input
            type="text"
            placeholder="Notes Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border p-3 rounded-lg mb-4"
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border p-3 rounded-lg mb-4"
          />

          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
            className="w-full border p-3 rounded-lg mb-6"
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
          >
            Upload Notes
          </button>
        </form>
      </div>
    </MainLayout>
  );
}
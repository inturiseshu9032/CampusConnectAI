import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import supabase from "../lib/supabase";
import { Search, Eye, Trash2, FileText } from "lucide-react";

export default function Notes() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      return;
    }

    setNotes(data || []);
  }

  async function deleteNote(note) {
    const confirmDelete = window.confirm(
      `Delete "${note.title}"?`
    );

    if (!confirmDelete) return;

    const filePath = decodeURIComponent(
      note.file_url.split("/notes/")[1]
    );

    await supabase.storage
      .from("notes")
      .remove([filePath]);

    const { error } = await supabase
      .from("notes")
      .delete()
      .eq("id", note.id);

    if (error) {
      alert(error.message);
      return;
    }

    fetchNotes();
  }

  const filteredNotes = notes.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>

      {/* Header */}
      <div className="flex justify-between items-center mb-8">

        <div>
          <h1 className="text-4xl font-bold text-slate-800">
            📚 My Notes
          </h1>

          <p className="text-gray-500 mt-2">
            Manage all your uploaded study materials.
          </p>
        </div>

      </div>

      {/* Search */}
      <div className="relative max-w-lg mb-8">

        <Search
          size={20}
          className="absolute left-4 top-3.5 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search by title or subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-3 rounded-xl border bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      {/* Notes */}
      {filteredNotes.length === 0 ? (
        <div className="bg-white rounded-2xl shadow p-12 text-center">

          <FileText
            size={60}
            className="mx-auto text-gray-400 mb-4"
          />

          <h2 className="text-2xl font-bold text-slate-700">
            No Notes Found
          </h2>

          <p className="text-gray-500 mt-2">
            Upload your first PDF to get started.
          </p>

        </div>
      ) : (
        <div className="grid gap-6">

          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white rounded-2xl shadow hover:shadow-lg transition p-6 flex justify-between items-center"
            >
              <div>

                <h2 className="text-2xl font-semibold text-slate-800">
                  {note.title}
                </h2>

                <p className="text-blue-600 mt-1">
                  {note.subject}
                </p>

                <p className="text-gray-500 text-sm mt-3">
                  Uploaded on{" "}
                  {new Date(note.created_at).toLocaleString()}
                </p>

              </div>

              <div className="flex gap-3">

                <a
                  href={note.file_url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
                >
                  <Eye size={18} />
                  View
                </a>

                <button
                  onClick={() => deleteNote(note)}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-xl"
                >
                  <Trash2 size={18} />
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>
      )}

    </MainLayout>
  );
}
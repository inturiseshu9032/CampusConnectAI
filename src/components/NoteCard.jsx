export default function NoteCard({ note }) {
  return (
    <div className="bg-white shadow rounded-xl p-6 flex justify-between items-center">

      <div>
        <h2 className="text-xl font-bold">
          {note.title}
        </h2>

        <p className="text-gray-500">
          {note.subject}
        </p>
      </div>

      <a
        href={note.file_url}
        target="_blank"
        rel="noreferrer"
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        View PDF
      </a>

    </div>
  );
}
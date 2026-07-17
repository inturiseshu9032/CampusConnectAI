import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white px-6">
      <div className="text-center">
        <h1 className="text-8xl font-bold text-blue-500">
          404
        </h1>

        <h2 className="text-3xl font-bold mt-5">
          Page not found
        </h2>

        <p className="text-slate-400 mt-3">
          The page you requested does not exist.
        </p>

        <Link
          to="/dashboard"
          className="inline-block mt-7 bg-blue-600 px-6 py-3 rounded-xl"
        >
          Back to Dashboard
        </Link>
      </div>
    </div>
  );
}
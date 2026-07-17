import { useState } from "react";
import { Menu, X } from "lucide-react";
import Sidebar from "../components/Sidebar";

export default function MainLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-72 transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <Sidebar
          onNavigate={() => setSidebarOpen(false)}
        />
      </div>

      {/* Main content */}
      <div className="min-h-screen lg:ml-72">
        {/* Mobile header */}
        <header className="sticky top-0 z-20 flex items-center justify-between bg-white border-b px-4 py-4 shadow-sm lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="rounded-lg p-2 hover:bg-gray-100"
            aria-label="Open sidebar"
          >
            <Menu size={26} />
          </button>

          <h1 className="font-bold text-lg text-gray-900">
            CampusConnect AI
          </h1>

          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className={`rounded-lg p-2 ${
              sidebarOpen
                ? "visible"
                : "invisible"
            }`}
            aria-label="Close sidebar"
          >
            <X size={24} />
          </button>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
import { useEffect, useState } from "react";
import supabase from "../lib/supabase";

export default function Navbar() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function getUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      setUser(user);
    }

    getUser();
  }, []);

  return (
    <header className="bg-white shadow-sm px-8 py-5 flex justify-between items-center">

      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          CampusConnect AI
        </h1>

        <p className="text-gray-500">
          Student Dashboard
        </p>
      </div>

      <div className="text-right">
        <p className="font-semibold text-slate-700">
          {user?.email}
        </p>

        <p className="text-sm text-gray-500">
          Logged In
        </p>
      </div>

    </header>
  );
}
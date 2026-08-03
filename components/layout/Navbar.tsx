"use client";

import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const { user } = useAuth();

  const today = new Date().toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
    }
  );

  return (
    <header className="border-b bg-white px-8 py-5">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-2xl font-bold">

            Welcome,

            {" "}

            {user?.name}

            👋

          </h2>

          <p className="text-gray-500">

            {today}

          </p>

        </div>

      </div>

    </header>
  );
}
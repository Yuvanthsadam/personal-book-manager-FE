"use client";

import { useAuth } from "@/context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="flex h-screen items-center justify-center">

      <div>

        <h1 className="text-4xl font-bold">

          Welcome

        </h1>

        <p className="mt-3">

          {user?.name}

        </p>

      </div>

    </div>
  );
}
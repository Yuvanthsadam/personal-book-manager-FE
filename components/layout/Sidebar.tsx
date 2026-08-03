"use client";

import Link from "next/link";

import {
  BookOpen,
  LayoutDashboard,
  LogOut,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="hidden w-72 border-r bg-white lg:flex lg:flex-col">

      <div className="border-b p-6">

        <h1 className="text-2xl font-bold">

          📚 Book Manager

        </h1>

      </div>

      <nav className="flex-1 p-5">

        <Link
          href="/dashboard"
          className="mb-3 flex items-center gap-3 rounded-lg p-3 hover:bg-indigo-50"
        >
          <LayoutDashboard size={20} />

          Dashboard
        </Link>

        <Link
          href="/dashboard/books"
          className="mb-3 flex items-center gap-3 rounded-lg p-3 hover:bg-indigo-50"
        >
          <BookOpen size={20} />

          My Books
        </Link>

      </nav>

      <button
        onClick={logout}
        className="m-5 flex items-center gap-3 rounded-lg bg-red-500 p-3 text-white"
      >
        <LogOut size={18} />

        Logout
      </button>

    </aside>
  );
}
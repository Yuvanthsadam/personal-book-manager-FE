"use client";

import { BookOpen, CheckCircle, Clock3, Library } from "lucide-react";
import StatsCard from "./StatsCard";
import { useBooks } from "@/hooks/useBooks";
import Spinner from "@/components/ui/Spinner"; // or your loading component

export default function StatsSection() {
  // 1. Fetch books data using the custom TanStack Query hook
  const { data: books = [], isLoading, isError } = useBooks();

  // 2. Handle loading state
  if (isLoading) {
    return (
      <div className="flex h-32 items-center justify-center">
        <Spinner size={32} />
      </div>
    );
  }

  // 3. Handle error state
  if (isError) {
    return (
      <div className="text-red-500 font-medium">
        Failed to load statistics.
      </div>
    );
  }

  // 4. Dynamically calculate counts based on the fetched array
  const totalBooks = books.length;
  const reading = books.filter((b) => b.status === "Reading").length;
  const completed = books.filter((b) => b.status === "Completed").length;
  const wantToRead = books.filter((b) => b.status === "Want to Read").length;

  // 5. Build dynamic stats list
  const stats = [
    {
      title: "Total Books",
      value: totalBooks,
      icon: Library,
      color: "bg-indigo-600",
    },
    {
      title: "Reading",
      value: reading,
      icon: BookOpen,
      color: "bg-blue-600",
    },
    {
      title: "Completed",
      value: completed,
      icon: CheckCircle,
      color: "bg-green-600",
    },
    {
      title: "Want To Read",
      value: wantToRead,
      icon: Clock3,
      color: "bg-yellow-500",
    },
  ];

  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <StatsCard key={item.title} {...item} />
      ))}
    </section>
  );
}
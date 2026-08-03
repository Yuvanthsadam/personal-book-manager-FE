"use client";

import {
  BookOpen,
  CheckCircle,
  Clock3,
  Library,
} from "lucide-react";

import StatsCard from "./StatsCard";

const stats = [
  {
    title: "Total Books",
    value: 0,
    icon: Library,
    color: "bg-indigo-600",
  },

  {
    title: "Reading",
    value: 0,
    icon: BookOpen,
    color: "bg-blue-600",
  },

  {
    title: "Completed",
    value: 0,
    icon: CheckCircle,
    color: "bg-green-600",
  },

  {
    title: "Want To Read",
    value: 0,
    icon: Clock3,
    color: "bg-yellow-500",
  },
];

export default function StatsSection() {
  return (
    <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {stats.map((item) => (
        <StatsCard
          key={item.title}
          {...item}
        />
      ))}

    </section>
  );
}
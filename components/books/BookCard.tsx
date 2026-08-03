"use client";

import { Pencil, Trash2 } from "lucide-react";

import { Book } from "@/types/book";

import StatusBadge from "./StatusBadge";

interface Props {
  book: Book;

  onEdit: (book: Book) => void;

  onDelete: (id: string) => void;
}

export default function BookCard({
  book,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="rounded-xl bg-white p-6 shadow transition hover:shadow-lg">

      <div className="flex items-start justify-between">

        <div>

          <h2 className="text-xl font-bold">

            {book.title}

          </h2>

          <p className="mt-1 text-gray-500">

            {book.author}

          </p>

        </div>

        <StatusBadge
          status={book.status}
        />

      </div>

      <div className="mt-5 flex flex-wrap gap-2">

        {book.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-indigo-100 px-3 py-1 text-xs text-indigo-700"
          >
            #{tag}
          </span>
        ))}

      </div>

      <div className="mt-6 flex justify-end gap-3">

        <button
          onClick={() => onEdit(book)}
          className="rounded-lg bg-indigo-100 p-2 hover:bg-indigo-200"
        >
          <Pencil size={18} />
        </button>

        <button
          onClick={() =>
            onDelete(book._id)
          }
          className="rounded-lg bg-red-100 p-2 hover:bg-red-200"
        >
          <Trash2 size={18} />
        </button>

      </div>

    </div>
  );
}
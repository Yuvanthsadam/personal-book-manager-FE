"use client";

import BookForm from "./BookForm";
import { Book, CreateBookPayload } from "@/types/book";

interface Props {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: CreateBookPayload) => Promise<void>;
  loading?: boolean;
  book?: Book | null;
}

export default function BookModal({
  open,
  onClose,
  onSubmit,
  loading,
  book,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6">
        <h2 className="mb-6 text-2xl font-bold">
          {book ? "Edit Book" : "Add Book"}
        </h2>

        <BookForm
          initialData={book}
          onSubmit={onSubmit}
          onCancel={onClose}
          loading={loading}
        />
      </div>
    </div>
  );
}
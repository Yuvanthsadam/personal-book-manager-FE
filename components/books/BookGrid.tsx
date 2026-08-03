"use client";

import { Book } from "@/types/book";

import BookCard from "./BookCard";

import NoBooks from "./NoBooks";

interface Props {
  books: Book[];

  onEdit: (book: Book) => void;

  onDelete: (id: string) => void;
}

export default function BookGrid({
  books,
  onEdit,
  onDelete,
}: Props) {
  if (!books.length) {
    return <NoBooks />;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">

      {books.map((book) => (
        <BookCard
          key={book._id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}

    </div>
  );
}
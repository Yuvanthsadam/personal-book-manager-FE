"use client";

import { useState } from "react";

import { Book } from "@/types/book";

import { useBooks } from "@/hooks/useBooks";

import StatsSection from "@/components/dashboard/StatsSection";

import BookGrid from "@/components/books/BookGrid";

import BookToolbar from "@/components/books/BookToolbar";

import Spinner from "@/components/ui/Spinner";
import { useDeleteBook } from "@/hooks/useDeleteBook";
import { useCreateBook } from "@/hooks/useCreateBook";
import BookModal from "@/components/books/BookModal";

export default function DashboardPage() {
  const {
    data: books = [],
    isLoading,
  } = useBooks();

  const [open, setOpen] = useState(false);
  const createMutation = useCreateBook();

  const [selectedBook, setSelectedBook] =
    useState<Book | null>(null);

  const deleteMutation = useDeleteBook();

const handleDelete = async (id:string)=>{
    if(confirm("Delete this book?")){
        await deleteMutation.mutateAsync(id);
    }
}

  const handleAdd = () => {
    console.log("Open Modal");
  };

  if (isLoading) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Spinner size={48} />
      </div>
    );
  }

  return (
    <div className="space-y-8">

      <StatsSection />

      <BookToolbar
    onAdd={() => setOpen(true)}
/>

      <BookGrid
        books={books}
        onEdit={setSelectedBook}
        onDelete={handleDelete}
      />

      <BookModal
    open={open}
    onClose={() => setOpen(false)}
    loading={createMutation.isPending}
    onSubmit={async (data)=>{
        await createMutation.mutateAsync(data);
        setOpen(false);
    }}
/>

    </div>
  );
}
"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { deleteBook } from "@/services/bookService";

export function useDeleteBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteBook,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["books"],
      });
    },
  });
}
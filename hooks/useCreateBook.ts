"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { createBook } from "@/services/bookService";

export function useCreateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createBook,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["books"],
      });
    },
  });
}
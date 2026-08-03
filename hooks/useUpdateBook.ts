"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateBook } from "@/services/bookService";

export function useUpdateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: any;
    }) => updateBook(id, payload),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["books"],
      });
    },
  });
}
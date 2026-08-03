"use client";

import {
  useQuery,
} from "@tanstack/react-query";

import { getBooks } from "@/services/bookService";

export function useBooks() {
  return useQuery({
    queryKey: ["books"],

    queryFn: getBooks,
  });
}
import api from "@/lib/axios";

import { ApiResponse } from "@/types/common";

import {
  Book,
  CreateBookPayload,
} from "@/types/book";

export const getBooks = async () => {
  const response =
    await api.get<ApiResponse<Book[]>>(
      "/books"
    );

  return response.data.data;
};

export const createBook = async (
  payload: CreateBookPayload
) => {
  const response =
    await api.post<ApiResponse<Book>>(
      "/books",
      payload
    );

  return response.data.data;
};

export const updateBook = async (
  id: string,
  payload: CreateBookPayload
) => {
  const response =
    await api.put<ApiResponse<Book>>(
      `/books/${id}`,
      payload
    );

  return response.data.data;
};

export const deleteBook = async (
  id: string
) => {
  return api.delete(`/books/${id}`);
};
import api from "@/lib/axios";

export const getBooks = () => api.get("/books");

export const createBook = (data: unknown) =>
  api.post("/books", data);

export const updateBook = (
  id: string,
  data: unknown
) => api.put(`/books/${id}`, data);

export const deleteBook = (id: string) =>
  api.delete(`/books/${id}`);

export const updateBookStatus = (
  id: string,
  status: string
) =>
  api.patch(`/books/${id}/status`, {
    status,
  });
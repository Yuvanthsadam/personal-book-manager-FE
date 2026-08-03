"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import { Book, CreateBookPayload } from "@/types/book";
import { BOOK_STATUS_OPTIONS } from "@/constants/book";

interface BookFormProps {
  initialData?: Book | null;
  onSubmit: (data: CreateBookPayload) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export default function BookForm({
  initialData,
  onSubmit,
  onCancel,
  loading = false,
}: BookFormProps) {
  const {
    register,
    handleSubmit,
    reset,
  } = useForm<CreateBookPayload>({
    defaultValues: {
      title: "",
      author: "",
      tags: [],
      status: "Want to Read",
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        title: initialData.title,
        author: initialData.author,
        tags: initialData.tags,
        status: initialData.status,
      });
    }
  }, [initialData, reset]);

  const submit = async (data: CreateBookPayload) => {
    const rawTags = data.tags as unknown as string | string[] | undefined;

    const payload = {
      ...data,
      tags:
        typeof rawTags === "string"
          ? rawTags
              .split(",")
              .map((tag) => tag.trim())
              .filter(Boolean)
          : Array.isArray(rawTags)
            ? rawTags
            : [],
    };

    await onSubmit(payload);
  };

  return (
    <form
      onSubmit={handleSubmit(submit)}
      className="space-y-5"
    >
      <Input<CreateBookPayload>
        label="Title"
        name="title"
        register={register}
        placeholder="Atomic Habits"
      />

      <Input<CreateBookPayload>
        label="Author"
        name="author"
        register={register}
        placeholder="James Clear"
      />

      <Input<CreateBookPayload>
        label="Tags"
        name="tags"
        register={register}
        placeholder="Self Help, Habit"
      />

      <div>
        <label className="mb-2 block text-sm font-medium">
          Status
        </label>

        <select
          {...register("status")}
          className="w-full rounded-lg border border-gray-300 px-4 py-3"
        >
          {BOOK_STATUS_OPTIONS.map((status) => (
            <option
              key={status}
              value={status}
            >
              {status}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          className="w-auto bg-gray-500 hover:bg-gray-600"
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          className="w-auto"
          isLoading={loading}
        >
          {initialData ? "Update Book" : "Add Book"}
        </Button>
      </div>
    </form>
  );
}
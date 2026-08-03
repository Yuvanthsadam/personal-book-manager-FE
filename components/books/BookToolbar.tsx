"use client";

import Button from "../ui/Button";

interface Props {
  onAdd: () => void;
}

export default function BookToolbar({
  onAdd,
}: Props) {
  return (
    <div className="mb-8 flex items-center justify-between">

      <div>

        <h1 className="text-3xl font-bold">

          My Books

        </h1>

        <p className="text-gray-500">

          Organize your personal library.

        </p>

      </div>

      <Button
        className="w-auto"
        onClick={onAdd}
      >
        + Add Book
      </Button>

    </div>
  );
}
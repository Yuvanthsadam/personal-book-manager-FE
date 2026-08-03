import { Library } from "lucide-react";

export default function NoBooks() {
  return (
    <div className="flex flex-col items-center rounded-xl bg-white py-20">

      <Library
        size={70}
        className="text-indigo-500"
      />

      <h2 className="mt-5 text-3xl font-bold">

        No Books Yet

      </h2>

      <p className="mt-3 text-gray-500">

        Start building your reading library.

      </p>

    </div>
  );
}
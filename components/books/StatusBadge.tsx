import clsx from "clsx";
import { Book } from "@/types/book";

interface Props {
  status: Book["status"];
}

export default function StatusBadge({
  status,
}: Props) {
  return (
    <span
      className={clsx(
        "rounded-full px-3 py-1 text-xs font-semibold",

        status === "Reading" &&
          "bg-blue-100 text-blue-700",

        status === "Completed" &&
          "bg-green-100 text-green-700",

        status === "Want to Read" &&
          "bg-yellow-100 text-yellow-700"
      )}
    >
      {status}
    </span>
  );
}
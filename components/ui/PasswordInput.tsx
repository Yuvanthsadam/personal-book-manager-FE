"use client";

import { useState } from "react";
import {
  Eye,
  EyeOff,
} from "lucide-react";

import {
  FieldError,
  FieldValues,
  Path,
  UseFormRegister,
} from "react-hook-form";

interface PasswordInputProps<
  T extends FieldValues
> {
  label: string;

  name: Path<T>;

  register: UseFormRegister<T>;

  error?: FieldError;
}

export default function PasswordInput<
  T extends FieldValues
>({
  label,
  name,
  register,
  error,
}: PasswordInputProps<T>) {
  const [show, setShow] =
    useState(false);

  return (
    <div>

      <label className="mb-2 block text-sm font-medium">

        {label}

      </label>

      <div className="relative">

        <input
          {...register(name)}
          type={
            show
              ? "text"
              : "password"
          }
          className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-12 focus:ring-2 focus:ring-indigo-500"
        />

        <button
          type="button"
          onClick={() =>
            setShow(!show)
          }
          className="absolute right-3 top-3"
        >

          {show ? (
            <EyeOff size={20} />
          ) : (
            <Eye size={20} />
          )}

        </button>

      </div>

      {error && (
        <p className="mt-2 text-sm text-red-500">
          {error.message}
        </p>
      )}

    </div>
  );
}
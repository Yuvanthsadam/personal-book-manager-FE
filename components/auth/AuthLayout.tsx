import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle: string;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100">

      <div className="mx-auto flex min-h-screen max-w-7xl">

        {/* Left */}

        <div className="hidden w-1/2 bg-indigo-600 p-12 text-white lg:flex lg:flex-col lg:justify-center">

          <h1 className="text-5xl font-bold">

            Personal
            <br />
            Book Manager

          </h1>

          <p className="mt-6 text-xl text-indigo-100">

            Organize your reading journey.

            <br />

            Track every book.

            <br />

            Build your personal library.

          </p>

        </div>

        {/* Right */}

        <div className="flex flex-1 items-center justify-center p-8">

          <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl">

            <h2 className="text-3xl font-bold">

              {title}

            </h2>

            <p className="mt-2 text-gray-500">

              {subtitle}

            </p>

            <div className="mt-8">

              {children}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
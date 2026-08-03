"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthLayout from "@/components/auth/AuthLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";

import { loginSchema, LoginFormData } from "@/lib/validations/auth";

import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    await login(data);
  };

  return (
    <AuthLayout
      title="Welcome Back 👋"
      subtitle="Login to continue managing your books."
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <Input<LoginFormData>
          label="Email"
          name="email"
          register={register}
          error={errors.email}
          placeholder="Enter your email"
        />

        <PasswordInput<LoginFormData>
          label="Password"
          name="password"
          register={register}
          error={errors.password}
        />

        <Button
          type="submit"
          isLoading={isSubmitting}
        >
          Login
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Don't have an account?{" "}
        <Link
          href="/signup"
          className="font-semibold text-indigo-600 hover:underline"
        >
          Sign Up
        </Link>
      </p>
    </AuthLayout>
  );
}
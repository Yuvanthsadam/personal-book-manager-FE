"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AuthLayout from "@/components/auth/AuthLayout";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import PasswordInput from "@/components/ui/PasswordInput";

import {
  registerSchema,
  RegisterFormData,
} from "@/lib/validations/auth";

import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const { register: registerUser } = useAuth();

  const {
    register,
    handleSubmit,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (
    data: RegisterFormData
  ) => {
    await registerUser({
      name: data.name,
      email: data.email,
      password: data.password,
    });
  };

  return (
    <AuthLayout
      title="Create Account 🚀"
      subtitle="Start your reading journey today."
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        <Input<RegisterFormData>
          label="Full Name"
          name="name"
          register={register}
          error={errors.name}
          placeholder="John Doe"
        />

        <Input<RegisterFormData>
          label="Email"
          name="email"
          register={register}
          error={errors.email}
          placeholder="john@example.com"
        />

        <PasswordInput<RegisterFormData>
          label="Password"
          name="password"
          register={register}
          error={errors.password}
        />

        <PasswordInput<RegisterFormData>
          label="Confirm Password"
          name="confirmPassword"
          register={register}
          error={errors.confirmPassword}
        />

        <Button
          type="submit"
          isLoading={isSubmitting}
        >
          Create Account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-indigo-600"
        >
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}
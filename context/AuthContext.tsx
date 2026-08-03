"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import { useRouter } from "next/navigation";

import toast from "react-hot-toast";

import api from "@/lib/axios";

import {
  getCurrentUser,
  loginUser,
  registerUser,
} from "@/services/authService";

import {
  LoginPayload,
  RegisterPayload,
  User,
} from "@/app/types/auth";

import { AuthContextType } from "@/app/types/context";

const AuthContext = createContext<
  AuthContextType | undefined
>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({
  children,
}: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(
    null
  );

  const [loading, setLoading] = useState(true);

  const router = useRouter();

  // ========================
  // Register
  // ========================

  const register = async (
    data: RegisterPayload
  ) => {
    try {
      const response = await registerUser(data);

      const { token, user } = response.data;

      localStorage.setItem("token", token);

      setUser(user);

      toast.success("Registration Successful");

      router.push("/dashboard");
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Registration Failed");
      }

      throw error;
    }
  };

  // ========================
  // Login
  // ========================

  const login = async (
    data: LoginPayload
  ) => {
    try {
      const response = await loginUser(data);

      const { token, user } = response.data;

      localStorage.setItem("token", token);

      setUser(user);

      toast.success("Login Successful");

      router.push("/dashboard");
    } catch (error: unknown) {
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Login Failed");
      }

      throw error;
    }
  };

  // ========================
  // Logout
  // ========================

  const logout = () => {
    localStorage.removeItem("token");

    setUser(null);

    toast.success("Logged Out");

    router.push("/login");
  };

  // ========================
  // Load User
  // ========================

  useEffect(() => {
    const loadUser = async () => {
      try {
        const token =
          localStorage.getItem("token");

        if (!token) {
          setLoading(false);
          return;
        }

        const response =
          await getCurrentUser();

        setUser(response.data.user);
      } catch {
        localStorage.removeItem("token");

        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const value: AuthContextType = {
    user,
    loading,
    login,
    register,
    logout,
    setUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
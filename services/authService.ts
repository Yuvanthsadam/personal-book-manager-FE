import api from "@/lib/axios";

import {
  AuthResponse,
  LoginPayload,
  MeResponse,
  RegisterPayload,
} from "../app/types/auth";

export const loginUser = (data: LoginPayload) =>
  api.post<AuthResponse>("/auth/login", data);

export const registerUser = (data: RegisterPayload) =>
  api.post<AuthResponse>("/auth/register", data);

export const getCurrentUser = () =>
  api.get<MeResponse>("/auth/me");
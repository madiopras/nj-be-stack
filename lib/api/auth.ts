import { api } from "@/lib/axios";
import type {
  LoginRequest,
  RegisterRequest,
  AuthSuccessResponse,
  AuthErrorResponse,
  RefreshResponse,
} from "@/types";

export async function login(
  body: LoginRequest
): Promise<AuthSuccessResponse["data"]> {
  const { data } = await api.post<AuthSuccessResponse | AuthErrorResponse>(
    "/login",
    body
  );
  if (!data.success) {
    throw new Error((data as AuthErrorResponse).error);
  }
  return (data as AuthSuccessResponse).data;
}

export async function register(
  body: RegisterRequest
): Promise<AuthSuccessResponse["data"]> {
  const { data } = await api.post<AuthSuccessResponse | AuthErrorResponse>(
    "/register",
    body
  );
  if (!data.success) {
    throw new Error((data as AuthErrorResponse).error);
  }
  return (data as AuthSuccessResponse).data;
}

export async function logout(): Promise<void> {
  await api.post("/api/logout");
}

export async function refreshToken(): Promise<string> {
  const { data } = await api.post<RefreshResponse | AuthErrorResponse>(
    "/refresh"
  );
  if (!data.success) {
    throw new Error((data as AuthErrorResponse).error);
  }
  return (data as RefreshResponse).data.access_token;
}

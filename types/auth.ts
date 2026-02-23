/**
 * Types untuk Auth sesuai API SPEC (Golang BE).
 */

export interface ApiUser {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface AuthData {
  user: ApiUser;
  access_token: string;
  refresh_token: string;
}

export interface AuthSuccessResponse {
  success: true;
  message: string;
  data: AuthData;
}

export interface AuthErrorResponse {
  success: false;
  error: string;
}

export interface RefreshResponse {
  success: true;
  message: string;
  data: { access_token: string };
}

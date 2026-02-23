import axios, { type InternalAxiosRequestConfig } from "axios";
import { refreshAccessToken } from "@/lib/refresh-token";

const baseURL =
  typeof window !== "undefined"
    ? process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080"
    : process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

export const api = axios.create({
  baseURL,
  timeout: 15_000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Access token hanya disimpan di memory (bukan localStorage).
let memoryAccessToken: string | null = null;

const getAccessToken = () => memoryAccessToken;

/** Simpan access token di memory (dipakai oleh interceptor dan dialog Lanjut). */
export function setAccessToken(token: string | null) {
  memoryAccessToken = token;
}

/** Emit ketika refresh gagal / token ditolak → tampilkan dialog "Tidak ada aktivitas". */
export function emitSessionExpired() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("auth:session-expired"));
  }
}

let refreshingPromise: Promise<string> | null = null;

function getRefreshingPromise(): Promise<string> | null {
  return refreshingPromise;
}

function setRefreshingPromise(p: Promise<string> | null) {
  refreshingPromise = p;
}

/** Request interceptor: lampirkan access token. */
api.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

/** Response interceptor: pada 401 coba refresh, lalu retry; bila gagal emit session-expired. */
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const isAuthPage =
      typeof window !== "undefined" &&
      (window.location.pathname === "/login" ||
        window.location.pathname === "/register");
    if (isAuthPage) {
      return Promise.reject(error);
    }

    // Request ke /refresh yang 401 = refresh token sudah invalid
    if (originalRequest.url?.includes("/refresh")) {
      setRefreshingPromise(null);
      emitSessionExpired();
      return Promise.reject(error);
    }

    // Hindari retry tanpa batas
    if (originalRequest._retry) {
      setRefreshingPromise(null);
      emitSessionExpired();
      return Promise.reject(error);
    }

    try {
      let newToken: string;
      const existing = getRefreshingPromise();
      if (existing) {
        newToken = await existing;
      } else {
        const promise = refreshAccessToken();
        setRefreshingPromise(promise);
        try {
          newToken = await promise;
        } finally {
          setRefreshingPromise(null);
        }
      }
      setAccessToken(newToken);
      originalRequest._retry = true;
      originalRequest.headers.Authorization = `Bearer ${newToken}`;
      return api(originalRequest);
    } catch (refreshError) {
      setRefreshingPromise(null);
      emitSessionExpired();
      return Promise.reject(refreshError);
    }
  }
);

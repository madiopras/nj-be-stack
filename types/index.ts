/**
 * Shared types untuk aplikasi.
 * Re-export types per domain untuk import dari satu tempat.
 */

export interface ApiError {
  message: string;
  code?: string;
}

// API & domain types
export * from "./api";
export * from "./auth";
export * from "./user";
export * from "./role";
export * from "./permission";
export * from "./organization";
export * from "./user-role";
export * from "./product";

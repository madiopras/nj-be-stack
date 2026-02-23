import { api } from "@/lib/axios";

export async function getHealth() {
  const { data } = await api.get<{ status: string; timestamp?: number }>(
    "/health"
  );
  return data;
}

export * from "./auth";
export * from "./users";
export * from "./roles";
export * from "./permissions";
export * from "./role-permissions";
export * from "./user-roles";
export * from "./organizations";

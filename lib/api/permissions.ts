import { api } from "@/lib/axios";
import type { Permission, ApiSuccessResponse, ApiErrorResponse } from "@/types";

export async function getPermissions(): Promise<Permission[]> {
  const { data } = await api.get<
    ApiSuccessResponse<Permission[]> | ApiErrorResponse
  >("/api/permissions");
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<Permission[]>).data;
}

export async function getPermissionById(
  id: number | string
): Promise<Permission> {
  const { data } = await api.get<
    ApiSuccessResponse<Permission> | ApiErrorResponse
  >(`/api/permissions/${id}`);
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<Permission>).data;
}

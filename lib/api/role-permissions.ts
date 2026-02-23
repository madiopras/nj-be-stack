import { api } from "@/lib/axios";
import type { Permission, ApiSuccessResponse, ApiErrorResponse } from "@/types";

/**
 * GET /api/permissions/roles/{roleId}
 * List permissions assigned to a role.
 */
export async function getRolePermissions(
  roleId: number | string
): Promise<Permission[]> {
  const { data } = await api.get<
    ApiSuccessResponse<Permission[]> | ApiErrorResponse
  >(`/api/permissions/roles/${roleId}`);
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<Permission[]>).data;
}

/**
 * POST /api/permissions/roles/{roleId}/permissions/{permissionId}
 * Assign permission to role.
 */
export async function assignPermissionToRole(
  roleId: number | string,
  permissionId: number | string
): Promise<void> {
  const { data } = await api.post<ApiSuccessResponse<unknown> | ApiErrorResponse>(
    `/api/permissions/roles/${roleId}/permissions/${permissionId}`
  );
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
}

/**
 * DELETE /api/permissions/roles/{roleId}/permissions/{permissionId}
 * Revoke permission from role.
 */
export async function revokePermissionFromRole(
  roleId: number | string,
  permissionId: number | string
): Promise<void> {
  const { data } = await api.delete<
    ApiSuccessResponse<unknown> | ApiErrorResponse
  >(`/api/permissions/roles/${roleId}/permissions/${permissionId}`);
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
}

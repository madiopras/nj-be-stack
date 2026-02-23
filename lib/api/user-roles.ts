import { api } from "@/lib/axios";
import type {
  UserRoleItem,
  AssignRoleRequest,
  ApiSuccessResponse,
  ApiErrorResponse,
} from "@/types";

export async function getUserRoles(userId: number | string): Promise<UserRoleItem[]> {
  const { data } = await api.get<
    ApiSuccessResponse<UserRoleItem[]> | ApiErrorResponse
  >(`/api/users/${userId}/roles`);
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<UserRoleItem[]>).data;
}

export async function assignRoleToUser(
  userId: number | string,
  body: AssignRoleRequest
): Promise<void> {
  const { data } = await api.post<ApiSuccessResponse<unknown> | ApiErrorResponse>(
    `/api/users/${userId}/roles`,
    body
  );
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
}

export async function revokeRoleFromUser(
  userId: number | string,
  roleId: number | string
): Promise<void> {
  const { data } = await api.delete<ApiSuccessResponse<unknown> | ApiErrorResponse>(
    `/api/users/${userId}/roles/${roleId}`
  );
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
}

import { api } from "@/lib/axios";
import type {
  Role,
  CreateRoleRequest,
  UpdateRoleRequest,
  ApiSuccessResponse,
  ApiErrorResponse,
} from "@/types";

export async function getRoles(): Promise<Role[]> {
  const { data } = await api.get<ApiSuccessResponse<Role[]> | ApiErrorResponse>(
    "/api/roles"
  );
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<Role[]>).data;
}

export async function getRoleById(id: number | string): Promise<Role> {
  const { data } = await api.get<ApiSuccessResponse<Role> | ApiErrorResponse>(
    `/api/roles/${id}`
  );
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<Role>).data;
}

export async function createRole(body: CreateRoleRequest): Promise<Role> {
  const { data } = await api.post<ApiSuccessResponse<Role> | ApiErrorResponse>(
    "/api/roles",
    body
  );
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<Role>).data;
}

export async function updateRole(
  id: number | string,
  body: UpdateRoleRequest
): Promise<Role> {
  const { data } = await api.put<ApiSuccessResponse<Role> | ApiErrorResponse>(
    `/api/roles/${id}`,
    body
  );
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<Role>).data;
}

export async function deleteRole(id: number | string): Promise<void> {
  const { data } = await api.delete<ApiSuccessResponse<unknown> | ApiErrorResponse>(
    `/api/roles/${id}`
  );
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
}

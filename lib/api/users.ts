import { api } from "@/lib/axios";
import type {
  User,
  CreateUserRequest,
  UpdateUserRequest,
  ApiPaginatedResponse,
  ApiSuccessResponse,
  ApiErrorResponse,
} from "@/types";

export type { CreateUserRequest, UpdateUserRequest } from "@/types";

export interface GetUsersParams {
  page?: number;
  limit?: number;
}

export async function getUsers(
  params?: GetUsersParams
): Promise<{ data: User[]; meta: ApiPaginatedResponse<User>["meta"] }> {
  const { data } = await api.get<
    ApiPaginatedResponse<User> | ApiErrorResponse
  >("/api/users", { params: { page: params?.page ?? 1, limit: params?.limit ?? 10 } });
  if (!data.success) {
    throw new Error((data as ApiErrorResponse).error);
  }
  const res = data as ApiPaginatedResponse<User>;
  return { data: res.data, meta: res.meta };
}

export async function getUserById(id: number | string): Promise<User> {
  const { data } = await api.get<ApiSuccessResponse<User> | ApiErrorResponse>(
    `/api/users/${id}`
  );
  if (!data.success) {
    throw new Error((data as ApiErrorResponse).error);
  }
  return (data as ApiSuccessResponse<User>).data;
}

export async function createUser(
  body: CreateUserRequest
): Promise<User> {
  const { data } = await api.post<ApiSuccessResponse<User> | ApiErrorResponse>(
    "/api/users",
    body
  );
  if (!data.success) {
    throw new Error((data as ApiErrorResponse).error);
  }
  return (data as ApiSuccessResponse<User>).data;
}

export async function updateUser(
  id: number | string,
  body: UpdateUserRequest
): Promise<User> {
  const { data } = await api.put<ApiSuccessResponse<User> | ApiErrorResponse>(
    `/api/users/${id}`,
    body
  );
  if (!data.success) {
    throw new Error((data as ApiErrorResponse).error);
  }
  return (data as ApiSuccessResponse<User>).data;
}

export async function deleteUser(id: number | string): Promise<void> {
  const { data } = await api.delete<ApiSuccessResponse<unknown> | ApiErrorResponse>(
    `/api/users/${id}`
  );
  if (!data.success) {
    throw new Error((data as ApiErrorResponse).error);
  }
}

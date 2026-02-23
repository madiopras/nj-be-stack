import { api } from "@/lib/axios";
import type {
  Organization,
  OrganizationMember,
  CreateOrganizationRequest,
  UpdateOrganizationRequest,
  AddOrganizationMemberRequest,
  ApiSuccessResponse,
  ApiPaginatedResponse,
  ApiErrorResponse,
} from "@/types";

export interface GetOrganizationsParams {
  page?: number;
  limit?: number;
}

export async function getOrganizations(
  params?: GetOrganizationsParams
): Promise<{
  data: Organization[];
  meta: ApiPaginatedResponse<Organization>["meta"];
}> {
  const { data } = await api.get<
    ApiPaginatedResponse<Organization> | ApiErrorResponse
  >("/api/organizations", {
    params: { page: params?.page ?? 1, limit: params?.limit ?? 10 },
  });
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  const res = data as ApiPaginatedResponse<Organization>;
  return { data: res.data, meta: res.meta };
}

export async function getOrganizationById(
  id: number | string
): Promise<Organization> {
  const { data } = await api.get<
    ApiSuccessResponse<Organization> | ApiErrorResponse
  >(`/api/organizations/${id}`);
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<Organization>).data;
}

export async function createOrganization(
  body: CreateOrganizationRequest
): Promise<Organization> {
  const { data } = await api.post<
    ApiSuccessResponse<Organization> | ApiErrorResponse
  >("/api/organizations", body);
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<Organization>).data;
}

export async function updateOrganization(
  id: number | string,
  body: UpdateOrganizationRequest
): Promise<Organization> {
  const { data } = await api.put<
    ApiSuccessResponse<Organization> | ApiErrorResponse
  >(`/api/organizations/${id}`, body);
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<Organization>).data;
}

export async function deleteOrganization(id: number | string): Promise<void> {
  const { data } = await api.delete<
    ApiSuccessResponse<unknown> | ApiErrorResponse
  >(`/api/organizations/${id}`);
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
}

export async function getOrganizationMembers(
  organizationId: number | string
): Promise<OrganizationMember[]> {
  const { data } = await api.get<
    ApiSuccessResponse<OrganizationMember[]> | ApiErrorResponse
  >(`/api/organizations/${organizationId}/users`);
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
  return (data as ApiSuccessResponse<OrganizationMember[]>).data;
}

export async function addOrganizationMember(
  organizationId: number | string,
  body: AddOrganizationMemberRequest
): Promise<void> {
  const { data } = await api.post<
    ApiSuccessResponse<unknown> | ApiErrorResponse
  >(`/api/organizations/${organizationId}/users`, body);
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
}

export async function removeOrganizationMember(
  organizationId: number | string,
  userId: number | string
): Promise<void> {
  const { data } = await api.delete<
    ApiSuccessResponse<unknown> | ApiErrorResponse
  >(`/api/organizations/${organizationId}/users/${userId}`);
  if (!data.success) throw new Error((data as ApiErrorResponse).error);
}

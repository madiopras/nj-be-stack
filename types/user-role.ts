/** Role item returned when listing user's roles (same shape as Role). */
export interface UserRoleItem {
  id: number;
  name: string;
  code: string;
  description: string;
  created_at: string;
}

export interface AssignRoleRequest {
  role_id: number;
}

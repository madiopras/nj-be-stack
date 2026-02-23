export interface Role {
  id: number;
  name: string;
  code: string;
  description: string;
  created_at: string;
}

export interface CreateRoleRequest {
  name: string;
  code: string;
  description?: string;
}

export interface UpdateRoleRequest {
  name: string;
  code: string;
  description?: string;
}

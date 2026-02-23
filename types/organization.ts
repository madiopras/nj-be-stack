export interface Organization {
  id: number;
  name: string;
  code: string;
  description: string;
  created_at: string;
}

export interface CreateOrganizationRequest {
  name: string;
  code: string;
  description: string;
}

export interface UpdateOrganizationRequest {
  name: string;
  code: string;
  description: string;
}

export interface OrganizationMember {
  id: number;
  organization_id: number;
  user_id: number;
  user_name: string;
  user_email: string;
  role_id: number;
  role_name: string;
  role_code: string;
  created_at: string;
}

export interface AddOrganizationMemberRequest {
  user_id: number;
  role_id: number;
}

export type StatusJob =
  | 'draft'
  | 'waiting_approval'
  | 'approved'
  | 'disapproved'
  | 'published'
  | 'frozen'
  | 'closed'
  | 'canceled';

export interface CareersResponse {
  id: number;
  branchId: number;
  code: string;
  createdAt: string;
  departmentId: number;
  departmentName: string;
  name: string;
  publicationType: string;
  roleId: number;
  roleName: string;
  status: StatusJob;
  updatedAt: string;
  branchName: string;
  subsidiaryName: string;
  description: string;
  responsibilities: string;
  prerequisites: string;
  additionalInformation: string;
  notes: string;
  disabilities: boolean;
}

export interface CareersWrapper {
  page: number;
  totalResults: number;
  totalPages: number;
  results: CareersResponse[];
}

export enum UserRole {
  ADMIN = 'admin',
  AGENT = 'agent',
  STUDENT = 'student'
}

export enum StudentStatus {
  PENDING = 'pending',
  SUBMITTED = 'submitted',
  UNDER_REVIEW = 'under_review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  ENROLLED = 'enrolled'
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  company?: string;
  commission?: number;
  total_commission?: number;
  is_active: boolean;
  created_at: string;
}

export interface Student {
  id: number;
  name: string;
  email: string;
  phone?: string;
  course: string;
  status: StudentStatus;
  agent_id?: number;
  agent_name?: string;
  application_date: string;
  created_at: string;
}

export interface DashboardStats {
  total_students: number;
  pending_admissions: number;
  total_agents: number;
  total_revenue: number;
  pending_payments: number;
  approved_students: number;
  rejected_students: number;
  total_commission_pending: number;
}

export interface RecentApplication {
  id: number;
  student_name: string;
  course: string;
  status: StudentStatus;
  application_date: string;
}

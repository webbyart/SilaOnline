export type UserRole = 'staff' | 'director' | 'strategy' | 'executive' | 'admin';
export type UserStatus = 'pending' | 'approved' | 'rejected';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  department: string;
  position: string;
  status: UserStatus;
  createdAt: string;
}

export type ProjectType = 'ผ.01' | 'ผ.02' | 'ผด.01' | 'ผด.02';
export type ProjectStatus = 'draft' | 'submitted' | 'reviewed' | 'approved' | 'rejected';
export type ProjectLifeCycleStatus = 'initial' | 'additional' | 'changed' | 'corrected';

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  status: ProjectStatus;
  projectStatus: ProjectLifeCycleStatus;
  department: string;
  strategyId: string;
  budgetRequested: number;
  budgetApproved: number;
  fiscalYear: number;
  quarter?: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  description: string;
  kpi: string;
  target: string;
  comment?: string;
  
  // Official government template additional columns
  b71?: number; // Budget 2571
  b72?: number; // Budget 2572
  b73?: number; // Budget 2573
  b74?: number; // Budget 2574
  b75?: number; // Budget 2575
  objective?: string;
  expectedResults?: string;
  isContinuous?: boolean; // Continuous (ต่อเนื่อง) as opposed to New (ใหม่)
  q1?: boolean; // Q1 timeline active
  q2?: boolean; // Q2 timeline active
  q3?: boolean; // Q3 timeline active
  q4?: boolean; // Q4 timeline active
  sourceOfBudget?: string; // งบ อปท, เงินอุดหนุนทั่วไป
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  link?: string;
}

export interface BudgetLog {
  id: string;
  projectId: string;
  previousAmount: number;
  newAmount: number;
  changeType: 'request' | 'adjust' | 'transfer' | 'cut';
  reason: string;
  updatedBy: string;
  timestamp: string;
}

export interface ProgressReport {
  id: string;
  projectId: string;
  period: string; // e.g., "2024-Q1" or "2024-01"
  status: 'not_started' | 'ongoing' | 'completed' | 'cancelled' | 'no_budget';
  percentage: number;
  details: string;
  reportedBy: string;
  timestamp: string;
}

export type Role = 'owner' | 'tenant';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  tenantId?: string; // If user is a tenant, link to tenant record
}

export interface Room {
  id: string;
  number: string;
  floor: number;
  rentAmount: number;
  status: 'occupied' | 'vacant' | 'maintenance';
  tenantId?: string;
  description?: string;
}

export interface Tenant {
  id: string;
  name: string;
  email: string;
  phone: string;
  roomId?: string; // Assigned room
  rentAmount?: number; // Custom rent amount if different from room default
  moveInDate: string;
  advanceBalance: number;
  outstandingDues: number;
  idProof?: string;
  emergencyContact?: string;
  status: 'active' | 'inactive';
}

export interface Payment {
  id: string;
  tenantId: string;
  roomId: string;
  amount: number;
  type: 'rent' | 'bill' | 'advance' | 'security_deposit';
  status: 'paid' | 'pending' | 'partial';
  date: string; // Transaction date
  forMonth: string; // e.g., "November 2024"
  method: 'cash' | 'upi' | 'bank_transfer' | 'cheque';
  receiptNo: string;
  notes?: string;
}

export interface Bill {
  id: string;
  tenantId: string;
  type: 'electricity' | 'water' | 'internet' | 'maintenance' | 'other';
  amount: number;
  status: 'paid' | 'pending';
  billDate: string;
  dueDate: string;
  description?: string;
}

export interface AppState {
  currentUser: User | null;
  rooms: Room[];
  tenants: Tenant[];
  payments: Payment[];
  bills: Bill[];
}
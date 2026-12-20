import { Room, Tenant, Payment, Bill, User } from './types';

export const SAMPLE_OWNER: User = {
  id: 'u1',
  name: 'Sample Owner',
  email: 'sample@example.invalid',
  role: 'owner',
  avatar: 'https://picsum.photos/200'
};

// Empty initial state for a "live" app feel
export const INITIAL_ROOMS: Room[] = [{id:'r1',number:'101',floor:1,rentAmount:8500,status:'occupied',tenantId:'t1'},{id:'r2',number:'102',floor:1,rentAmount:7200,status:'vacant'}];
export const INITIAL_TENANTS: Tenant[] = [{id:'t1',name:'Robin',email:'sample@example.invalid',phone:'01000000001',roomId:'r1',moveInDate:'2026-01-01',advanceBalance:8500,outstandingDues:0,status:'active'}];
export const INITIAL_PAYMENTS: Payment[] = [];
export const INITIAL_BILLS: Bill[] = [];

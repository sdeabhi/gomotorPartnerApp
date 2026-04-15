// ─── Mock Data ──────────────────────────────────────────────────────────────
// Centralised source of truth for all dashboard data.
// In production, replace this with real API calls.

export const USER = {
  name: 'Alex M',
  location: 'Greenwood Apartments',
};

export const STATS = [
  { id: '1', label: 'Apartments', value: 3, icon: 'office-building', color: '#0767B6' },
  { id: '2', label: 'Cars', value: 42, icon: 'car', color: '#F5A623' },
  { id: '3', label: 'Supervisors', value: 3, icon: 'account-group', color: '#2BB673' },
];

export const OVERVIEW = {
  date: 'Monday, 27 May 2025',
  assigned: 12,
  completed: 5,
  status: 'In Progress',
  progressPercent: 42,
};

export type AssignmentStatus = 'Pending' | 'Complete' | 'In Progress';

export interface Assignment {
  id: string;
  title: string;
  address: string;
  totalCars: number;
  completedCars: number;
  supervisor: string;
  status: AssignmentStatus;
  progressPercent: number;
}

export const ASSIGNMENTS: Assignment[] = [
  {
    id: '1',
    title: 'Sunrise Heights',
    address: '123 Green Road, Sector 15',
    totalCars: 4,
    completedCars: 0,
    supervisor: 'Rahul Sharma',
    status: 'Pending',
    progressPercent: 0,
  },
  {
    id: '2',
    title: 'Nirwana Heights',
    address: '123 Green Road, Sector 15',
    totalCars: 4,
    completedCars: 4,
    supervisor: 'Rahul Sharma',
    status: 'Complete',
    progressPercent: 100,
  },
  {
    id: '3',
    title: 'Shree Ram Sahana',
    address: '123 Green Road, Sector 15',
    totalCars: 4,
    completedCars: 2,
    supervisor: 'Rahul Sharma',
    status: 'In Progress',
    progressPercent: 50,
  },
  {
    id: '4',
    title: 'Blue Diamond Residency',
    address: '45 Park Lane, Sector 9',
    totalCars: 6,
    completedCars: 1,
    supervisor: 'Amit Verma',
    status: 'In Progress',
    progressPercent: 17,
  },
];

export const NOTIFICATIONS_COUNT = 3;

export type Role = 'member' | 'trainer' | 'admin';

export type Discipline = 'HIIT' | 'Boxing' | 'Yoga';

export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
  // Optional fields for trainers
  specialty?: Discipline;
  bio?: string;
}

export interface GymClass {
  id: string;
  title: string;
  discipline: Discipline;
  description: string;
  trainerId: string;
  day: DayOfWeek;
  startTime: string;          // 24h format e.g. "06:00"
  endTime: string;            // 24h format e.g. "07:00"
  capacity: number;           // Hard max spots (e.g. 12)
  bookedMemberIds: string[];  // User IDs confirmed in the class
  waitlistMemberIds: string[];// User IDs waiting in FIFO order
  checkedInMemberIds: string[];// Subset of bookedMemberIds marked present by trainer
}
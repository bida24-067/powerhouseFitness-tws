# PowerHouse Fitness — Shared Data Schema & `useGym()` API Contract

> **Purpose:** This file is the single source of truth for all 3 developers. Paste the starter code below into `src/data/mockData.ts` and `src/context/GymContext.tsx` so everyone can build against the exact same data shapes and hook functions with zero blockers.

---

## 1. Core Data Schemas (`src/types/gym.ts` or top of `mockData.ts`)

```ts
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
```

---

## 2. Exact `useGym()` Hook API

Every component across **Dev 1**, **Dev 2**, and **Dev 3** accesses state and actions through `const { ... } = useGym();`.

### State & Hydration Guard
| Property | Type | Description |
| :--- | :--- | :--- |
| `currentUser` | `User` | Currently active demo user (defaults to a Member). |
| `users` | `User[]` | All seeded members, trainers, and admin (`Tumelo Ntsima`). |
| `classes` | `GymClass[]` | Full weekly schedule synced with `localStorage`. |
| `isLoaded` | `boolean` | `true` once `localStorage` has hydrated on the client. *(Use this to prevent Next.js SSR hydration warnings).* |

### Auth & Role Switcher Actions *(Dev 1)*
| Function | Signature | Behavior |
| :--- | :--- | :--- |
| `switchRole` | `(role: Role) => void` | Instantly switches `currentUser` to the default demo account for `'member'`, `'trainer'`, or `'admin'`. |
| `loginAsUser` | `(userId: string) => void` | Sets `currentUser` to a specific user from `users`. |

### Member Booking Actions *(Dev 2)*
| Function | Signature | Behavior |
| :--- | :--- | :--- |
| `bookClass` | `(classId: string, memberId?: string) => BookingResult` | Books `memberId` (defaults to `currentUser.id`). If `bookedMemberIds.length >= capacity`, automatically adds them to `waitlistMemberIds`. Returns `{ success, status, message }`. |
| `cancelBooking` | `(classId: string, memberId?: string) => void` | Removes user from `bookedMemberIds` or `waitlistMemberIds`. **If removed from `bookedMemberIds` and a waitlist exists, automatically promotes `waitlistMemberIds[0]` into `bookedMemberIds`.** |
| `getMemberBookings` | `(memberId?: string) => { confirmed: GymClass[]; waitlisted: GymClass[] }` | Helper that returns all classes the user is confirmed for vs. waitlisted on. |

### Trainer Actions *(Dev 3)*
| Function | Signature | Behavior |
| :--- | :--- | :--- |
| `toggleCheckIn` | `(classId: string, memberId: string) => void` | Adds or removes `memberId` in `checkedInMemberIds` for live attendance tracking. |

### Admin CRUD Actions *(Dev 3)*
| Function | Signature | Behavior |
| :--- | :--- | :--- |
| `addClass` | `(newClass: NewClassInput) => void` | Creates a new class with a generated ID and empty booking/waitlist/check-in arrays. |
| `updateClass` | `(classId: string, updates: Partial<GymClass>) => void` | Updates class details (title, time, trainer, capacity, etc.). |
| `deleteClass` | `(classId: string) => void` | Removes the class from the schedule. |

### Shared Lookup & Demo Helpers *(All Devs)*
| Function | Signature | Behavior |
| :--- | :--- | :--- |
| `getTrainerById` | `(trainerId: string) => User \| undefined` | Returns the trainer `User` object for a class card or roster. |
| `getUserById` | `(userId: string) => User \| undefined` | Returns any `User` object (useful for rendering member names in trainer rosters). |
| `resetDemo` | `() => void` | Wipes `localStorage` and restores initial seed data. |

---

## 3. Ready-to-Paste Seed Data (`src/data/mockData.ts`)

> **Dev Note:** Includes a pre-filled full class (`cls-2` Evening Heavy Bag Boxing) with a waitlist so Devs 2 and 3 can immediately test "Class Full / Join Waitlist" and Trainer Check-In UI without manually clicking 12 times.

```ts
import { User, GymClass } from '@/types/gym';

export const SEED_USERS: User[] = [
  // Admin
  {
    id: 'usr-admin-1',
    name: 'Tumelo Ntsima',
    email: 'tumelo@powerhousebw.com',
    role: 'admin',
    bio: 'Founder & Head Coach at PowerHouse Fitness, Phase 2 Gaborone.',
  },
  // Trainers
  {
    id: 'usr-trainer-1',
    name: 'Kabelo Motsumi',
    email: 'kabelo@powerhousebw.com',
    role: 'trainer',
    specialty: 'HIIT',
    bio: 'Strength & conditioning specialist focused on explosive metabolic circuits.',
  },
  {
    id: 'usr-trainer-2',
    name: 'Thabo Molefe',
    email: 'thabo@powerhousebw.com',
    role: 'trainer',
    specialty: 'Boxing',
    bio: 'Former national amateur boxer teaching technical footwork and heavy bag conditioning.',
  },
  {
    id: 'usr-trainer-3',
    name: 'Lesego Seretse',
    email: 'lesego@powerhousebw.com',
    role: 'trainer',
    specialty: 'Yoga',
    bio: 'Certified Vinyasa & athletic recovery instructor helping lifters stay mobile.',
  },
  // Members
  {
    id: 'usr-member-1',
    name: 'Neo Kgosi',
    email: 'neo.kgosi@example.com',
    role: 'member',
  },
  {
    id: 'usr-member-2',
    name: 'Mpho Ditlhakanyane',
    email: 'mpho.d@example.com',
    role: 'member',
  },
  {
    id: 'usr-member-3',
    name: 'Katlego Phiri',
    email: 'katlego.p@example.com',
    role: 'member',
  },
  {
    id: 'usr-member-4',
    name: 'Boitumelo Sebego',
    email: 'boitumelo.s@example.com',
    role: 'member',
  },
  {
    id: 'usr-member-5',
    name: 'Oratile Modise',
    email: 'oratile.m@example.com',
    role: 'member',
  },
];

export const SEED_CLASSES: GymClass[] = [
  {
    id: 'cls-1',
    title: '06:00 Sunrise HIIT Burn',
    discipline: 'HIIT',
    description: 'High-intensity 45-minute kettlebell, sled, and bodyweight intervals to kick off your morning.',
    trainerId: 'usr-trainer-1',
    day: 'Mon',
    startTime: '06:00',
    endTime: '06:45',
    capacity: 12,
    bookedMemberIds: ['usr-member-1', 'usr-member-2', 'usr-member-3'],
    waitlistMemberIds: [],
    checkedInMemberIds: ['usr-member-1'],
  },
  {
    id: 'cls-2',
    title: 'Heavy Bag & Pad Work',
    discipline: 'Boxing',
    description: 'Technical combinations, defensive drills, and high-output bag rounds. Wraps required.',
    trainerId: 'usr-trainer-2',
    day: 'Mon',
    startTime: '17:30',
    endTime: '18:30',
    capacity: 4, // Intentionally small capacity so class starts FULL for testing
    bookedMemberIds: ['usr-member-2', 'usr-member-3', 'usr-member-4', 'usr-member-5'],
    waitlistMemberIds: ['usr-member-1'], // Neo Kgosi starts #1 on waitlist
    checkedInMemberIds: ['usr-member-2', 'usr-member-3'],
  },
  {
    id: 'cls-3',
    title: 'Power Flow & Mobility',
    discipline: 'Yoga',
    description: 'Dynamic Vinyasa flow targeting hip flexors, shoulders, and core stability.',
    trainerId: 'usr-trainer-3',
    day: 'Tue',
    startTime: '18:00',
    endTime: '19:00',
    capacity: 15,
    bookedMemberIds: ['usr-member-1', 'usr-member-4'],
    waitlistMemberIds: [],
    checkedInMemberIds: [],
  },
  {
    id: 'cls-4',
    title: 'Lunchtime Tabata Express',
    discipline: 'HIIT',
    description: '20 seconds on, 10 seconds off. Fast-paced full-body conditioning.',
    trainerId: 'usr-trainer-1',
    day: 'Wed',
    startTime: '12:30',
    endTime: '13:15',
    capacity: 12,
    bookedMemberIds: ['usr-member-2', 'usr-member-5'],
    waitlistMemberIds: [],
    checkedInMemberIds: [],
  },
  {
    id: 'cls-5',
    title: 'Boxing Conditioning & Core',
    discipline: 'Boxing',
    description: 'Non-contact boxing footwork paired with grueling core circuits.',
    trainerId: 'usr-trainer-2',
    day: 'Thu',
    startTime: '17:30',
    endTime: '18:30',
    capacity: 10,
    bookedMemberIds: ['usr-member-1', 'usr-member-2', 'usr-member-3', 'usr-member-4', 'usr-member-5'],
    waitlistMemberIds: [],
    checkedInMemberIds: [],
  },
  {
    id: 'cls-6',
    title: 'Friday Fight Club Circuit',
    discipline: 'HIIT',
    description: 'Team-based partner stations mixing battle ropes, rowers, and heavy bags.',
    trainerId: 'usr-trainer-1',
    day: 'Fri',
    startTime: '17:00',
    endTime: '18:00',
    capacity: 14,
    bookedMemberIds: ['usr-member-3', 'usr-member-4'],
    waitlistMemberIds: [],
    checkedInMemberIds: [],
  },
  {
    id: 'cls-7',
    title: 'Saturday Sweat & Stretch',
    discipline: 'Yoga',
    description: 'Deep restorative stretch and breathwork session after a heavy training week.',
    trainerId: 'usr-trainer-3',
    day: 'Sat',
    startTime: '09:00',
    endTime: '10:00',
    capacity: 15,
    bookedMemberIds: ['usr-member-1', 'usr-member-2', 'usr-member-5'],
    waitlistMemberIds: [],
    checkedInMemberIds: [],
  },
];
```

---

## 4. Ready-to-Paste Context Provider (`src/context/GymContext.tsx`)

> **Setup:** Wrap `{children}` in `src/app/layout.tsx` with `<GymProvider>`.

```tsx
'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, GymClass, Role } from '@/types/gym';
import { SEED_USERS, SEED_CLASSES } from '@/data/mockData';

const STORAGE_KEYS = {
  CLASSES: 'powerhouse_classes_v1',
  CURRENT_USER_ID: 'powerhouse_current_user_v1',
};

export interface BookingResult {
  success: boolean;
  status: 'booked' | 'waitlisted' | 'already_in' | 'error';
  message: string;
}

export type NewClassInput = Omit<
  GymClass,
  'id' | 'bookedMemberIds' | 'waitlistMemberIds' | 'checkedInMemberIds'
>;

interface GymContextValue {
  currentUser: User;
  users: User[];
  classes: GymClass[];
  isLoaded: boolean;
  switchRole: (role: Role) => void;
  loginAsUser: (userId: string) => void;
  bookClass: (classId: string, memberId?: string) => BookingResult;
  cancelBooking: (classId: string, memberId?: string) => void;
  getMemberBookings: (memberId?: string) => { confirmed: GymClass[]; waitlisted: GymClass[] };
  toggleCheckIn: (classId: string, memberId: string) => void;
  addClass: (newClass: NewClassInput) => void;
  updateClass: (classId: string, updates: Partial<GymClass>) => void;
  deleteClass: (classId: string) => void;
  getTrainerById: (trainerId: string) => User | undefined;
  getUserById: (userId: string) => User | undefined;
  resetDemo: () => void;
}

const GymContext = createContext<GymContextValue | undefined>(undefined);

export function GymProvider({ children }: { children: React.ReactNode }) {
  const [users] = useState<User[]>(SEED_USERS);
  const [classes, setClasses] = useState<GymClass[]>(SEED_CLASSES);
  const [currentUserId, setCurrentUserId] = useState<string>('usr-member-1');
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Hydrate from localStorage on client mount
  useEffect(() => {
    try {
      const savedClasses = localStorage.getItem(STORAGE_KEYS.CLASSES);
      const savedUserId = localStorage.getItem(STORAGE_KEYS.CURRENT_USER_ID);
      if (savedClasses) setClasses(JSON.parse(savedClasses));
      if (savedUserId) setCurrentUserId(savedUserId);
    } catch (err) {
      console.error('Failed to load PowerHouse demo data:', err);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Sync changes to localStorage
  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(STORAGE_KEYS.CLASSES, JSON.stringify(classes));
  }, [classes, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER_ID, currentUserId);
  }, [currentUserId, isLoaded]);

  const currentUser =
    users.find((u) => u.id === currentUserId) ||
    users.find((u) => u.role === 'member') ||
    users[0];

  const switchRole = (role: Role) => {
    const defaultUserForRole = users.find((u) => u.role === role);
    if (defaultUserForRole) setCurrentUserId(defaultUserForRole.id);
  };

  const loginAsUser = (userId: string) => {
    if (users.some((u) => u.id === userId)) setCurrentUserId(userId);
  };

  const bookClass = (classId: string, memberId: string = currentUser.id): BookingResult => {
    const target = classes.find((c) => c.id === classId);
    if (!target) {
      return { success: false, status: 'error', message: 'Class not found.' };
    }
    if (
      target.bookedMemberIds.includes(memberId) ||
      target.waitlistMemberIds.includes(memberId)
    ) {
      return {
        success: false,
        status: 'already_in',
        message: 'You are already booked or on the waitlist for this session.',
      };
    }

    const isFull = target.bookedMemberIds.length >= target.capacity;

    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id !== classId) return cls;
        if (isFull) {
          return {
            ...cls,
            waitlistMemberIds: [...cls.waitlistMemberIds, memberId],
          };
        }
        return {
          ...cls,
          bookedMemberIds: [...cls.bookedMemberIds, memberId],
        };
      })
    );

    if (isFull) {
      const position = target.waitlistMemberIds.length + 1;
      return {
        success: true,
        status: 'waitlisted',
        message: `Class is full. Added to waitlist at position #${position}.`,
      };
    }

    return {
      success: true,
      status: 'booked',
      message: 'Spot confirmed! See you on the floor.',
    };
  };

  const cancelBooking = (classId: string, memberId: string = currentUser.id) => {
    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id !== classId) return cls;

        // Case 1: User was on the waitlist
        if (cls.waitlistMemberIds.includes(memberId)) {
          return {
            ...cls,
            waitlistMemberIds: cls.waitlistMemberIds.filter((id) => id !== memberId),
          };
        }

        // Case 2: User had a confirmed spot -> remove & auto-promote #1 waitlist
        if (cls.bookedMemberIds.includes(memberId)) {
          const remainingBooked = cls.bookedMemberIds.filter((id) => id !== memberId);
          const remainingCheckedIn = cls.checkedInMemberIds.filter((id) => id !== memberId);
          const [nextInLine, ...restWaitlist] = cls.waitlistMemberIds;

          return {
            ...cls,
            bookedMemberIds: nextInLine
              ? [...remainingBooked, nextInLine]
              : remainingBooked,
            waitlistMemberIds: restWaitlist,
            checkedInMemberIds: remainingCheckedIn,
          };
        }

        return cls;
      })
    );
  };

  const getMemberBookings = (memberId: string = currentUser.id) => ({
    confirmed: classes.filter((c) => c.bookedMemberIds.includes(memberId)),
    waitlisted: classes.filter((c) => c.waitlistMemberIds.includes(memberId)),
  });

  const toggleCheckIn = (classId: string, memberId: string) => {
    setClasses((prev) =>
      prev.map((cls) => {
        if (cls.id !== classId) return cls;
        const alreadyCheckedIn = cls.checkedInMemberIds.includes(memberId);
        return {
          ...cls,
          checkedInMemberIds: alreadyCheckedIn
            ? cls.checkedInMemberIds.filter((id) => id !== memberId)
            : [...cls.checkedInMemberIds, memberId],
        };
      })
    );
  };

  const addClass = (newClass: NewClassInput) => {
    const created: GymClass = {
      ...newClass,
      id: `cls-${Date.now()}`,
      bookedMemberIds: [],
      waitlistMemberIds: [],
      checkedInMemberIds: [],
    };
    setClasses((prev) => [...prev, created]);
  };

  const updateClass = (classId: string, updates: Partial<GymClass>) => {
    setClasses((prev) =>
      prev.map((cls) => (cls.id === classId ? { ...cls, ...updates } : cls))
    );
  };

  const deleteClass = (classId: string) => {
    setClasses((prev) => prev.filter((cls) => cls.id !== classId));
  };

  const getTrainerById = (trainerId: string) =>
    users.find((u) => u.id === trainerId);

  const getUserById = (userId: string) =>
    users.find((u) => u.id === userId);

  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEYS.CLASSES);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER_ID);
    setClasses(SEED_CLASSES);
    setCurrentUserId('usr-member-1');
  };

  return (
    <GymContext.Provider
      value={{
        currentUser,
        users,
        classes,
        isLoaded,
        switchRole,
        loginAsUser,
        bookClass,
        cancelBooking,
        getMemberBookings,
        toggleCheckIn,
        addClass,
        updateClass,
        deleteClass,
        getTrainerById,
        getUserById,
        resetDemo,
      }}
    >
      {children}
    </GymContext.Provider>
  );
}

export function useGym() {
  const ctx = useContext(GymContext);
  if (!ctx) throw new Error('useGym must be used inside a <GymProvider>');
  return ctx;
}
```

---

## 5. Quick Usage Examples for Each Dev

### Dev 1 (Role Switcher & Reset Button)
```tsx
const { currentUser, switchRole, resetDemo } = useGym();
// Switch roles in navbar:
<button onClick={() => switchRole('admin')}>View as Tumelo (Admin)</button>
// Reset demo in footer:
<button onClick={resetDemo}>Reset Demo Data</button>
```

### Dev 2 (Timetable & Booking Modal)
```tsx
const { classes, currentUser, bookClass, cancelBooking, getMemberBookings } = useGym();

// Book or join waitlist automatically:
const result = bookClass('cls-2'); // returns { success, status, message }

// Cancel & auto-promote next waitlisted member:
cancelBooking('cls-2');
```

### Dev 3 (Trainer Check-In & Admin CRUD)
```tsx
const { classes, toggleCheckIn, addClass, deleteClass, getUserById } = useGym();

// Toggle check-in on trainer roster:
toggleCheckIn('cls-1', 'usr-member-1');

// Add a new class in /admin:
addClass({
  title: 'Evening Boxing Sparring',
  discipline: 'Boxing',
  description: 'Controlled technical sparring.',
  trainerId: 'usr-trainer-2',
  day: 'Wed',
  startTime: '18:30',
  endTime: '19:30',
  capacity: 10,
});
```
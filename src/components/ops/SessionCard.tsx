'use client';

import { useState } from 'react';
import type { GymClass } from '@/types/gym';
import RosterList from './RosterList';

export default function SessionCard({ cls }: { cls: GymClass }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg bg-neutral-900 p-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between text-left"
      >
        <div>
          <p className="text-lg font-bold text-white">{cls.title}</p>
          <p className="text-sm text-neutral-400">
            {cls.discipline} · {cls.day} · {cls.startTime}–{cls.endTime}
          </p>
        </div>
        <div className="text-right text-sm text-neutral-300">
          <p>
            {cls.bookedMemberIds.length}/{cls.capacity} booked
          </p>
          <p>{open ? 'Hide roster ▲' : 'Show roster ▼'}</p>
        </div>
      </button>

      {open && (
        <div className="mt-4 border-t border-neutral-700 pt-4">
          <RosterList cls={cls} />
        </div>
      )}
    </div>
  );
}
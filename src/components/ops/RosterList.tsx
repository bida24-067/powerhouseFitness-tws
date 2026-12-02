'use client';

import { useGym } from '@/context/GymContext';
import type { GymClass } from '@/types/gym';
import CheckInRow from './CheckInRow';

export default function RosterList({ cls }: { cls: GymClass }) {
  const { getUserById, toggleCheckIn } = useGym();

  return (
    <div className="space-y-4">
      <p className="font-semibold text-white">
        {cls.checkedInMemberIds.length}/{cls.bookedMemberIds.length} Checked In
      </p>

      <div className="space-y-2">
        {cls.bookedMemberIds.map((memberId) => (
          <CheckInRow
            key={memberId}
            name={getUserById(memberId)?.name ?? 'Unknown member'}
            checkedIn={cls.checkedInMemberIds.includes(memberId)}
            onToggle={() => toggleCheckIn(cls.id, memberId)}
          />
        ))}
      </div>

      {cls.waitlistMemberIds.length > 0 && (
        <div>
          <p className="mb-2 text-sm text-neutral-400">Waitlist</p>
          <ol className="list-inside list-decimal space-y-1 text-neutral-300">
            {cls.waitlistMemberIds.map((memberId) => (
              <li key={memberId}>{getUserById(memberId)?.name ?? 'Unknown member'}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
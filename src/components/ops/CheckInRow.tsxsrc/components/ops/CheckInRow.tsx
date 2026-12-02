type CheckInRowProps = {
  name: string;
  checkedIn: boolean;
  onToggle: () => void;
};

export default function CheckInRow({ name, checkedIn, onToggle }: CheckInRowProps) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-neutral-800 px-4 py-3">
      <span className="text-white">{name}</span>
      <button
        onClick={onToggle}
        className={`rounded-full px-4 py-1 text-sm font-semibold ${
          checkedIn ? 'bg-green-600 text-white' : 'bg-neutral-600 text-neutral-200'
        }`}
      >
        {checkedIn ? 'Checked In' : 'Check In'}
      </button>
    </div>
  );
}
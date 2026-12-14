export default function SeatsBar({ booked, seats }: { booked: number; seats: number }) {
  const percent = Math.round((booked / seats) * 100);
  const isFull = booked >= seats;

  return (
    <div>
      <div className="h-2 w-full rounded-full bg-gray-200">
        <div
          className={isFull ? "h-2 rounded-full bg-red-500" : "h-2 rounded-full bg-blue-500"}
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-1 text-xs text-gray-500">
        {booked} / {seats} seats booked
      </p>
    </div>
  );
}

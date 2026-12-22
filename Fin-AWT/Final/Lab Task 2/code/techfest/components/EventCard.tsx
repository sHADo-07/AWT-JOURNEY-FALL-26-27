"use client";

import { useRouter } from "next/navigation";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type Event = {
  id: number;
  title: string;
  category: string;
  date: string;
  venue: string;
  seats: number;
  booked: number;
};

export default function EventCard({ event }: { event: Event }) {
  const router = useRouter();
  const isFull = event.booked >= event.seats;

  return (
    <div className="rounded-xl border bg-white p-5 shadow hover:shadow-xl transition-shadow">
      <CategoryBadge category={event.category} />
      <h3 className="mt-3 text-lg font-bold text-slate-800">{event.title}</h3>
      <p className="mt-1 text-sm text-gray-600">📅 {event.date}</p>
      <p className="text-sm text-gray-600">📍 {event.venue}</p>

      <div className="mt-4">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      <button
        disabled={isFull}
        onClick={() => router.push("/techfest/register")}
        className="mt-4 w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
      >
        {isFull ? "Sold out" : "Book"}
      </button>
    </div>
  );
}

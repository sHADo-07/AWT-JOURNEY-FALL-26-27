import Link from "next/link";
import { events, categories } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage() {
  // All numbers are calculated from data.ts
  const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
  const totalBooked = events.reduce((sum, e) => sum + e.booked, 0);

  const stats = [
    { label: "Events", value: events.length },
    { label: "Categories", value: categories.length - 1 },
    { label: "Seats Left", value: totalSeats - totalBooked },
  ];

  const featured = events.slice(0, 3);

  return (
    <div className="space-y-10">
      <section className="bg-gradient-to-r from-sky-600 to-indigo-700 rounded-2xl p-10 text-white">
        <h1 className="text-4xl md:text-5xl font-bold">AIUB Tech Fest 2026</h1>
        <p className="mt-3 text-sky-100">Code, build and showcase with the best minds at AIUB.</p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 hover:bg-sky-100"
        >
          Register now
        </Link>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border bg-white p-6 text-center shadow">
            <p className="text-3xl font-bold text-indigo-700">{stat.value}</p>
            <p className="mt-1 text-gray-600">{stat.label}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold text-slate-800">Featured Events</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}

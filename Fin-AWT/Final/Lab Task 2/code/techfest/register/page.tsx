"use client";

import { useState } from "react";
import { events } from "../data";

const emptyForm = { name: "", email: "", eventId: "" };

const inputNormal =
  "w-full rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";
const inputError =
  "w-full rounded-lg border border-red-500 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

export default function RegisterPage() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successEvent, setSuccessEvent] = useState("");

  // Only events that still have seats can be chosen
  const availableEvents = events.filter((e) => e.booked < e.seats);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!form.email.includes("@")) newErrors.email = "Enter a valid email";
    if (!form.eventId) newErrors.eventId = "Please choose an event";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      const chosen = events.find((ev) => ev.id === Number(form.eventId));
      setSuccessEvent(chosen ? chosen.title : "");
      setForm(emptyForm);
    } else {
      setSuccessEvent("");
    }
  }

  return (
    <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 shadow-lg">
      <h1 className="mb-6 text-2xl font-bold text-slate-800">Register for an Event</h1>

      {successEvent && (
        <div className="mb-6 rounded-lg border border-green-300 bg-green-50 p-4 text-green-800">
          ✅ Registration successful for <strong>{successEvent}</strong>!
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Full Name</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className={errors.name ? inputError : inputNormal}
          />
          {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? inputError : inputNormal}
          />
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">Event</label>
          <select
            name="eventId"
            value={form.eventId}
            onChange={handleChange}
            className={errors.eventId ? inputError : inputNormal}
          >
            <option value="">-- Select an event --</option>
            {availableEvents.map((ev) => (
              <option key={ev.id} value={ev.id}>
                {ev.title} ({ev.date})
              </option>
            ))}
          </select>
          {errors.eventId && <p className="mt-1 text-sm text-red-600">{errors.eventId}</p>}
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}

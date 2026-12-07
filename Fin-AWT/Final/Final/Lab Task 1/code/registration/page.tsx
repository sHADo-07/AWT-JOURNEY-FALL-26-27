import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

export default function HomePage() {
  return (
    <>
      <div className="card">
        <h1>Welcome, {student.name}</h1>
        <p><strong>ID:</strong> {student.id}</p>
        <p><strong>Completed courses:</strong> {student.completed.join(", ")}</p>
      </div>

      <div className="card">
        <h2>Registration Rules</h2>
        <ol>
          <li>No duplicate: you cannot take a course you already registered.</li>
          <li>Prerequisite: every prerequisite must be in your completed courses.</li>
          <li>Seat limit: the course must have fewer than {MAX_SEATS} students.</li>
          <li>Credit limit: total registered credits must be {MAX_CREDITS} or less.</li>
        </ol>
        <Link className="btn" href="/registration/register">Start Registration</Link>
      </div>
    </>
  );
}

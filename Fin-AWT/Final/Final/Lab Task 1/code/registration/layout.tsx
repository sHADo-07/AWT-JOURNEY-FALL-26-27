import Link from "next/link";
import type { ReactNode } from "react";

export default function RegistrationLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <nav className="nav">
        <span className="brand" style={{ color: "#fff", fontWeight: "bold" }}>
          AIUB Registration
        </span>
        <Link href="/registration">Home</Link>
        <Link href="/registration/courses">Courses</Link>
        <Link href="/registration/register">Register</Link>
      </nav>
      <main className="container">{children}</main>
    </>
  );
}

import Link from "next/link";

const links = [
  { href: "/techfest", label: "Home" },
  { href: "/techfest/events", label: "Events" },
  { href: "/techfest/register", label: "Register" },
];

export default function TechFestLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="flex justify-between items-center bg-slate-900 text-white px-6 py-4">
        <Link href="/techfest" className="text-lg font-bold">
          AIUB Tech Fest
        </Link>
        <div className="flex gap-4 text-sm md:gap-6 md:text-base">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-sky-400">
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}

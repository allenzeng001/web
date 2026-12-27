"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/resume", label: "Resume" },
  { href: "/top-5s", label: "Top 5s" },
  { href: "/projects", label: "Projects" },
  { href: "/photography", label: "Photography" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const path = usePathname();
  return (
    <header className="nav">
      <div className="nav-inner">
        <Link href="/" className="mark" aria-label="Home">
          <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#1f3f77" />
            <path d="M0 17c4-4 8-4 12 0s8 4 12 0 6-3 8-2v17H0z" fill="#8fa9d6" />
            <path d="M0 23c4-4 8-4 12 0s8 4 12 0 6-3 8-2v11H0z" fill="#e6edf9" />
          </svg>
        </Link>
        <nav aria-label="Main">
          <ul>
            {links.map((l) => {
              const active = l.href === "/" ? path === "/" : path.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link href={l.href} aria-current={active ? "page" : undefined}>{l.label}</Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}

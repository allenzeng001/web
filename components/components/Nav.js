"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Sprite from "./Sprite";

const items = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/resume", label: "Resume", icon: "pdf" },
  { href: "/top-5s", label: "Top 5s", icon: "list" },
  { href: "/projects", label: "Projects", icon: "folder" },
  { href: "/photography", label: "Photography", icon: "image" },
  { href: "/contact", label: "Contact", icon: "mail" },
];

// The taskbar along the bottom of the screen.
export default function Nav() {
  const path = usePathname();
  return (
    <nav className="taskbar" aria-label="Main">
      <ul>
        {items.map((it) => {
          const active = it.href === "/" ? path === "/" : path.startsWith(it.href);
          return (
            <li key={it.href}>
              <Link href={it.href} aria-current={active ? "page" : undefined} title={it.label}>
                <Sprite name={it.icon} size={22} />
                <span className="tb-label">{it.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

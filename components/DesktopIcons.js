"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import Sprite from "./Sprite";

const files = [
  { href: "/resume", label: "Resume", icon: "pdf" },
  { href: "/top-5s", label: "Top 5s", icon: "list" },
  { href: "/projects", label: "Projects", icon: "folder" },
  { href: "/photography", label: "Photography", icon: "image" },
  { href: "/contact", label: "Contact", icon: "mail" },
];

// Desktop icons: click to select, double-click (or press Enter, or tap on a touch screen) to open.
export default function DesktopIcons() {
  const [selected, setSelected] = useState(null);
  const pointer = useRef("mouse");

  function onFileClick(e, href) {
    if (pointer.current === "mouse" && e.detail === 1) {
      e.preventDefault(); // first click only selects
      setSelected(href);
    }
  }

  function onFieldClick(e) {
    if (!e.target.closest(".file")) setSelected(null);
  }

  return (
    <div className="icon-field" onClick={onFieldClick}>
      <nav aria-label="Pages">
        <ul className="icons">
          {files.map((f) => (
            <li key={f.href}>
              <Link
                href={f.href}
                className={`file${selected === f.href ? " selected" : ""}`}
                onPointerDown={(e) => { pointer.current = e.pointerType || "mouse"; }}
                onClick={(e) => onFileClick(e, f.href)}
                onFocus={() => setSelected(f.href)}
              >
                <Sprite name={f.icon} size={72} />
                <span>{f.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

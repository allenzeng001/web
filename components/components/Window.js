"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Sprite from "./Sprite";

const PAGES = [
  { path: "/resume", title: "Resume", icon: "pdf" },
  { path: "/top-5s", title: "Top 5s", icon: "list" },
  { path: "/projects", title: "Projects", icon: "folder" },
  { path: "/photography", title: "Photography", icon: "image" },
  { path: "/contact", title: "Contact", icon: "mail" },
];

// The home page is the bare "desktop". Every other page opens inside a window.
export default function Window({ children, name }) {
  const path = usePathname();
  const page = PAGES.find((p) => path.startsWith(p.path));

  if (!page) return <main className="desktop">{children}</main>;

  return (
    <div className="stage">
      <div className="window">
        <div className="titlebar">
          <span className="tb-title">
            <Sprite name={page.icon} size={18} />
            {page.title}
          </span>
          <span className="controls">
            <span className="ctl min" aria-hidden="true" />
            <span className="ctl max" aria-hidden="true" />
            <Link href="/" className="ctl close" aria-label="Close window and return home">&times;</Link>
          </span>
        </div>
        <main className="window-body">{children}</main>
        <div className="statusbar">
          <span>{name}</span>
          <span>Filler status text</span>
        </div>
      </div>
    </div>
  );
}

"use client";
import { usePathname } from "next/navigation";

// The home page is open and airy; every other page sits on a clean white sheet.
export default function Frame({ children, name }) {
  const path = usePathname();
  if (path === "/") return <main className="home">{children}</main>;
  return (
    <main className="sheet-wrap">
      <div className="sheet">
        {children}
        <footer className="sheet-foot">
          <span>{name}</span>
          <span>Filler footer text</span>
        </footer>
      </div>
    </main>
  );
}

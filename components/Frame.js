"use client";
import { usePathname } from "next/navigation";

// The home page is open and airy; every other page sits on a clean white sheet.
export default function Frame({ children }) {
  const path = usePathname();
  if (path === "/") return <main className="home">{children}</main>;
  return (
    <main className="sheet-wrap">
      <div className="sheet">{children}</div>
    </main>
  );
}

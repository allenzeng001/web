import { Figtree } from "next/font/google";
import Nav from "../components/Nav";
import Scene from "../components/Scene";
import Window from "../components/Window";
import { site } from "../data/site";
import "./globals.css";

const font = Figtree({ subsets: ["latin"], variable: "--font-body" });

// Browser tab titles: just the page name, like "Resume" (no site name).
export const metadata = {
  title: { default: "Home", template: "%s" },
  description: site.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <Scene />
        <Window name={site.name}>{children}</Window>
        <Nav />
      </body>
    </html>
  );
}

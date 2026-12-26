import { Inter, Instrument_Serif } from "next/font/google";
import Frame from "../components/Frame";
import Nav from "../components/Nav";
import Scene from "../components/Scene";
import { site } from "../data/site";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Instrument_Serif({ weight: "400", subsets: ["latin"], variable: "--font-display" });

// Browser tab titles: just the page name, like "Resume" (no site name).
export const metadata = {
  title: { default: "Home", template: "%s" },
  description: site.tagline,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>
        <Scene />
        <Nav />
        <Frame name={site.name}>{children}</Frame>
      </body>
    </html>
  );
}

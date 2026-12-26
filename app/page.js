import Link from "next/link";
import Sprite from "../components/Sprite";

// Edit this: a short intro about you.
const intro =
  "Hello, and welcome to my website. My name is Allen, I'm a scientist currently located in Madison, WI. This is where I keep some of the projects I have been working on.";

const sections = [
  { href: "/resume", title: "Resume", text: "Filler text: experience and education.", icon: "file" },
  { href: "/top-5s", title: "Top 5s", text: "Filler text: a few personal favorites.", icon: "list" },
  { href: "/projects", title: "Projects", text: "Filler text: selected work to download.", icon: "folder" },
  { href: "/photography", title: "Photography", text: "Filler text: images I've taken.", icon: "camera" },
  { href: "/contact", title: "Contact", text: "Filler text: how to reach me.", icon: "mail" },
];

export default function Home() {
  return (
    <>
      <h1 className="sr">Home</h1>
      <div className="hero">
        <div className="hero-copy">
          <p className="statement">{intro}</p>
          <div className="actions">
            <Link href="/resume" className="btn">View resume</Link>
            <Link href="/contact" className="btn secondary">Get in touch</Link>
          </div>
        </div>
        <nav aria-label="Pages">
          <ul className="cards">
            {sections.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="card">
                  <Sprite name={s.icon} size={26} />
                  <strong>{s.title}</strong>
                  <span>{s.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}

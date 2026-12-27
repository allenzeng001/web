import Link from "next/link";
import Sprite from "../components/Sprite";

// Edit this: a short intro about you.
const intro =
  "Hi, I'm Allen. Welcome to my website.";

const sections = [
  { href: "/resume", title: "Resume", icon: "file" },
  { href: "/top-5s", title: "Top 5s", icon: "list" },
  { href: "/projects", title: "Projects", icon: "folder" },
  { href: "/photography", title: "Photography", icon: "camera" },
  { href: "/contact", title: "Contact", icon: "mail" },
];

export default function Home() {
  return (
    <>
      <h1 className="sr">Home</h1>
      <div className="hero">
        <div className="hero-copy">
          <p className="statement">{intro}</p>
          <div className="actions">
            <Link href="/contact" className="btn">Get in touch</Link>
          </div>
        </div>
        <nav aria-label="Pages">
          <ul className="cards">
            {sections.map((s) => (
              <li key={s.href}>
                <Link href={s.href} className="card">
                  <Sprite name={s.icon} size={44} />
                  <strong>{s.title}</strong>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}

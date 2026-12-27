import Sprite from "../../components/Sprite";
import { site } from "../../data/site";

export const metadata = { title: "Photography" };

export default function Photography() {
  const url = site.photographyUrl;
  return (
    <>
      <h1>Photography</h1>
      <section className="panel">
        <p>My photography lives on its own site. The link below will send you there. Below are a few photos from my site.</p>
        {url ? (
          <a className="btn" href={url} target="_blank" rel="noopener noreferrer">Visit my photography site</a>
        ) : (
          <span className="btn" aria-disabled="true">Link coming soon</span>
        )}
      </section>
      <div className="grid photos" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="frame"><Sprite name="image" scale={5} /></div>
        ))}
      </div>
    </>
  );
}

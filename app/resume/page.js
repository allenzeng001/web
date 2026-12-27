import { site } from "../../data/site";

export const metadata = { title: "Resume" };

export default function Resume() {
  return (
    <>
      <h1>Resume</h1>
      <p>
        <a className="btn" href={site.resumeFile} download="Allen_Zeng_Resume.pdf">Download resume</a>
      </p>
      <section className="panel viewer">
        <iframe src={site.resumeFile} title="Resume preview" />
        <p className="note">Can't see the preview? Use the download button above.</p>
      </section>
    </>
  );
}

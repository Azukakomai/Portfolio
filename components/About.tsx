import { FileText } from "lucide-react";
import Reveal from "@/components/Reveal";
import { about, site } from "@/lib/content";

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="about__shadow" />

      <div className="about__container container-portfolio grid">
        <Reveal className="about__data" origin="left">
          <h2 className="section__title">
            <span>{about.titleTop}</span>
            <br />
            {about.titleBottom}
          </h2>

          {about.paragraphs.map((segments, index) => (
            <p key={index} className="about__description">
              {segments.map((segment, segmentIndex) =>
                segment.highlight ? (
                  <b key={segmentIndex}>{segment.text}</b>
                ) : (
                  <span key={segmentIndex}>{segment.text}</span>
                ),
              )}
            </p>
          ))}

          <a
            href={site.resumePath}
            download="Mohammad-Azka-Khairur-Rahman-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="button focus-ring"
          >
            Resume <FileText size="1em" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal className="about__image" origin="right">
          <div className="blob-animate" />
          <div className="blob-animate" />
          <img
            src={about.image}
            alt="Mohammad Azka"
            className="about__perfil"
          />
        </Reveal>
      </div>
    </section>
  );
}

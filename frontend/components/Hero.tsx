import { FileText } from "lucide-react";
import AnimatedRoleText from "@/components/AnimatedRoleText";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import Reveal from "@/components/Reveal";
import { hero, site } from "@/lib/content";

export default function Hero() {
  return (
    <section className="home section" aria-label="Introduction">
      <div className="home__shadow" />

      <div className="home__container container-portfolio grid">
        <Reveal className="home__data" delay={900} origin="bottom">
          <h3 className="home__greeting">{hero.greeting}</h3>
          <h1 className="home__name">
            {hero.firstName} <br /> {hero.lastName}
          </h1>
        </Reveal>

        <Reveal className="home__image">
          <div className="blob-animate" />
          <img
            src={hero.portrait}
            alt="Portrait of Mohammad Azka"
            className="home__perfil"
            draggable={false}
          />
        </Reveal>

        <Reveal className="home__info" delay={1200} origin="bottom">
          <h3 className="home__split">{hero.titleSmall}</h3>
          <h2 className="home__profession-1">
            <AnimatedRoleText text={hero.titleAccent} />
          </h2>
          <h2 className="home__profession-2">
            <AnimatedRoleText text={hero.titleMain} />
          </h2>
        </Reveal>

        <Reveal className="home__social" delay={1500}>
          <a
            href={site.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="home__social-link focus-ring rounded-sm"
          >
            <LinkedInIcon />
          </a>
          <a
            href={site.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="home__social-link focus-ring rounded-sm"
          >
            <GitHubIcon />
          </a>
          <a
            href={site.resumePath}
            download="Mohammad-Azka-Khairur-Rahman-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            aria-label="Download resume"
            className="home__social-link focus-ring rounded-sm"
          >
            <FileText size="1em" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal className="home__cv" delay={1500}>
          <a
            href={site.resumePath}
            download="Mohammad-Azka-Khairur-Rahman-Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="focus-ring rounded-sm"
          >
            RESUME <FileText size="1em" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

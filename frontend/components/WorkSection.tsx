import {
  Award,
  Brain,
  Code2,
  LineChart,
  Medal,
  ShieldCheck,
  Sparkles,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import ContactSection from "@/components/ContactSection";
import ExperienceTabs from "@/components/ExperienceTabs";
import ProjectCarousel from "@/components/ProjectCarousel";
import Rhythm from "@/components/Rhythm";
import {
  about,
  contact,
  highlights,
  site,
  skillRows,
  workSectionLabel,
  type Highlight,
} from "@/lib/content";
import styles from "./WorkSection.module.css";

const highlightIcons: Record<Highlight["icon"], LucideIcon> = {
  trophy: Trophy,
  award: Award,
  medal: Medal,
  code: Code2,
  brain: Brain,
  sparkles: Sparkles,
  chart: LineChart,
  shield: ShieldCheck,
};

export default function WorkSection() {
  return (
    <main id="work" className={styles.main}>
      <div className={styles.label}>{workSectionLabel}</div>
      <Rhythm className={styles.rhythm} />

      <section id="about" className={styles.section}>
        <div className={styles.grid}>
          <h2 className={styles.title}>
              {about.titleTop}
              <br />
              {about.titleBottom}
          </h2>
          <div className={styles.portraitFrame}>
            <img
              className={styles.portrait}
              src={about.image}
              alt="Mohammad Azka"
              loading="lazy"
            />
          </div>

          <div className={styles.aboutBody}>
            {about.paragraphs.map((segments, index) => (
              <p key={index} className={styles.aboutText}>
                {segments.map((segment, segmentIndex) =>
                  segment.highlight ? (
                    <strong key={segmentIndex}>{segment.text}</strong>
                  ) : (
                    <span key={segmentIndex}>{segment.text}</span>
                  ),
                )}
              </p>
            ))}
            <a
              className={styles.textLink}
              href={site.resumePath}
              download="Mohammad-Azka-Khairur-Rahman-Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Download resume ↗
            </a>
          </div>
        </div>
      </section>

      <section id="projects" className={styles.section}>
        <div className={styles.grid}>
          <h2 className={styles.title}>
            Projects
            <br />
            I have built.
          </h2>

          <ProjectCarousel />
        </div>
      </section>

      <section id="experience" className={styles.section}>
        <div className={styles.grid}>
          <h2 className={styles.title}>
            My work
            <br />
            experience.
          </h2>
          <ExperienceTabs />
        </div>
      </section>

      <section id="highlights" className={styles.section}>
        <div className={styles.grid}>
          <h2 className={styles.title}>
            Achievements &amp;
            <br />
            certifications.
          </h2>
          <div className={styles.highlightGrid}>
            {highlights.map((item) => {
              const Icon = highlightIcons[item.icon];
              return (
                <article key={item.title} className={styles.highlight}>
                  <div className={styles.highlightHead}>
                    <Icon
                      className={styles.highlightIcon}
                      size="1.15em"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className={styles.highlightTitle}>{item.title}</h3>
                      <p className={styles.highlightMeta}>{item.meta}</p>
                    </div>
                  </div>
                  <p className={styles.highlightDesc}>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="skills" className={styles.section}>
        <div className={styles.grid}>
          <h2 className={styles.title}>
            Skills &amp;
            <br />
            technologies.
          </h2>
          <div className={styles.skillGrid}>
            {skillRows.flat().map((skill) => (
              <article key={skill.name} className={styles.skill}>
                <h3 className={styles.skillName}>{skill.name}</h3>
                <p className={styles.skillDesc}>{skill.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className={styles.contact}>
        <div className={styles.grid}>
          <div>
            <h2 className={styles.title}>
              Let&apos;s
              <br />
              talk.
            </h2>
            <p className={styles.contactLead}>{contact.description}</p>
          </div>
          <ContactSection />
        </div>
      </section>
    </main>
  );
}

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
import Reveal from "@/components/Reveal";
import { highlights, type Highlight } from "@/lib/content";

const iconMap: Record<Highlight["icon"], LucideIcon> = {
  trophy: Trophy,
  award: Award,
  medal: Medal,
  code: Code2,
  brain: Brain,
  sparkles: Sparkles,
  chart: LineChart,
  shield: ShieldCheck,
};

export default function Highlights() {
  return (
    <section id="highlights" className="highlights section">
      <h2 className="section__title">
        <span>Achievements &amp;</span>
        <br />
        Certifications
      </h2>

      <Reveal className="highlights__container container-portfolio grid">
        {highlights.map((item) => {
          const Icon = iconMap[item.icon];

          return (
            <article key={item.title} className="highlights__card">
              <div className="blob" />
              <div className="highlights__data">
                <Icon
                  className="highlights__icon"
                  size="1em"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <h3 className="highlights__name">{item.title}</h3>
                <p className="highlights__meta">{item.meta}</p>
                <p>{item.description}</p>
              </div>
            </article>
          );
        })}
      </Reveal>
    </section>
  );
}

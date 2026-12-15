import Reveal from "@/components/Reveal";
import { skillRows } from "@/lib/content";

export default function Skills() {
  return (
    <section id="skills" className="testimonials section">
      <h2 className="section__title">
        <span>Skills &amp;</span>
        <br />
        Technologies
      </h2>

      <Reveal className="testimonials__container container-portfolio grid">
        {skillRows.map((row, rowIndex) => (
          <div
            key={rowIndex}
            className={`testimonials__content ${
              rowIndex % 2 === 1 ? "testimonials__reverse" : ""
            }`}
          >
            {[...row, ...row].map((skill, index) => (
              <article
                key={`${rowIndex}-${index}-${skill.name}`}
                className="testimonials__card"
                aria-hidden={index >= row.length ? true : undefined}
              >
                <div className="blob" />
                <div className="testimonials__data">
                  <img
                    src={skill.badge}
                    alt={index >= row.length ? "" : skill.name}
                    className="testimonials__img"
                  />
                  <h2 className="testimonials__name">{skill.name}</h2>
                  <p>{skill.description}</p>
                </div>
              </article>
            ))}
          </div>
        ))}
      </Reveal>
    </section>
  );
}

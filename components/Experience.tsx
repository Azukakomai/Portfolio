"use client";

import { useState } from "react";
import { BriefcaseBusiness, GraduationCap, UsersRound } from "lucide-react";
import Reveal from "@/components/Reveal";
import { experienceTabs, type ExperienceTab } from "@/lib/content";

const icons = {
  briefcase: BriefcaseBusiness,
  graduation: GraduationCap,
  team: UsersRound,
} satisfies Record<ExperienceTab["icon"], typeof BriefcaseBusiness>;

export default function Experience() {
  const [activeTab, setActiveTab] = useState(experienceTabs[0].id);

  return (
    <section id="experience" className="work section">
      <h2 className="section__title">
        <span>My Work</span>
        <br />
        Experience
      </h2>

      <Reveal className="work__container container-portfolio grid">
        <div className="work__tabs" role="tablist" aria-label="Experience categories">
          {experienceTabs.map((tab) => {
            const Icon = icons[tab.icon];
            const isActive = tab.id === activeTab;

            return (
              <button
                key={tab.id}
                id={`${tab.id}-tab`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`work__button focus-ring rounded-sm ${
                  isActive ? "work-active" : ""
                }`}
              >
                {tab.label}
                <Icon size="1em" strokeWidth={1.5} aria-hidden="true" />
              </button>
            );
          })}
        </div>

        <div className="work__area">
          <div className="work__line" aria-hidden="true" />

          {experienceTabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <div
                key={tab.id}
                id={tab.id}
                role="tabpanel"
                aria-labelledby={`${tab.id}-tab`}
                data-content=""
                hidden={!isActive}
                className={`work__content ${isActive ? "work-active" : ""}`}
              >
                {tab.items.map((item) => (
                  <article
                    key={`${item.title}-${item.organization}`}
                    className="work__card"
                  >
                    <div className="work__data">
                      <div>
                        <h1 className="work__title">{item.title}</h1>
                        <h3 className="work__subtitle">{item.organization}</h3>
                      </div>
                      <h2 className="work__year">
                        {item.year}
                        <br />
                        <span>{item.period}</span>
                      </h2>
                    </div>
                    <p className="work__description">{item.description}</p>
                  </article>
                ))}
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}

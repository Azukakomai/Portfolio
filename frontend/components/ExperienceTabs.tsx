"use client";

import { useState } from "react";
import { BriefcaseBusiness, GraduationCap, UsersRound } from "lucide-react";
import { experienceTabs, type ExperienceTab } from "@/lib/content";
import styles from "./ExperienceTabs.module.css";

const icons = {
  briefcase: BriefcaseBusiness,
  graduation: GraduationCap,
  team: UsersRound,
} satisfies Record<ExperienceTab["icon"], typeof BriefcaseBusiness>;

export default function ExperienceTabs() {
  const [activeTab, setActiveTab] = useState(experienceTabs[0].id);

  return (
    <div>
      <div className={styles.tabs} role="tablist" aria-label="Experience categories">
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
              className={`${styles.tab} ${isActive ? styles.tabActive : ""}`}
            >
              {tab.label}
              <Icon size="1em" strokeWidth={1.5} aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div className={styles.panels}>
        {experienceTabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <div
              key={tab.id}
              id={tab.id}
              role="tabpanel"
              aria-labelledby={`${tab.id}-tab`}
              hidden={!isActive}
              className={styles.panel}
            >
              {tab.items.map((item) => (
                <article
                  key={`${item.title}-${item.organization}`}
                  className={styles.item}
                >
                  <div className={styles.itemHead}>
                    <div>
                      <h3 className={styles.itemTitle}>{item.title}</h3>
                      <p className={styles.itemOrg}>{item.organization}</p>
                    </div>
                    <p className={styles.itemPeriod}>
                      <span className={styles.year}>{item.year}</span>
                      <br />
                      {item.period}
                    </p>
                  </div>
                  <p className={styles.itemDesc}>{item.description}</p>
                </article>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

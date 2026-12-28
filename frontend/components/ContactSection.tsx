"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { contact, site } from "@/lib/content";
import styles from "./ContactSection.module.css";

type CopyTarget = "email" | "phone" | null;

export default function ContactSection() {
  const [copied, setCopied] = useState<CopyTarget>(null);
  const resetTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    },
    [],
  );

  const copyText = async (value: string, target: Exclude<CopyTarget, null>) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(target);
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.actions}>
        <button
          type="button"
          className={styles.primaryButton}
          onClick={() => void copyText(contact.email, "email")}
        >
          {copied === "email" ? "Email copied" : "Copy email"}
          {copied === "email" ? (
            <Check size="1em" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Copy size="1em" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
        <a
          className={styles.secondaryLink}
          href={site.resumePath}
          download="Mohammad-Azka-Khairur-Rahman-Resume.pdf"
          target="_blank"
          rel="noreferrer"
        >
          Resume
          <FileText size="1em" strokeWidth={1.75} aria-hidden="true" />
        </a>
      </div>

      <div className={styles.infoGrid}>
        <div className={styles.cell}>
          <h3 className={styles.cellTitle}>Email</h3>
          <a className={styles.value} href={`mailto:${contact.email}`}>
            {contact.email.split("@")[0]}
            <wbr />@{contact.email.split("@")[1]}
          </a>
        </div>

        <div className={styles.cell}>
          <h3 className={styles.cellTitle}>Location</h3>
          <p className={styles.value}>{contact.location}</p>
        </div>

        <div className={styles.cell}>
          <h3 className={styles.cellTitle}>Social Media</h3>
          <div className={styles.links}>
            <a
              className={styles.link}
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <ArrowUpRight size="1em" strokeWidth={1.5} aria-hidden="true" />
            </a>
            <a
              className={styles.link}
              href={contact.github}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <ArrowUpRight size="1em" strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={styles.cell}>
          <h3 className={styles.cellTitle}>Let&apos;s Talk!</h3>
          <div className={styles.links}>
            <a
              className={styles.link}
              href={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
              <ArrowUpRight size="1em" strokeWidth={1.5} aria-hidden="true" />
            </a>
            <button
              type="button"
              className={styles.link}
              onClick={() => void copyText(contact.phone, "phone")}
            >
              {copied === "phone" ? "Phone copied" : "Phone"}
              {copied === "phone" ? (
                <Check size="1em" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <ArrowUpRight size="1em" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

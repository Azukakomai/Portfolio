"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import Reveal from "@/components/Reveal";
import { contact } from "@/lib/content";

type CopyTarget = "email" | "phone" | null;

export default function Contact() {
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
    <section id="contact" className="contact section">
      <Reveal className="contact__container container-portfolio grid">
        <div className="contact__data">
          <h2 className="section__title">Contact Me</h2>
          <p className="contact__description">{contact.description}</p>
          <button
            type="button"
            id="contact-btn"
            className="button contact__button focus-ring"
            onClick={() => void copyText(contact.email, "email")}
          >
            {copied === "email" ? "Email copied" : "Copy email"}{" "}
            {copied === "email" ? (
              <Check size="1em" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Copy size="1em" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="contact__content grid">
          <div className="contact__info grid">
            <div>
              <h3 className="contact__title">Email</h3>
              <address className="contact__address">{contact.email}</address>
            </div>
            <div>
              <h3 className="contact__title">Location</h3>
              <address className="contact__address">{contact.location}</address>
            </div>
          </div>

          <div className="contact__social">
            <h3 className="contact__title">Social Media</h3>
            <div className="contact__links">
              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact__link focus-ring rounded-sm"
              >
                LinkedIn{" "}
                <ArrowUpRight size="1em" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="contact__link focus-ring rounded-sm"
              >
                GitHub{" "}
                <ArrowUpRight size="1em" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="contact__write">
            <h3 className="contact__title">Let&apos;s Talk!</h3>
            <div className="contact__links">
              <a
                href={contact.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="contact__link focus-ring rounded-sm"
              >
                WhatsApp{" "}
                <ArrowUpRight size="1em" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => void copyText(contact.phone, "phone")}
                className="contact__link focus-ring rounded-sm"
              >
                {copied === "phone" ? "Phone copied" : "Phone"}{" "}
                {copied === "phone" ? (
                  <Check size="1em" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <ArrowUpRight size="1em" strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

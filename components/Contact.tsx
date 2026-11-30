import React from 'react'
import { ArrowUpRight, Mail } from "lucide-react";

const links = [
  { label: "GitHub", href: "https://github.com/OlamideAfunsho" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/olamide-afunsho" },
  { label: "Résumé", href: "/olamide_afunsho_software_engineering_cv.pdf" },
];

const Contact = () => {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 sm:scroll-mt-24 border-t border-[#E2E8F0] py-20 sm:py-28"
    >
      <h2
        id="contact-heading"
        className="font-display text-4xl tracking-tight text-[#0F172A] sm:text-6xl"
      >
        Let&apos;s work together.
      </h2>

      <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#475569]">
        I&apos;m open to full-stack and frontend roles. The quickest way to reach me is email,
        and I usually reply within a day.
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
        <a
          href="mailto:abolamide77@gmail.com"
          className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E293B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
        >
          <Mail aria-hidden className="size-4" />
          abolamide77@gmail.com
        </a>

        <ul aria-label="Other links" className="flex flex-wrap gap-6">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-sm text-sm font-medium text-[#0F172A] underline decoration-[#CBD5E1] underline-offset-4 transition-colors hover:decoration-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F172A]"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
                <ArrowUpRight aria-hidden className="size-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
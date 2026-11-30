import React from 'react'
import { skillGroups } from "@/data/skills";

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-t border-[#E2E8F0] py-20 sm:scroll-mt-24 sm:py-28"
    >
      <h2
        id="about-heading"
        className="font-display text-4xl tracking-tight text-[#0F172A] sm:text-5xl"
      >
        About
      </h2>

      <div className="mt-12 grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-16">
        <div className="space-y-4 text-[17px] leading-relaxed text-[#475569]">
          <p>
            I&apos;m a full-stack engineer based in Lagos. I like work that spans the whole
            product: the interface people see and the backend that keeps it fast and reliable.
          </p>
          <p>
            Recently that has meant shipping a backend in a three-day sprint at Nithub, leading
            the frontend for a team of three on FinanceFlow, and building a crash-safe
            key-value store in Go from scratch to understand how storage engines actually work.
          </p>
          <p>
            I&apos;m looking for a full-stack or frontend role where I can keep learning from
            strong engineers and ship things people use.
          </p>
        </div>

        <dl className="space-y-8">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <dt className="font-mono text-xs uppercase tracking-wider text-[#64748B]">
                {group.title}
              </dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 font-mono text-xs text-[#475569]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};

export default About
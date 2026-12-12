import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "FocusGrid case study — Olamide Afunsho",
  description:
    "How I built FocusGrid, a study app for university students that combines tasks, a timer and notes, and what I learned from the first 20 users.",
};

// ---- Content you can edit ----------------------------------------------

const stack = ["Next.js", "TypeScript", "Supabase", "Clerk", "Tailwind CSS", "shadcn/ui", "Recharts"];

// Fill these in; the page shows the buttons only when the list isn't empty.
const links: { label: string; href: string }[] = [
  { label: "Live site", href: "https://focus-grid-nine.vercel.app" },
  { label: "Code", href: "https://github.com/OlamideAfunsho/FocusGrid" },
];

const decisions = [
  {
    title: "Clerk for sign-in, Supabase for data",
    body: "I picked both for their simplicity. When someone signs up, a signature-verified Clerk webhook creates their row in Supabase using Clerk’s own ID as the key. Every course, task and study session carries that ID, and the browser attaches a Clerk-issued token to each Supabase request, so each student’s data stays tied to their account.",
  },
  {
    title: "A timer that survives reloads",
    body: "The timer stores a target end time and works out the time left from the clock, instead of counting ticks. Its state is saved locally, so reloading the page doesn’t lose a session. If a session finishes while the student is away, it’s queued and logged once their sign-in is ready.",
  },
  {
    title: "Charts that follow the student’s week",
    body: "The dashboard loads its stats on the server in parallel, but the weekly chart is grouped in the browser. That way a student’s “week” follows their own timezone and not the server’s.",
  },
];

// Add your own paragraphs about what was hard and how you worked through it.
const challenges: string[] = [];

// Add a real quote (with permission) to show it.
const testimonial: {
  quote: string;
  name: string;
  course?: string;
  school?: string;
} | null = {
  quote: "It is evident that considerable research and effort went into identifying everyday student challenges and building practical solutions. FocusGrid makes student life a lot easier. Well done! 👍",
  name: "Sandra Akakpo",
  course: "Mathematics, 300 level",
  school: "University of Lagos (UNILAG)",
};

const stats = [
  { value: "20", label: "students signed up" },
  { value: "24", label: "courses created" },
  { value: "11", label: "study sessions logged" },
  { value: "10", label: "tasks created" },
  { value: "4", label: "notes written" },
];

const screenshots = [
  {
    src: "/images/focusgrid/tasks.png",
    alt: "FocusGrid tasks page listing tasks grouped by course",
    caption: "Tasks, organised by course.",
  },
  {
    src: "/images/focusgrid/timer.png",
    alt: "FocusGrid study timer with a session running",
    caption: "The study timer, with a session linked to a course.",
  },
  {
    src: "/images/focusgrid/notes.png",
    alt: "FocusGrid notes page showing a note with markdown formatting",
    caption: "Notes with markdown support.",
  },
];

const differently = [
  "Data loads when a page opens, so changes don’t appear live across devices. Supabase Realtime would fix that.",
];

const next = [
  "An AI study partner for assistance and learning.",
  "Uploading photos of handwritten notes to study from.",
  "Peer groups, so students can study together and share materials.",
];

// ---- Layout --------------------------------------------------------------

const Section = ({ id, title, children }: { id: string; title: string; children: ReactNode }) => (
  <section aria-labelledby={`${id}-heading`} className="border-t border-[#E2E8F0] py-12 sm:py-16">
    <h2 id={`${id}-heading`} className="font-display text-2xl tracking-tight text-[#0F172A] sm:text-3xl">
      {title}
    </h2>
    <div className="mt-5 space-y-4 text-[17px] leading-relaxed text-[#475569]">{children}</div>
  </section>
);

export default function FocusGridCaseStudy() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 sm:py-20">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 rounded-sm text-sm text-[#64748B] transition-colors hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F172A]"
      >
        <ArrowLeft aria-hidden className="size-4" />
        Back to work
      </Link>

      <header className="pb-12 pt-10 sm:pb-16">
        <p className="font-mono text-xs uppercase tracking-wider text-[#64748B]">Case study</p>
        <h1 className="mt-3 font-display text-4xl tracking-tight text-[#0F172A] sm:text-6xl">
          FocusGrid
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-[#475569] sm:text-xl">
          One place for how students actually study: course-organised tasks, a study timer and
          notes. Built solo, and now used by 20 students across several institutions.
        </p>

        <ul aria-label="Built with" className="mt-6 flex flex-wrap gap-1.5">
          {stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 font-mono text-xs text-[#475569]"
            >
              {item}
            </li>
          ))}
        </ul>

        {links.length > 0 && (
          <ul aria-label="Project links" className="mt-6 flex flex-wrap gap-6">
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
        )}
      </header>

      <Section id="problem" title="The problem">
        <p>
          Students split their study across separate apps: a to-do list, a timer, a notes app.
          Each one solves a single problem, and none of them knows which course you&apos;re
          studying for. FocusGrid puts all three in one place, organised by course.
        </p>
      </Section>

      <Section id="built" title="What I built">
        <p>
          The MVP has three core features: tasks, a study timer, and notes, all tied to the
          student&apos;s courses. I kept it to those three on purpose. They&apos;re the
          fundamentals, and everything else could wait until they worked well.
        </p>
      </Section>

      <Section id="decisions" title="Key decisions">
        <ol className="space-y-6">
          {decisions.map((d, i) => (
            <li key={d.title}>
              <h3 className="font-medium text-[#0F172A]">
                <span className="mr-2 font-mono text-sm text-[#94A3B8]">0{i + 1}</span>
                {d.title}
              </h3>
              <p className="mt-1.5">{d.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="screens" title="A look inside">
        <div className="space-y-8 pt-2">
          {screenshots.map((shot) => (
            <figure key={shot.src}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F1F5F9]">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mt-2 text-sm text-[#64748B]">{shot.caption}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {challenges.length > 0 && (
        <Section id="challenges" title="Challenges">
          {challenges.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </Section>
      )}

      <Section id="results" title="Results">
        <p>Early usage, as of December 2026:</p>
        <dl className="grid grid-cols-2 gap-4 pt-2 sm:grid-cols-5">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col-reverse rounded-lg border border-[#E2E8F0] bg-white p-4"
            >
              <dt className="mt-1 text-sm text-[#64748B]">{stat.label}</dt>
              <dd className="font-display text-3xl text-[#0F172A]">{stat.value}</dd>
            </div>
          ))}
        </dl>

        {testimonial && (
          <figure className="mt-6 border-l-2 border-[#CBD5E1] pl-5">
            <blockquote>
              <p className="text-lg leading-relaxed text-[#0F172A]">“{testimonial.quote}”</p>
            </blockquote>
            <figcaption className="mt-4">
              <span className="block text-sm font-medium text-[#0F172A]">{testimonial.name}</span>
              {(testimonial.course || testimonial.school) && (
                <span className="mt-0.5 block text-sm text-[#64748B]">
                  {[testimonial.course, testimonial.school].filter(Boolean).join(" · ")}
                </span>
              )}
            </figcaption>
          </figure>
        )}
      </Section>

      <Section id="differently" title="What I’d do differently">
        <ul className="list-disc space-y-2 pl-5 marker:text-[#94A3B8]">
          {differently.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section id="next" title="What’s next">
        <ul className="list-disc space-y-2 pl-5 marker:text-[#94A3B8]">
          {next.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
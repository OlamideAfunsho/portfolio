export type SkillGroup = { 
    title: string; 
    items: string[] 
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Query", "shadcn/ui", "Chart.js"],
  },
  {
    title: "Backend & Data",
    items: ["Go", "Python", "FastAPI", "PostgreSQL", "Drizzle ORM", "Supabase", "Clerk"],
  },
  {
    title: "AI & Infrastructure",
    items: ["Vercel AI SDK", "Gemini", "Docker", "Kong", "n8n", "Vercel"],
  },
];
import { useEffect, type ReactNode } from "react";

const skills = [
  ["Frontend", "React, TypeScript, JavaScript, HTML, CSS, responsive UI"],
  ["Backend", "Node.js, Express, REST APIs, Supabase, PostgreSQL"],
  ["Tooling", "Git, GitHub, Vite, npm, Vercel, Linux CLI"],
  ["Product", "Admin dashboards, portfolio systems, data-backed interfaces, Arabic/English UI considerations"],
];

const projects = [
  {
    name: "Personal Portfolio — iammo.dev",
    href: "https://iammo.dev",
    bullets: [
      "Full-stack portfolio built with React and TypeScript, with Express server routes and Supabase/PostgreSQL data features.",
      "Includes portfolio content, project management, reviews, blog content, and an admin dashboard in the demonstrated codebase.",
    ],
  },
  {
    name: "BMO AI",
    href: "https://bmo-ai-lilac.vercel.app/",
    bullets: ["Interactive Adventure Time fan portfolio featuring a 3D BMO character; 3D model credited to Mohamed Tahiri."],
  },
  {
    name: "Eco Eats",
    bullets: ["Public-facing sustainability project represented in the portfolio assets and project work."],
  },
];

export default function ResumePage() {
  useEffect(() => {
    document.title = "Mostafa Mohamed — Resume";
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f4f0] px-4 py-10 print:bg-white print:p-0">
      <div className="mb-6 flex justify-center gap-3 print:hidden">
        <button onClick={() => window.print()} className="rounded-lg bg-black px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800">
          Download / Print PDF
        </button>
        <a href="/" className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:border-gray-400">
          ← Back to Portfolio
        </a>
      </div>

      <main className="mx-auto w-full max-w-[820px] bg-white shadow-xl print:max-w-none print:shadow-none" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>
        <header className="border-b border-gray-200 px-8 pb-7 pt-10 sm:px-12 print:px-10 print:pt-8">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900">Mostafa Mohamed</h1>
          <p className="mt-1 text-base font-medium text-gray-600">Full-Stack Developer</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-600">
            <a href="mailto:contact@iammo.dev" className="text-blue-700 hover:underline">contact@iammo.dev</a>
            <a href="https://iammo.dev" target="_blank" rel="noreferrer" className="text-blue-700 hover:underline">iammo.dev</a>
            <a href="https://www.linkedin.com/in/mostafa-mohamed-409540336/" target="_blank" rel="noreferrer" className="text-blue-700 hover:underline">LinkedIn</a>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-gray-700">
            Full-stack developer building practical web products with React, TypeScript, Node.js, Express, Supabase, and PostgreSQL. I work across responsive interfaces, backend routes, data-backed features, and maintainable portfolio tooling. My public work reflects a product-minded approach: clear user flows, accessible layouts, and shipping useful software.
          </p>
        </header>

        <div className="space-y-7 px-8 py-8 sm:px-12 print:px-10 print:py-7">
          <section>
            <SectionTitle>Technical Skills</SectionTitle>
            <div className="grid gap-x-5 gap-y-2 text-sm sm:grid-cols-[125px_1fr]">
              {skills.map(([label, value]) => <div key={label} className="contents"><strong className="text-gray-900">{label}</strong><span className="text-gray-700">{value}</span></div>)}
            </div>
          </section>

          <section>
            <SectionTitle>Experience</SectionTitle>
            <h3 className="font-semibold text-gray-900">Independent Full-Stack Developer</h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-700">
              <li>Design and build web applications and portfolio projects from interface through backend and database layers.</li>
              <li>Implement React and TypeScript interfaces, Express routes, Supabase integrations, and PostgreSQL-backed data flows.</li>
              <li>Build and maintain administrative tooling for managing projects, content, reviews, and related portfolio data.</li>
              <li>Develop responsive, mobile-friendly experiences with attention to clear navigation and practical user flows.</li>
            </ul>
          </section>

          <section>
            <SectionTitle>Selected Projects</SectionTitle>
            <div className="space-y-4">
              {projects.map((project) => (
                <div key={project.name}>
                  <h3 className="font-semibold text-gray-900">
                    {project.name}{project.href && <a href={project.href} target="_blank" rel="noreferrer" className="ml-2 text-xs font-normal text-blue-700 hover:underline">Live site</a>}
                  </h3>
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-gray-700">
                    {project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <SectionTitle>Certification</SectionTitle>
            <p className="text-sm text-gray-700"><strong className="text-gray-900">ALX AI Starter Kit Certificate</strong></p>
          </section>

          <section>
            <SectionTitle>Education</SectionTitle>
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm"><strong className="text-gray-900">Egypt University of Informatics (EUI)</strong><span className="text-gray-600">2024 – 2028</span></div>
          </section>

          <section>
            <SectionTitle>Languages</SectionTitle>
            <div className="grid gap-x-5 gap-y-1 text-sm sm:grid-cols-[125px_1fr]"><strong className="text-gray-900">Arabic</strong><span className="text-gray-700">Native</span><strong className="text-gray-900">English</strong><span className="text-gray-700">Professional working proficiency</span></div>
          </section>
        </div>
      </main>

      <style>{`@media print { body { background: white !important; } .print\\:hidden { display: none !important; } section { break-inside: avoid; } a { color: #1859a8 !important; } }`}</style>
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="mb-3 border-b border-gray-200 pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-gray-500">{children}</h2>;
}

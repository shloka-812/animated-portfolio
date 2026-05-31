"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import Hotspot from "./Hotspot";
import Modal from "./Modal";

type ModalKey = "projects" | "intro" | "experience" | "education" | null;

const hotspots = [
  {
    key: "projects",
    position: { top: "2%", left: "2%", width: "38%", height: "42%" },
    label: "My Projects",
    subtitle: "click to explore",
    annotationSide: "bottom" as const,
  },
  {
    key: "intro",
    position: { top: "5%", left: "35%", width: "38%", height: "70%" },
    label: "That's me!",
    subtitle: "click to say hi",
    annotationSide: "top" as const,
  },
  {
    key: "experience",
    position: { top: "42%", left: "16%", width: "38%", height: "38%" },
    label: "My Experience",
    subtitle: "the journey so far",
    annotationSide: "bottom" as const,
  },
  {
    key: "github",
    position: { top: "38%", left: "75%", width: "6%", height: "15%" },
    label: "GitHub",
    subtitle: "@shloka-812",
    annotationSide: "top" as const,
    idleFloat: true,
    href: "https://github.com/shloka-812",
  },
  {
    key: "education",
    position: { top: "60%", left: "75%", width: "20%", height: "28%" },
    label: "Education",
    subtitle: "my background",
    annotationSide: "left" as const,
  },
  {
    key: "photography",
    position: { top: "48%", left: "80%", width: "12%", height: "16%" },
    label: "Photography",
    subtitle: "my shots",
    annotationSide: "left" as const,
    href: "https://example.com/photography",
  },
  {
    key: "notes",
    position: { top: "76%", left: "50%", width: "22%", height: "22%" },
    label: "My Notes",
    subtitle: "thoughts & scribbles",
    annotationSide: "top" as const,
    href: "https://yourblog.com",
  },
] satisfies Array<{
  key: string;
  position: { top: string; left: string; width: string; height: string };
  label: string;
  subtitle?: string;
  annotationSide?: "top" | "bottom" | "left" | "right";
  idleFloat?: boolean;
  href?: string;
}>;

const projects = [
  {
    name: "Trade Journal App",
    tech: ["Python", "Flask", "React.js", "GCP", "Pytest"],
    github: "https://github.com/yourusername/trade-journal",
  },
  {
    name: "Portfolio Website",
    tech: ["Next.js", "Tailwind CSS", "Framer Motion"],
    github: "https://github.com/yourusername/portfolio",
  },
  {
    name: "ML Price Predictor",
    tech: ["Python", "scikit-learn", "Pandas", "FastAPI"],
    github: "https://github.com/yourusername/ml-predictor",
  },
  {
    name: "Chat Application",
    tech: ["Node.js", "Socket.io", "React", "MongoDB"],
    github: "https://github.com/yourusername/chat-app",
  },
];

const stackGroups = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "JavaScript", "Java"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Flask", "FastAPI", "PostgreSQL", "MongoDB"],
  },
  {
    category: "Tools",
    items: ["Git", "Docker", "GCP", "AWS", "Figma"],
  },
];

const experience = [
  {
    role: "Software Development Engineer, Full-Stack",
    company: "Trade Journal Project",
    period: "Feb. 2023 – Dec. 2023",
    description:
      "Built core trade logging features for a fin-tech startup. Tech stack: Python/Flask, React.js, GCP, Google Analytics, Pytest and Selenium.",
  },
  {
    role: "Frontend Developer Intern",
    company: "Some Cool Startup",
    period: "Jun. 2022 – Aug. 2022",
    description:
      "Developed responsive UI components in React, improved page load time by 40%, and collaborated with designers to implement Figma specs pixel-perfectly.",
  },
  {
    role: "Open Source Contributor",
    company: "Various Projects",
    period: "2021 – Present",
    description:
      "Regular contributor to open source repositories. Fixed bugs, wrote documentation, and added features across Python and JavaScript projects.",
  },
];

const education = [
  {
    degree: "B.S. Computer Science",
    school: "University of Somewhere",
    period: "2019 – 2023",
    description:
      "Graduated with honors. Relevant coursework: Data Structures, Algorithms, Systems Programming, Machine Learning, Databases, Software Engineering.",
  },
  {
    degree: "High School Diploma",
    school: "Some High School",
    period: "2015 – 2019",
    description:
      "Graduated top of class. First got into programming through a robotics club.",
  },
];

export default function InteractiveScene() {
  const [activeModal, setActiveModal] = useState<ModalKey>(null);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#382A1E] px-4 py-12">
      <section
        className="relative w-full max-w-[900px] overflow-visible"
        aria-label="Portfolio scene"
      >
        <div
          className="relative aspect-[1332/800] w-full"
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 85% 85% at 50% 50%, black 60%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 85% 85% at 50% 50%, black 60%, transparent 100%)",
          }}
        >
          <Image
            src="/website_final.png"
            alt="Anime-style illustrated desk scene"
            fill
            priority
            className="object-contain"
            sizes="(max-width: 900px) 100vw, 900px"
          />
        </div>

        <div className="absolute inset-0 overflow-visible">
          {hotspots.map((hotspot) => (
            <Hotspot
              key={hotspot.key}
              position={hotspot.position}
              label={hotspot.label}
              subtitle={hotspot.subtitle}
              annotationSide={hotspot.annotationSide}
              idleFloat={hotspot.idleFloat}
              href={hotspot.href}
              onClick={
                hotspot.href
                  ? undefined
                  : () => setActiveModal(hotspot.key as ModalKey)
              }
            />
          ))}
        </div>
      </section>

      <p className="mt-4 text-center text-sm font-medium text-[#d8c1a8]">
        Psst... hover around the little world above to find the fun bits ✨
      </p>

      <p className="mt-2 text-center text-base text-[#f5efe6] sm:text-lg">
        Hi, I&apos;m{" "}
        <span className="font-bold italic text-[#fb923c]">Shloka Pandya</span>.
      </p>

      <Modal
        isOpen={activeModal === "projects"}
        title="Things I've Built"
        onClose={() => setActiveModal(null)}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <motion.a
              key={project.name}
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border border-[#e5e0d8] bg-white p-4 transition hover:shadow-md"
              whileHover={{ scale: 1.02 }}
            >
              <h3 className="text-base font-bold text-[#1a1a1a]">
                {project.name}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#e8f0fe] px-2.5 py-1 text-xs font-medium text-[#1d4ed8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </Modal>

      <Modal
        isOpen={activeModal === "intro"}
        title="Hey, I'm [Name] 👋"
        onClose={() => setActiveModal(null)}
      >
        <div className="grid gap-8 md:grid-cols-[1fr_0.95fr]">
          <div className="space-y-4 text-sm leading-relaxed text-gray-600">
            <p>
              I&apos;m a full-stack developer who loves turning ideas into real
              products.
            </p>
            <p>
              I care deeply about clean code, thoughtful UX, and shipping things
              that actually work for real people.
            </p>
            <p>
              When I&apos;m not coding, I&apos;m reading, journaling, or watching
              too much anime.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold text-[#1a1a1a]">
              My Stack
            </h3>
            <div className="space-y-4">
              {stackGroups.map((group) => (
                <div key={group.category}>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                    {group.category}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-3 py-1 text-sm font-medium text-[#166534]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        isOpen={activeModal === "experience"}
        title="Experience"
        onClose={() => setActiveModal(null)}
      >
        <Timeline
          items={experience.map((item) => ({
            title: item.role,
            meta: `${item.company} · ${item.period}`,
            description: item.description,
          }))}
        />
      </Modal>

      <Modal
        isOpen={activeModal === "education"}
        title="Education"
        onClose={() => setActiveModal(null)}
      >
        <Timeline
          items={education.map((item) => ({
            title: item.degree,
            meta: `${item.school} · ${item.period}`,
            description: item.description,
          }))}
        />
      </Modal>
    </main>
  );
}

function Timeline({
  items,
}: {
  items: Array<{ title: string; meta: string; description: string }>;
}) {
  return (
    <div className="space-y-0">
      {items.map((item, index) => (
        <div key={item.title} className="relative pl-8">
          {index !== items.length - 1 ? (
            <div className="absolute left-[7px] top-4 h-full w-px bg-[#e5e0d8]" />
          ) : null}
          <div className="absolute left-0 top-2 h-3.5 w-3.5 rounded-full border-2 border-[#1d4ed8] bg-[#fdf8f2]" />
          <div className="pb-7">
            <h3 className="text-[18px] font-semibold text-[#1a1a1a]">
              {item.title}
            </h3>
            <h4 className="mt-1 text-sm font-medium text-[#1d4ed8]">
              {item.meta}
            </h4>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              {item.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Category =
  | "All"
  | "Software"
  | "Technology"
  | "Engineering"
  | "Creative";

const categories: Category[] = [
  "All",
  "Software",
  "Technology",
  "Creative",
];

const projects = [
  {
    title: "Carbon CRM Transformation",
    href: "/projects/carbon-crm",
    category: "Software" as Category,
    status: "ready",
    description:
      "Coordinated full-lifecycle enterprise CRM delivery involving Microsoft Dynamics 365, custom development, integrations, QA/UAT, and external vendors. Improved key workflow turnaround times by approximately 20–25% and managed a critical release schedule change.",
    technologies: [
      "Microsoft Dynamics 365",
      "Power Apps",
      "Dataverse",
      "System Integrations",
      "Dependency Management",
      "Release Management",
      "QA / UAT",
      "Jira",
      "Azure DevOps",
      "Agile",
    ],
  },
  {
    title: "Ava Media — Streaming Platform",
    href: "/projects/ava-media",
    category: "Software" as Category,
    status: "ready",
    description:
      "Coordinated delivery of a multi-platform streaming product across Web, Mobile, and Smart TV, serving 50K+ users. Managed cross-team coordination, approximately 15 contributors, and 6–8 API and integration dependencies.",
    technologies: [
      "Web",
      "Mobile",
      "Smart TV",
      "Live Streaming",
      "Video on Demand",
      "API Integrations",
      "Release Sequencing",
      "Scrum",
      "Kanban",
      "QA / UAT",
    ],
  },
  {
    title: "Korek Telecom",
    href: "/projects/korek-telecom",
    category: "Technology" as Category,
    status: "ready",
    description:
      "Supported 4–6 telecommunications and technology initiatives valued at over $1M, coordinating engineering, operations, contractors, and external vendors across complex infrastructure and technology projects.",
    technologies: [
      "Telecommunications",
      "IT Infrastructure",
      "Project Management",
      "Vendor Management",
      "Cross-Team Coordination",
      "Project Reporting",
    ],
  },
  {
    title: "Engineering Projects",
    href: "/projects/engineering",
    category: "Engineering" as Category,
    status: "construction",
    description:
      "Selected structural engineering and infrastructure project experience, reflecting my engineering foundation and structured approach to technical challenges, project coordination, and complex problem-solving.",
    technologies: [
      "Structural Engineering",
      "Civil Engineering",
      "Infrastructure",
      "Technical Coordination",
      "Project Management",
    ],
  },
  {
    title: "Korek Newroz Campaign",
    href: "/projects/korek-newroz",
    category: "Creative" as Category,
    status: "ready",
    description:
      "Creative and production coordination for a Newroz campaign combining cultural storytelling, media, and music, bringing together creative contributors and production activities.",
    technologies: [
      "Campaign",
      "Production Coordination",
      "Creative Collaboration",
      "Media",
      "Music",
    ],
  },
  {
    title: "Television Animation Production",
    href: "/projects/animation-production",
    category: "Creative" as Category,
    status: "ready",
    description:
      "Ongoing project management for a planned 20-episode animated television production involving a multidisciplinary team of approximately 7 contributors. Coordinating timelines, creative reviews, dependencies, and delivery milestones.",
    technologies: [
      "Animation",
      "Project Management",
      "Creative Production",
      "Milestone Planning",
      "Dependency Management",
      "Team Coordination",
    ],
  },
  {
    title: "Independent Music Production",
    href: "/music",
    category: "Creative" as Category,
    status: "ready",
    description:
      "Songwriting, guitar performance, singing, recording, and independent music production, both as a solo artist and as part of a musical duo with my wife.",
    technologies: [
      "Songwriting",
      "Guitar",
      "Vocals",
      "Logic Pro",
      "Recording",
      "Mixing",
      "Mastering",
    ],
  },
];

// Temporarily hide Engineering Projects.
// The project data and its dedicated page remain available
// for future development.

const visibleProjects = projects.filter(
  (project) => project.category !== "Engineering"
);

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState<Category>("All");

  const filteredProjects =
    activeCategory === "All"
      ? visibleProjects
      : visibleProjects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section
      id="projects"
      className="bg-white px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
            Portfolio
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
            Selected Work
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-600">
            A selection of software, technology, and creative
            projects that reflect my experience in cross-team
            coordination, complex delivery, technical
            problem-solving, and creative collaboration.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.6,
            delay: 0.1,
          }}
          className="mt-12 flex justify-center"
        >
          <div className="flex flex-wrap items-center justify-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 p-1.5">
            {categories.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    setActiveCategory(category)
                  }
                  className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                    active
                      ? "bg-zinc-900 text-white shadow-md"
                      : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          layout
          className="mt-16 grid gap-8 md:grid-cols-2"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map(
              (project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{
                    opacity: 0,
                    y: 24,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -16,
                  }}
                  transition={{
                    delay: index * 0.06,
                    duration: 0.45,
                  }}
                >
                  <Link
                    href={project.href}
                    className="block h-full"
                  >
                    <motion.div
                      whileHover={{
                        y: -8,
                      }}
                      className="group relative h-full overflow-hidden rounded-3xl border border-zinc-200 bg-white p-8 transition-all duration-300 hover:border-indigo-300 hover:shadow-2xl hover:shadow-indigo-100/50"
                    >
                      {/* Hover Glow */}
                      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-indigo-100 blur-3xl" />
                      </div>

                      <div className="relative flex h-full flex-col">
                        {/* Category + Arrow */}
                        <div className="flex items-start justify-between gap-6">
                          <div>
                            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                              {project.category}
                            </span>

                            <h3 className="mt-3 text-2xl font-semibold text-zinc-900">
                              {project.title}
                            </h3>
                          </div>

                          <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-400 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-indigo-600" />
                        </div>

                        {/* Description */}
                        <p className="mt-5 leading-7 text-zinc-600">
                          {project.description}
                        </p>

                        {/* Technologies */}
                        <div className="mt-8 flex flex-wrap gap-2">
                          {project.technologies.map(
                            (tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-600 transition-all duration-300 group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-700"
                              >
                                {tech}
                              </span>
                            )
                          )}
                        </div>

                        {/* Footer */}
                        <div className="mt-auto flex items-center justify-between pt-10">
                          <span className="text-sm font-medium text-zinc-500">
                            {project.status === "construction"
                              ? "Case Study in Progress"
                              : "Selected Project"}
                          </span>

                          <span className="inline-flex items-center gap-2 rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 group-hover:bg-indigo-600">
                            {project.status === "construction"
                              ? "Under Construction"
                              : "View Project"}

                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
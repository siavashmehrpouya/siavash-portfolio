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
  "Engineering",
  "Creative",
];

const projects = [
  {
    title: "Carbon CRM Transformation",
    href: "/projects/carbon-crm",
    category: "Software" as Category,
    status: "ready",
    description:
      "Technical project management across CRM, software, and digital-platform initiatives involving engineering, QA, Product, business, and external partners.",
    technologies: [
      "Microsoft Dynamics 365",
      "Power Apps",
      "Dataverse",
      "Jira",
      "Agile",
      "AI",
    ],
  },
  {
    title: "Ava Media",
    href: "/projects/ava-media",
    category: "Software" as Category,
    status: "ready",
    description:
      "Managed delivery of a multi-platform digital product across Web, Mobile, and Smart TV, supporting 50K+ users.",
    technologies: [
      "Web",
      "Mobile",
      "Smart TV",
      "Scrum",
      "QA / UAT",
      "APIs",
    ],
  },
  {
    title: "Korek Telecom",
    href: "/projects/korek-telecom",
    category: "Technology" as Category,
    status: "construction",
    description:
      "Technology and telecommunications project experience involving vendors, contractors, infrastructure, and cross-functional delivery.",
    technologies: [
      "Telecommunications",
      "Infrastructure",
      "Vendors",
      "Project Management",
    ],
  },
  {
    title: "Engineering Projects",
    href: "/projects/engineering",
    category: "Engineering" as Category,
    status: "construction",
    description:
      "Selected engineering and structural project experience will be presented here.",
    technologies: [
      "Structural Engineering",
      "Civil Engineering",
      "Project Coordination",
    ],
  },
  {
    title: "Korek Newroz Campaign",
    href: "/projects/korek-newroz",
    category: "Creative" as Category,
    status: "ready",
    description:
      "Creative and production coordination for a Newroz campaign combining cultural storytelling, media, and music.",
    technologies: [
      "Campaign",
      "Production",
      "Creative",
      "Music",
    ],
  },
  {
    title: "Animation Production",
    href: "/projects/animation-production",
    category: "Creative" as Category,
    status: "ready",
    description:
      "Ongoing television animation production involving timelines, deliverables, reviews, dependencies, and team coordination.",
    technologies: [
      "Animation",
      "Production",
      "Coordination",
      "Creative",
    ],
  },
  {
    title: "Music Production",
    href: "/music",
    category: "Creative" as Category,
    status: "ready",
    description:
      "Songwriting, recording, production, mixing, mastering, and creative direction for independent music releases.",
    technologies: [
      "Logic Pro",
      "Recording",
      "Mixing",
      "Mastering",
    ],
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    useState<Category>("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter(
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
            A selection of software, technology, engineering, and
            creative projects that reflect how I lead teams,
            coordinate delivery, and bring complex work together.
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
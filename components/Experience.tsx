"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

const experiences = [
  {
    period: "Mar 2020 — Jun 2026",
    company: "Carbon",
    role: "Technical Project Manager",
    location: "Dubai, UAE → Vancouver, Canada",
    description:
      "Led software, CRM, digital-platform, and systems initiatives across engineering, QA, Product, business, and external partners.",
    highlights: [
      "Managed 4–6 concurrent technical product and software initiatives.",
      "Led cross-functional teams typically involving 6–9 core contributors, with broader stakeholder groups reaching approximately 12.",
      "Managed software and CRM initiatives with project budgets of approximately $100K–$300K.",
      "Delivered approximately 4–6 projects over an 18-month period across 5–7 month delivery cycles.",
      "Worked with Microsoft Dynamics 365, Power Apps, Dataverse, integrations, Jira, Confluence, Excel, and Microsoft Project.",
      "Improved CRM handoff turnaround by approximately 20–25% by clarifying requirements, ownership, and handoff responsibilities.",
    ],
    tags: [
      "Technical PM",
      "CRM",
      "Software Delivery",
      "Jira",
      "Agile",
      "Cross-functional",
    ],
  },
  {
    period: "Earlier Experience",
    company: "Korek Telecom",
    role: "Project Management / Technical Project Coordination",
    location: "Iraq",
    description:
      "Progressed through project coordination and project-management responsibilities across telecommunications and technology initiatives.",
    highlights: [
      "Supported approximately 4–6 telecommunications and technology initiatives.",
      "Worked on projects with values exceeding $1M.",
      "Coordinated vendor and contractor teams of up to approximately 15–20 contributors.",
      "Progressed from Project Coordinator to Assistant Project Manager and later Project Manager on a smaller project.",
    ],
    tags: [
      "Telecommunications",
      "Project Management",
      "Vendors",
      "Infrastructure",
    ],
  },
  {
    period: "Jul 2026 — Present",
    company: "Animation Production",
    role: "Volunteer Project Coordinator / Manager",
    location: "Remote / Creative Production",
    description:
      "Currently coordinating an ongoing television animation production, bringing project-management discipline into a creative production environment.",
    highlights: [
      "Coordinate production timelines, deliverables, reviews, dependencies, and team communication.",
      "Work with a current team of approximately 7 contributors.",
      "Support a planned 20-episode production, with approximately 5 minutes per episode.",
      "Coordinate production toward an approximately 9–12 month target timeline.",
    ],
    tags: [
      "Production",
      "Animation",
      "Creative",
      "Coordination",
      "Delivery",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-zinc-50 px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
            Experience
          </span>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
            Where I've Worked
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-600">
            A career built around technical delivery, cross-functional
            leadership, and increasingly creative production.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-16">
          {/* Timeline Line */}
          <div className="absolute left-[19px] top-4 hidden h-[calc(100%-32px)] w-px bg-zinc-200 md:block" />

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <motion.article
                key={`${experience.company}-${experience.period}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.6,
                }}
                className="relative md:pl-16"
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 top-1 hidden h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm md:flex">
                  <BriefcaseBusiness className="h-4 w-4 text-indigo-600" />
                </div>

                <div className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-xl md:p-9">
                  {/* Top */}
                  <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">
                        {experience.period}
                      </p>

                      <h3 className="mt-3 text-2xl font-bold tracking-tight text-zinc-900 md:text-3xl">
                        {experience.role}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center gap-2 text-zinc-500">
                        <span className="font-medium text-zinc-700">
                          {experience.company}
                        </span>

                        <span className="text-zinc-300">•</span>

                        <span>{experience.location}</span>
                      </div>
                    </div>

                    <div className="hidden shrink-0 rounded-full border border-zinc-200 bg-zinc-50 p-3 md:flex">
                      <ArrowUpRight className="h-4 w-4 text-zinc-400" />
                    </div>
                  </div>

                  {/* Description */}
                  <p className="mt-6 max-w-4xl text-base leading-7 text-zinc-600 md:text-lg">
                    {experience.description}
                  </p>

                  {/* Highlights */}
                  <div className="mt-8 grid gap-3">
                    {experience.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="flex gap-3"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500" />

                        <p className="leading-7 text-zinc-600">
                          {highlight}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="mt-8 flex flex-wrap gap-2">
                    {experience.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
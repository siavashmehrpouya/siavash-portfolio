
"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

const experiences = [
  {
    period: "Mar 2020 — Aug 2026",
    company: "Carbon",
    role: "Technical Project Manager",
    location: "Dubai, UAE → Vancouver, Canada",
    description:
      "Led full-lifecycle software, enterprise CRM, digital-platform, and systems initiatives across engineering, QA, product, business, and external vendor teams.",
    highlights: [
      "Managed 4–6 concurrent technical product and software initiatives, coordinating priorities, milestones, resources, and cross-project dependencies.",
      "Led cross-functional teams of 6–10 core contributors and managed wider stakeholder and vendor groups.",
      "Managed initiatives with budgets ranging from $100K to $300K across 5–9 month delivery cycles.",
      "Coordinated full-lifecycle software delivery from requirements and planning through development, integration, testing, release, and post-release stabilization.",
      "Built milestone forecasts, dashboards, and project-health reports to support leadership decisions and identify delivery risks.",
      "Protected a target release following a critical vendor delay by coordinating recovery activities, resequencing work, and escalating risks.",
      "Successfully managed a client-driven release date change of two weeks by reassessing dependencies, reprioritizing scope, and aligning stakeholders.",
      "Coordinated enterprise CRM implementations involving Microsoft Dynamics 365, Power Apps, Dataverse, custom development, integrations, and QA/UAT.",
      "Improved key CRM workflow turnaround times by approximately 20–25% through clearer requirements, ownership, and handoff responsibilities.",
      "Established structured intake and ownership processes using Jira and Confluence to improve business-to-engineering coordination.",
    ],
    projects: [
      {
        title: "Ava Media — Multi-Platform Streaming Product",
        description:
          "Coordinated the delivery of a streaming platform across Web, Mobile, and Smart TV, serving more than 50,000 users.",
        highlights: [
          "Coordinated approximately 15 contributors across engineering, QA, and external partners.",
          "Managed 6–8 API and integration dependencies.",
          "Coordinated release sequencing, QA/UAT, stakeholder alignment, and post-release stabilization.",
          "Applied Scrum during development and Kanban workflows during live production.",
        ],
      },
    ],
    tags: [
      "Technical Project Management",
      "Cross-Team Coordination",
      "Software Delivery",
      "Enterprise CRM",
      "Dependency Management",
      "Release Management",
      "Agile",
      "Jira",
      "Azure DevOps",
    ],
  },
  {
    period: "2017 — 2019",
    company: "Korek Telecom",
    role: "IT Project Coordinator / Assistant Project Manager",
    location: "Iraq",
    description:
      "Progressed through project coordination and project-management responsibilities across telecommunications and technology initiatives, working with engineering, operations, contractors, and external vendors.",
    highlights: [
      "Supported 4–6 telecommunications and technology initiatives valued at over $1M.",
      "Coordinated engineering, operations, vendor, and contractor teams of up to approximately 15–20 contributors.",
      "Supported project planning, rollout activities, documentation, progress reporting, and execution follow-up.",
      "Progressed from Project Coordinator to Assistant Project Manager and later independently led a smaller project.",
    ],
    projects: [],
    tags: [
      "Telecommunications",
      "IT Project Management",
      "Project Coordination",
      "Vendor Management",
      "Infrastructure",
      "Project Reporting",
    ],
  },
  {
    period: "Sep 2026 — Present",
    company: "Television Animation Production",
    role: "Part-Time Project Manager",
    location: "Remote / Creative Production",
    description:
      "Coordinate an ongoing animated television production, applying project management practices to a collaborative creative environment.",
    highlights: [
      "Coordinate production timelines, deliverables, reviews, dependencies, and team communication.",
      "Work with a multidisciplinary team of approximately 7 contributors.",
      "Support a planned 20-episode animated television production.",
      "Coordinate creative reviews, production priorities, and delivery milestones.",
      "Support additional digital-content and campaign coordination across Canada and Iran.",
    ],
    projects: [],
    tags: [
      "Project Management",
      "Animation Production",
      "Creative Production",
      "Team Coordination",
      "Milestone Planning",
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
            A career spanning telecommunications, software delivery,
            enterprise systems, digital platforms, and creative
            production, with a focus on cross-team coordination
            and managing complex initiatives.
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

                  {/* Selected Projects */}
                  {experience.projects.length > 0 && (
                    <div className="mt-10 space-y-5">
                      {experience.projects.map((project) => (
                        <div
                          key={project.title}
                          className="rounded-2xl border border-indigo-100 bg-indigo-50/40 p-6 md:p-8"
                        >
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                            Selected Project
                          </p>

                          <h4 className="mt-3 text-xl font-bold tracking-tight text-zinc-900">
                            {project.title}
                          </h4>

                          <p className="mt-4 leading-7 text-zinc-600">
                            {project.description}
                          </p>

                          <div className="mt-5 grid gap-3">
                            {project.highlights.map((highlight) => (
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
                        </div>
                      ))}
                    </div>
                  )}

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

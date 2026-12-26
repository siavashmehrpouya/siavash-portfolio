
export default function About() {
  const skills = [
    "Technical Project Management",
    "Cross-Team Coordination",
    "Full-Lifecycle Software Delivery",
    "Cross-Project Planning",
    "Dependency Management",
    "Risk & Issue Management",
    "Milestone & Capacity Planning",
    "Release Sequencing & Readiness",
    "Enterprise CRM & Systems",
    "Digital Platforms & Integrations",
    "QA & UAT Coordination",
    "Stakeholder & Vendor Management",
    "Cross-Functional Leadership",
    "Leadership Reporting",
    "Scope & Change Control",
    "Agile / Scrum / Kanban",
    "Hybrid / Waterfall",
    "Jira / Confluence / Azure DevOps",
    "Process Improvement",
  ];

  const stats = [
    { value: "8+", label: "Years in Project Management" },
    { value: "6+", label: "Years in Software Delivery" },
    { value: "4–6", label: "Concurrent Initiatives" },
    { value: "50K+", label: "Streaming Platform Users" },
  ];

  const journey = [
    {
      number: "01",
      title: "Engineering Foundation",
      description:
        "My Master's degree in Structural Engineering gave me a structured approach to complex problems, evaluating constraints, managing risks, and making informed decisions. I also pursued MBA studies at the University of Tehran.",
    },
    {
      number: "02",
      title: "Telecommunications & IT Project Management",
      description:
        "At Korek Telecom, I progressed from project coordination into project management, supporting telecommunications and technology initiatives across engineering, operations, contractors, and external vendors.",
    },
    {
      number: "03",
      title: "Technical Project Management & Software Delivery",
      description:
        "At Carbon, I led concurrent technology initiatives across enterprise CRM systems, software development, multi-platform streaming products, and complex integrations, coordinating cross-functional teams throughout the software development lifecycle.",
    },
    {
      number: "04",
      title: "Creative Production",
      description:
        "Alongside my technology career, I have worked in music, media, and animation production, applying project management principles to creative environments where collaboration, iteration, and delivery are equally important.",
    },
  ];

  return (
    <section
      id="about"
      className="bg-white px-6 py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-600">
            About
          </p>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
            Technical thinking.
            <br />
            Cross-team collaboration.
            <br />
            Software delivery.
          </h2>

          <div className="mt-10 space-y-7 text-lg leading-8 text-zinc-600">
            <p>
              I'm a PMP-certified Technical Project Manager with
              8+ years of project management experience, including
              6+ years of full-lifecycle software delivery across
              enterprise systems, digital platforms, CRM, and
              software integrations.
            </p>

            <p>
              I've managed 4–6 concurrent initiatives, working
              with cross-functional teams of 6–10 contributors
              and managing initiative budgets ranging from
              $100K to $300K. My experience includes coordinating
              the delivery of a multi-platform streaming product
              serving over 50,000 users and improving key CRM
              workflow turnaround times by approximately 20–25%.
            </p>

            <p>
              I particularly enjoy working at the intersection
              of business and technology, bringing clarity to
              complex initiatives, managing cross-project
              dependencies, aligning stakeholders, coordinating
              releases, and helping teams deliver under changing
              priorities and constraints.
            </p>

            <p>
              My engineering background has shaped the way I
              approach complex problems, while my experience
              working with software teams has taught me that
              successful delivery depends as much on communication,
              judgment, and collaboration as it does on process
              and technical knowledge.
            </p>

            <p>
              I hold a Master's degree in Structural Engineering
              and a Project Management Professional (PMP)
              certification. I have also pursued MBA studies
              at the University of Tehran.
            </p>

            <p>
              Beyond technology, my background in music, media,
              and creative production brings a different
              perspective to teamwork, problem-solving,
              and collaboration.
            </p>
          </div>
        </div>

        {/* Core Expertise */}
        <div className="mt-20">
          <h3 className="text-2xl font-bold text-zinc-900">
            Core Expertise
          </h3>

          <div className="mt-8 flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors duration-200 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid gap-6 md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm"
            >
              <h4 className="text-4xl font-bold tracking-tight text-zinc-900">
                {stat.value}
              </h4>

              <p className="mt-2 text-sm text-zinc-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Career Journey */}
        <div className="mt-20 rounded-3xl border border-zinc-200 bg-zinc-50 p-8 md:p-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-indigo-600">
              Career Journey
            </p>

            <h3 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900">
              From engineering foundations to technology
              leadership, software delivery, and creative
              production.
            </h3>
          </div>

          <div className="mt-10 grid gap-4">
            {journey.map((step) => (
              <div
                key={step.number}
                className="flex gap-5 rounded-2xl border border-zinc-200 bg-white p-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-bold text-white">
                  {step.number}
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-zinc-900">
                    {step.title}
                  </h4>

                  <p className="mt-2 leading-7 text-zinc-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

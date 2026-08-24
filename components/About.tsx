export default function About() {
  const skills = [
    "Technical Project Management",
    "Software Delivery",
    "Digital Products",
    "CRM & Systems",
    "Agile",
    "Scrum",
    "Kanban",
    "Jira",
    "Stakeholder Management",
    "Cross-functional Leadership",
    "Risk & Dependency Management",
    "Release Management",
  ];

  const stats = [
    { value: "5+", label: "Years in Technology Delivery" },
    { value: "4–6", label: "Concurrent Initiatives" },
    { value: "PMP", label: "Certified" },
    { value: "Vancouver", label: "Based in Canada" },
  ];

  const journey = [
    {
      number: "01",
      title: "Engineering Foundation",
      description:
        "My engineering education gave me a structured way to approach complex problems, evaluate constraints, and make decisions with incomplete information.",
    },
    {
      number: "02",
      title: "Technical Project Management",
      description:
        "I moved into technology delivery, coordinating engineering, QA, Product, business teams, vendors, and stakeholders across complex initiatives.",
    },
    {
      number: "03",
      title: "Software & Digital Delivery",
      description:
        "My experience grew across software, CRM, digital platforms, systems, integrations, and cross-functional product delivery.",
    },
    {
      number: "04",
      title: "Creative Production",
      description:
        "More recently, I've also brought project-management discipline into creative environments, including animation, media, and music production.",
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
            Product delivery.
            <br />
            Creative perspective.
          </h2>

          <div className="mt-10 space-y-7 text-lg leading-8 text-zinc-600">
            <p>
              I'm a Technical Project Manager / Development Manager
              with 5+ years of experience delivering software, digital
              products, CRM initiatives, and technology projects across
              cross-functional teams.
            </p>

            <p>
              My work sits between the technical, operational, and human
              sides of a project: creating clarity, managing
              dependencies and risks, aligning stakeholders, and helping
              teams turn complex requirements into work that can
              actually be delivered.
            </p>

            <p>
              My engineering background gives me a structured way of
              thinking, while years of working with software teams have
              taught me that successful delivery depends just as much
              on communication, judgment, and collaboration as it does
              on process.
            </p>

            <p>
              Outside of technology, I'm also a musician and creative
              producer. My experience in music, media, and animation
              has given me another perspective on collaboration,
              iteration, and creative production — and it is becoming
              increasingly relevant to the kind of technology and
              creative projects I want to work on.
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
              From engineering foundations to software and creative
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

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const platforms = [
  "Web",
  "Mobile",
  "Smart TV",
  "Live Streaming",
  "Video on Demand",
  "Scrum",
  "Kanban",
  "QA / UAT",
  "API Integrations",
  "Release Management",
];

const responsibilities = [
  {
    title: "Delivery Roadmap & Release Sequencing",
    description:
      "Coordinated delivery milestones and release sequencing across Web, Mobile, and Smart TV, aligning engineering capacity, testing activities, and external dependencies.",
  },
  {
    title: "Cross-Team Coordination",
    description:
      "Maintained alignment across engineering, QA, Product, UI, Data, infrastructure, external partners, and business stakeholders throughout the delivery lifecycle.",
  },
  {
    title: "QA & Release Readiness",
    description:
      "Coordinated integration testing, QA, UAT, defect prioritization, release readiness, and post-release stabilization across multiple platforms.",
  },
  {
    title: "Dependencies & Risk Management",
    description:
      "Tracked approximately 6–8 API and integration dependencies, identified delivery risks, escalated blockers, and coordinated mitigation activities.",
  },
  {
    title: "Capacity & Priority Management",
    description:
      "Coordinated competing priorities, shared technical resources, development capacity, and operational requirements across the product lifecycle.",
  },
  {
    title: "Stakeholder Communication",
    description:
      "Communicated delivery progress, milestone forecasts, dependencies, risks, and priority changes to technical teams and business stakeholders.",
  },
];

const decisions = [
  {
    title: "Managing an External API Delay",
    challenge:
      "An external vendor dependency delayed the availability of an API required for planned integration activities.",
    action:
      "Reviewed affected dependencies, identified work that could proceed independently, and resequenced development activities to reduce idle time while coordinating with the external partner.",
    outcome:
      "Maintained progress on unaffected work and resumed integration activities once the external dependency became available.",
  },
  {
    title: "Improving Request Intake & Prioritization",
    challenge:
      "New business and operational requests were reaching developers directly, creating interruptions and competing priorities.",
    action:
      "Introduced a more structured intake process through Product, ensuring requests were reviewed, prioritized, and communicated through an agreed delivery workflow.",
    outcome:
      "Created clearer ownership, improved priority visibility, and reduced unplanned interruptions to development activities.",
  },
  {
    title: "Adapting the Delivery Model",
    challenge:
      "As the platform transitioned into live production, operational issues and ongoing requests required a different delivery approach from planned development.",
    action:
      "Supported the transition from Scrum-based development cycles to a Kanban-style workflow for live operations, issue management, and continuous delivery.",
    outcome:
      "Established a delivery approach better suited to changing operational priorities and ongoing production needs.",
  },
];

const releaseStages = [
  {
    number: "01",
    title: "Web Platform",
    description:
      "Coordinated the initial web release, establishing the core streaming experience, product functionality, integrations, and testing processes.",
  },
  {
    number: "02",
    title: "Mobile Applications",
    description:
      "Coordinated the expansion to mobile platforms, aligning development priorities, shared dependencies, platform-specific requirements, and release readiness.",
  },
  {
    number: "03",
    title: "Smart TV",
    description:
      "Supported the extension of the streaming experience to television platforms, coordinating integration requirements, testing, and delivery dependencies.",
  },
  {
    number: "04",
    title: "Live Operations",
    description:
      "Coordinated ongoing releases, operational requests, defect prioritization, production stabilization, and continuous improvements.",
  },
];

const ecosystem = [
  "Web Platform",
  "Mobile Applications",
  "Smart TV",
  "Live Streaming",
  "Video on Demand",
  "User Accounts & Profiles",
  "Content Search & Discovery",
  "Favorites & Viewing History",
  "Comments & Ratings",
  "External Technology Partners",
  "6–8 API / Integration Dependencies",
  "50K+ Users",
];

const lessons = [
  {
    title: "Manage Dependencies Across Teams",
    description:
      "Multi-platform delivery requires visibility into dependencies across the entire product ecosystem, rather than focusing only on individual team progress.",
  },
  {
    title: "Protect Delivery Through Resequencing",
    description:
      "When an external dependency is delayed, identifying independent work and adjusting the delivery sequence can help maintain momentum.",
  },
  {
    title: "Adapt Processes to the Product Lifecycle",
    description:
      "A delivery framework that works during planned development may need to evolve once a product enters live production.",
  },
  {
    title: "Create Clear Intake & Ownership",
    description:
      "Structured request intake and transparent prioritization help protect engineering capacity while keeping business needs visible.",
  },
  {
    title: "Release Readiness Is Cross-Functional",
    description:
      "Successful releases depend on alignment across engineering, QA, Product, infrastructure, business stakeholders, and external partners.",
  },
  {
    title: "Optimize the Whole Delivery System",
    description:
      "Effective project management requires balancing milestones, dependencies, capacity, quality, and business priorities across the entire delivery environment.",
  },
];

export default function AvaMediaPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pb-24 pt-20 md:pb-32 md:pt-28">
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-[-180px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-indigo-100/50 blur-3xl" />

            <div className="absolute -left-40 top-80 h-[400px] w-[400px] rounded-full bg-sky-100/40 blur-3xl" />

            <div className="absolute -right-40 top-40 h-[400px] w-[400px] rounded-full bg-violet-100/40 blur-3xl" />
          </div>

          <div className="mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Multi-Platform Software & Technical Delivery
              </span>

              <h1 className="mt-6 text-5xl font-black tracking-tight text-zinc-950 md:text-7xl">
                Ava Media
              </h1>

              <p className="mt-7 max-w-3xl text-xl leading-8 text-zinc-600 md:text-2xl">
                Full-lifecycle delivery of a digital streaming
                platform across Web, Mobile, and Smart TV.
              </p>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-500">
                Coordinated cross-functional teams, release
                sequencing, technical dependencies, external
                partners, and live production for a digital
                product serving more than 50,000 users.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {platforms.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Project Snapshot */}
        <section className="border-t border-zinc-100 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 md:grid-cols-4">
              {[
                {
                  value: "50K+",
                  label: "Users",
                },
                {
                  value: "3",
                  label: "Major Platforms",
                },
                {
                  value: "~15",
                  label: "Contributors",
                },
                {
                  value: "6–8",
                  label: "API / Integration Dependencies",
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm"
                >
                  <div className="text-4xl font-bold tracking-tight text-zinc-900">
                    {stat.value}
                  </div>

                  <p className="mt-3 text-sm font-medium text-zinc-500">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Challenge */}
        <section className="bg-zinc-50 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                  The Challenge
                </span>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                  Delivering a connected product across
                  multiple platforms and technical teams.
                </h2>
              </div>

              <div>
                <p className="text-lg leading-8 text-zinc-600">
                  Ava Media was a digital streaming product
                  offering live television and video-on-demand
                  content across Web, Mobile, and Smart TV.
                  The product included user accounts, profiles,
                  content discovery, favorites, viewing history,
                  comments, and ratings.
                </p>

                <p className="mt-6 text-lg leading-8 text-zinc-600">
                  Delivery involved approximately 15
                  contributors across engineering, QA,
                  Product, UI, Data, infrastructure, and
                  external technology partners.
                </p>

                <p className="mt-6 text-lg leading-8 text-zinc-600">
                  The environment included approximately
                  6–8 API and integration dependencies.
                  Shared technical resources, external
                  deliverables, platform-specific requirements,
                  and changing business priorities required
                  continuous coordination throughout the
                  delivery lifecycle.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* My Role */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                My Role
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Technical Project Management across the
                product delivery lifecycle.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                As Technical Project Manager at Carbon,
                my responsibility was to maintain alignment
                across delivery milestones, technical
                dependencies, team capacity, stakeholder
                priorities, testing, and production releases.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {responsibilities.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-zinc-200 bg-white p-8"
                >
                  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                    {item.title}
                  </span>

                  <p className="mt-4 leading-7 text-zinc-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Key Decisions */}
        <section className="bg-zinc-50 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Key Decisions
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Managing dependencies, priorities,
                and changing delivery needs.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                Selected examples of how I addressed
                delivery challenges and adapted the
                project workflow throughout the
                product lifecycle.
              </p>
            </div>

            <div className="mt-12 space-y-6">
              {decisions.map((decision) => (
                <div
                  key={decision.title}
                  className="rounded-3xl border border-zinc-200 bg-white p-8 md:p-10"
                >
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-900">
                    {decision.title}
                  </h3>

                  <div className="mt-8 grid gap-8 md:grid-cols-3">
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                        Challenge
                      </span>

                      <p className="mt-3 leading-7 text-zinc-600">
                        {decision.challenge}
                      </p>
                    </div>

                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                        Action
                      </span>

                      <p className="mt-3 leading-7 text-zinc-600">
                        {decision.action}
                      </p>
                    </div>

                    <div>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                        Outcome
                      </span>

                      <p className="mt-3 leading-7 text-zinc-600">
                        {decision.outcome}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Release Roadmap */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Release Roadmap
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                From initial release to a multi-platform
                streaming ecosystem.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                Delivery progressed through successive
                platform releases, with ongoing coordination
                of shared functionality, dependencies,
                testing, and operational readiness.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {releaseStages.map((stage) => (
                <div
                  key={stage.number}
                  className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm"
                >
                  <span className="text-4xl font-bold tracking-tight text-indigo-200">
                    {stage.number}
                  </span>

                  <h3 className="mt-5 text-xl font-bold text-zinc-900">
                    {stage.title}
                  </h3>

                  <p className="mt-4 leading-7 text-zinc-600">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Delivery Model */}
        <section className="bg-zinc-950 px-6 py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Delivery Model
              </span>

              <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                The delivery approach evolved with
                the product lifecycle.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-300">
                During active development, the team
                worked through structured Scrum-based
                delivery cycles. Once the product moved
                into live production, the workflow
                shifted toward a Kanban-style approach
                focused on continuous delivery,
                operational priorities, and stabilization.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
                  Development
                </span>

                <h3 className="mt-4 text-2xl font-semibold">
                  Scrum-based Delivery
                </h3>

                <p className="mt-4 leading-7 text-zinc-300">
                  Coordinated sprint planning, backlog
                  priorities, engineering capacity,
                  integration dependencies, QA,
                  milestones, and release readiness
                  through structured development cycles.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
                  Live Production
                </span>

                <h3 className="mt-4 text-2xl font-semibold">
                  Kanban-style Workflow
                </h3>

                <p className="mt-4 leading-7 text-zinc-300">
                  Supported continuous prioritization,
                  structured request intake, production
                  issues, defect management, ongoing
                  releases, and post-release stabilization.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Product Ecosystem */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                  Product Ecosystem
                </span>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                  A connected streaming experience
                  across multiple technical touchpoints.
                </h2>
              </div>

              <div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {ecosystem.map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-4 text-sm font-medium text-zinc-700"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Outcome */}
        <section className="bg-indigo-50 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Results & Business Impact
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Delivered a live multi-platform
                streaming product serving 50K+ users.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                The project progressed from active
                development through successive platform
                releases and into live production.
                The delivery approach adapted to changing
                priorities, external dependencies,
                operational needs, and continuous
                product improvements.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  value: "50K+",
                  label:
                    "Users supported across the product ecosystem",
                },
                {
                  value: "3",
                  label:
                    "Major platforms: Web, Mobile, and Smart TV",
                },
                {
                  value: "~15",
                  label:
                    "Contributors across the delivery environment",
                },
              ].map((result) => (
                <div
                  key={result.label}
                  className="rounded-3xl border border-indigo-100 bg-white p-8"
                >
                  <div className="text-4xl font-bold tracking-tight text-zinc-900">
                    {result.value}
                  </div>

                  <p className="mt-3 text-sm text-zinc-500">
                    {result.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {[
                {
                  title: "Delivery Continuity",
                  description:
                    "Maintained progress on unaffected development activities during an external integration delay.",
                },
                {
                  title: "Structured Prioritization",
                  description:
                    "Improved request visibility and ownership through a more structured Product-led intake process.",
                },
                {
                  title: "Multi-Platform Coordination",
                  description:
                    "Aligned release activities, testing, and shared dependencies across three major platforms.",
                },
                {
                  title: "Operational Transition",
                  description:
                    "Adapted the delivery workflow from planned development to ongoing live production and stabilization.",
                },
              ].map((result) => (
                <div
                  key={result.title}
                  className="rounded-3xl border border-indigo-100 bg-white p-8"
                >
                  <h3 className="text-xl font-bold text-zinc-900">
                    {result.title}
                  </h3>

                  <p className="mt-4 leading-7 text-zinc-600">
                    {result.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* What I Learned */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Lessons Learned
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Delivery management is about keeping
                the whole system moving.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {lessons.map((lesson) => (
                <div
                  key={lesson.title}
                  className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8"
                >
                  <h3 className="text-lg font-bold text-zinc-900">
                    {lesson.title}
                  </h3>

                  <p className="mt-4 leading-7 text-zinc-600">
                    {lesson.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Back */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-indigo-600 hover:shadow-xl"
            >
              Back to Selected Work

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

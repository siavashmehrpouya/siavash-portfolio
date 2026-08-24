import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const platforms = [
  "Web",
  "Mobile",
  "Smart TV",
  "Scrum",
  "QA / UAT",
  "API Integrations",
];

const responsibilities = [
  {
    title: "Release Sequencing",
    description:
      "Coordinated release sequencing across multiple platforms while aligning engineering, QA, and external dependencies.",
  },
  {
    title: "QA & UAT",
    description:
      "Coordinated QA and UAT activities, helping the team identify blockers, clarify priorities, and prepare releases for production.",
  },
  {
    title: "Dependencies & Blockers",
    description:
      "Tracked dependencies across internal teams, external partners, and approximately 6–8 API or integration touchpoints.",
  },
  {
    title: "Stakeholder Alignment",
    description:
      "Kept engineering, QA, partners, and stakeholders aligned around changing priorities, delivery decisions, and production needs.",
  },
];

const ecosystem = [
  "Web",
  "Mobile",
  "Smart TV",
  "6 Engineers",
  "1–3 QA",
  "~3 External Partners",
  "6–8 API / Integration Dependencies",
  "50K+ Users",
];

const lessons = [
  "Multi-platform delivery requires active dependency management across technical boundaries, not just within an individual engineering team.",
  "Release sequencing becomes increasingly important when multiple platforms and external dependencies need to move together.",
  "The delivery model can evolve with the product, from structured development cycles to a more continuous production and stabilization workflow.",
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
                Software & Technical Project Delivery
              </span>

              <h1 className="mt-6 text-5xl font-black tracking-tight text-zinc-950 md:text-7xl">
                Ava Media
              </h1>

              <p className="mt-7 max-w-3xl text-xl leading-8 text-zinc-600 md:text-2xl">
                Multi-platform software delivery across Web, Mobile,
                and Smart TV.
              </p>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-500">
                Coordinated delivery across engineering, QA, external
                partners, and stakeholders for a digital product serving
                more than 50,000 users.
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
              <div className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm">
                <div className="text-4xl font-bold tracking-tight text-zinc-900">
                  50K+
                </div>

                <p className="mt-3 text-sm font-medium text-zinc-500">
                  Users
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm">
                <div className="text-4xl font-bold tracking-tight text-zinc-900">
                  6
                </div>

                <p className="mt-3 text-sm font-medium text-zinc-500">
                  Engineers
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm">
                <div className="text-4xl font-bold tracking-tight text-zinc-900">
                  ~15
                </div>

                <p className="mt-3 text-sm font-medium text-zinc-500">
                  Contributors
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm">
                <div className="text-4xl font-bold tracking-tight text-zinc-900">
                  6–8
                </div>

                <p className="mt-3 text-sm font-medium text-zinc-500">
                  API / Integration Dependencies
                </p>
              </div>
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
                  Coordinating delivery across platforms, teams, and
                  technical dependencies.
                </h2>
              </div>

              <div>
                <p className="text-lg leading-8 text-zinc-600">
                  Ava Media was a multi-platform digital product
                  spanning Web, Mobile, and Smart TV. Delivery involved
                  approximately 15 contributors, including 6 engineers,
                  1–3 QA resources, and approximately 3 external
                  partners.
                </p>

                <p className="mt-6 text-lg leading-8 text-zinc-600">
                  The delivery environment also included approximately
                  6–8 API and integration dependencies. Keeping releases,
                  testing, priorities, dependencies, and stakeholder
                  expectations aligned was a central part of the project
                  coordination.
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
                Coordinating technical delivery from development through
                live production.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                My focus was keeping the different parts of the delivery
                process connected: engineering work, QA, releases,
                dependencies, external partners, and stakeholder
                priorities.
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

        {/* Delivery Model */}
        <section className="bg-zinc-950 px-6 py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Delivery Model
              </span>

              <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                The delivery approach evolved with the product lifecycle.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-300">
                During active development, the team worked in a
                Scrum-style model. Once the product moved into live
                production, the workflow shifted toward a Kanban-style
                approach focused on ongoing delivery and stabilization.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
                  Development
                </span>

                <h3 className="mt-4 text-2xl font-semibold">
                  Scrum-style Delivery
                </h3>

                <p className="mt-4 leading-7 text-zinc-300">
                  Coordinated development work, priorities, engineering,
                  QA, and stakeholder alignment through structured
                  delivery cycles.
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
                  Supported continuous prioritization, live issues,
                  dependencies, production needs, and post-release
                  stabilization.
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
                  A multi-platform product with multiple technical
                  touchpoints.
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
                Outcome
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Supported delivery of a live multi-platform product
                serving 50K+ users.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                The project progressed from active development into
                live production, with the delivery approach adapting to
                the needs of ongoing releases, operational issues,
                dependencies, and post-release stabilization.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-indigo-100 bg-white p-8">
                <div className="text-4xl font-bold tracking-tight text-zinc-900">
                  50K+
                </div>

                <p className="mt-3 text-sm text-zinc-500">
                  Users supported across the product ecosystem
                </p>
              </div>

              <div className="rounded-3xl border border-indigo-100 bg-white p-8">
                <div className="text-4xl font-bold tracking-tight text-zinc-900">
                  3
                </div>

                <p className="mt-3 text-sm text-zinc-500">
                  Major platforms: Web, Mobile, and Smart TV
                </p>
              </div>

              <div className="rounded-3xl border border-indigo-100 bg-white p-8">
                <div className="text-4xl font-bold tracking-tight text-zinc-900">
                  ~15
                </div>

                <p className="mt-3 text-sm text-zinc-500">
                  Contributors across the delivery environment
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What I Learned */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                What I Learned
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Delivery management is about keeping the whole system
                moving.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {lessons.map((lesson) => (
                <div
                  key={lesson}
                  className="rounded-3xl border border-zinc-200 bg-zinc-50 p-8"
                >
                  <p className="leading-7 text-zinc-600">
                    {lesson}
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
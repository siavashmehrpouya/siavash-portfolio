import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const tags = [
  "Animation",
  "Production Management",
  "Project Management",
  "Creative Production",
];

const stats = [
  {
    value: "7",
    label: "Current Team Members",
  },
  {
    value: "20",
    label: "Planned Episodes",
  },
  {
    value: "~5 min",
    label: "Per Episode",
  },
  {
    value: "9–12 mo.",
    label: "Target Production Duration",
  },
];

const responsibilities = [
  {
    title: "Production Timeline",
    description:
      "Coordinate production timelines and help keep work progressing toward planned episode and delivery milestones.",
  },
  {
    title: "Deliverables",
    description:
      "Track production deliverables and maintain visibility into what needs to be completed, reviewed, and moved forward.",
  },
  {
    title: "Reviews & Dependencies",
    description:
      "Coordinate reviews and dependencies between different parts of the production process so that blockers are identified early.",
  },
  {
    title: "Team Communication",
    description:
      "Support communication across the seven-person team and keep everyone aligned on current priorities and next steps.",
  },
];

const productionScope = [
  {
    value: "4",
    title: "Core Characters",
    description:
      "A central family forms the core of the production's character structure.",
  },
  {
    value: "~10",
    title: "Supporting Characters",
    description:
      "Additional characters are currently anticipated as part of the broader production.",
  },
  {
    value: "20",
    title: "Planned Episodes",
    description:
      "Approximately five minutes of animation planned for each episode.",
  },
];

const workflow = [
  "Planning",
  "Production",
  "Review",
  "Revision",
  "Delivery",
];

const skills = [
  "Project Management",
  "Production Planning",
  "Timeline Management",
  "Dependency Management",
  "Creative Production",
  "Team Communication",
  "Review Coordination",
  "Delivery Management",
];

export default function AnimationProductionPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-6 pb-24 pt-20 md:pb-32 md:pt-28">
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-[-180px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-violet-100/60 blur-3xl" />

            <div className="absolute -left-40 top-72 h-[420px] w-[420px] rounded-full bg-indigo-100/40 blur-3xl" />

            <div className="absolute -right-40 bottom-20 h-[420px] w-[420px] rounded-full bg-sky-100/40 blur-3xl" />
          </div>

          <div className="mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Creative Production
              </span>

              <h1 className="mt-6 text-5xl font-black tracking-tight text-zinc-950 md:text-7xl">
                Animation
                <br />
                Production
              </h1>

              <p className="mt-7 max-w-3xl text-xl leading-8 text-zinc-600 md:text-2xl">
                Managing a television animation production
                from planning through delivery.
              </p>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-500">
                An ongoing production project where I coordinate
                timelines, deliverables, reviews, dependencies,
                and communication across a creative production team.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {tags.map((tag) => (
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

        {/* Production Snapshot */}
        <section className="border-t border-zinc-100 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 md:grid-cols-4">
              {stats.map((stat) => (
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

        {/* Production Context */}
        <section className="bg-zinc-50 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                  Production Context
                </span>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                  A creative production environment where
                  storytelling meets project management.
                </h2>
              </div>

              <div>
                <p className="text-lg leading-8 text-zinc-600">
                  This is an ongoing television animation
                  production developed for a television network.
                </p>

                <p className="mt-6 text-lg leading-8 text-zinc-600">
                  The production is planned as a 20-episode series,
                  with each episode approximately five minutes
                  long and a target production duration of
                  approximately nine to twelve months.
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
                Managing creative production and delivery.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                As a part-time Project Manager, I help translate
                the creative production plan into an organized
                delivery process.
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

        {/* Production Scope */}
        <section className="bg-zinc-950 px-6 py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Production Scope
              </span>

              <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                An episodic production with a defined
                creative scope.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-300">
                The current plan includes a family of four
                core characters supported by approximately
                ten supporting characters, with production
                organized across a nine-to-twelve-month
                target timeline.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {productionScope.map((item) => (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur"
                >
                  <div className="text-4xl font-bold">
                    {item.value}
                  </div>

                  <h3 className="mt-4 text-xl font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-zinc-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Production Workflow */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Production Workflow
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Managing the flow between creative work
                and delivery.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                Animation production involves interconnected
                creative tasks, reviews, dependencies, and
                deliverables. My focus is keeping that flow
                visible and coordinated while allowing the
                creative team to do its work.
              </p>
            </div>

            <div className="mt-14 flex flex-col gap-4 md:flex-row md:items-center">
              {workflow.map((stage, index) => (
                <div
                  key={stage}
                  className="flex flex-1 items-center gap-4"
                >
                  <div className="flex-1 rounded-2xl border border-zinc-200 bg-zinc-50 px-5 py-5 text-center">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">
                      0{index + 1}
                    </span>

                    <p className="mt-2 font-semibold text-zinc-800">
                      {stage}
                    </p>
                  </div>

                  {index < workflow.length - 1 && (
                    <span className="hidden text-xl text-zinc-300 md:block">
                      →
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Current Status */}
        <section className="bg-indigo-50 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-[0.7fr_1.3fr] md:items-center">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Production In Progress
                </span>
              </div>

              <div>
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                  The project is currently in production.
                </h2>

                <p className="mt-6 text-lg leading-8 text-zinc-600">
                  Current activities focus on production
                  planning, episode coordination, creative
                  reviews, dependency management, and
                  delivery milestones.
                </p>

                <p className="mt-5 text-lg leading-8 text-zinc-600">
                  As production progresses, confirmed
                  milestones and measurable outcomes will
                  provide further insight into the project
                  and its delivery.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Transferable Skills */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Why It Matters
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Creative production requires strong
                delivery management.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                This project brings my technical project
                management experience into a creative production
                environment, where schedules, dependencies,
                communication, reviews, and delivery discipline
                are essential to supporting the creative process.
              </p>
            </div>

            <div className="mt-12 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-medium text-zinc-700"
                >
                  {skill}
                </span>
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
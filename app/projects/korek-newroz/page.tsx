import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function KorekNewrozPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pb-24 pt-20 md:pb-32 md:pt-28">
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-[-180px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-amber-100/50 blur-3xl" />

            <div className="absolute -left-40 top-72 h-[420px] w-[420px] rounded-full bg-indigo-100/40 blur-3xl" />

            <div className="absolute -right-40 bottom-20 h-[420px] w-[420px] rounded-full bg-rose-100/40 blur-3xl" />
          </div>

          <div className="mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Creative Campaign
              </span>

              <h1 className="mt-6 text-5xl font-black tracking-tight text-zinc-950 md:text-7xl">
                Korek
                <br />
                Newroz Campaign
              </h1>

              <p className="mt-7 max-w-3xl text-xl leading-8 text-zinc-600 md:text-2xl">
                Creative campaign production combining cultural
                storytelling, media, and music.
              </p>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-500">
                A Newroz campaign project involving creative production,
                TVC development, stakeholder coordination, timelines,
                and delivery across campaign requirements.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "Newroz Campaign",
                  "TVC Production",
                  "Creative Production",
                  "Music",
                  "Stakeholder Coordination",
                ].map((tag) => (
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
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Campaign
                </span>

                <h3 className="mt-4 text-2xl font-bold text-zinc-900">
                  Newroz
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  A culturally focused campaign built around the
                  Newroz occasion.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Production
                </span>

                <h3 className="mt-4 text-2xl font-bold text-zinc-900">
                  TVC + Deliverables
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  Creative production involving TVC work and related
                  campaign deliverables.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Focus
                </span>

                <h3 className="mt-4 text-2xl font-bold text-zinc-900">
                  Creative Delivery
                </h3>

                <p className="mt-3 text-sm leading-6 text-zinc-500">
                  Coordinating creative requirements, timelines,
                  stakeholders, and production delivery.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Campaign Context */}
        <section className="bg-zinc-50 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                  Campaign Context
                </span>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                  Bringing cultural storytelling into a structured
                  production process.
                </h2>
              </div>

              <div>
                <p className="text-lg leading-8 text-zinc-600">
                  Newroz provided the creative and cultural context for
                  the campaign, with the work combining storytelling,
                  media production, and music.
                </p>

                <p className="mt-6 text-lg leading-8 text-zinc-600">
                  Like any production-driven project, the creative
                  direction had to be translated into concrete
                  deliverables, timelines, reviews, and coordinated
                  execution.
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
                Coordinating the production behind the creative work.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                My involvement focused on helping move the campaign
                from creative requirements toward coordinated
                production and delivery.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-zinc-200 bg-white p-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Production Coordination
                </span>

                <p className="mt-4 leading-7 text-zinc-600">
                  Coordinated production requirements and helped keep
                  campaign deliverables moving through the production
                  process.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Timeline Management
                </span>

                <p className="mt-4 leading-7 text-zinc-600">
                  Supported timeline coordination across the different
                  stages and requirements of the campaign production.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Stakeholder Coordination
                </span>

                <p className="mt-4 leading-7 text-zinc-600">
                  Helped align stakeholders around production
                  requirements, reviews, priorities, and delivery
                  expectations.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Creative Delivery
                </span>

                <p className="mt-4 leading-7 text-zinc-600">
                  Worked across the creative and production sides of
                  the project to help translate campaign ideas into
                  deliverable work.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Production */}
        <section className="bg-zinc-950 px-6 py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Production
              </span>

              <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                Creative ideas still need disciplined execution.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-300">
                The campaign required coordination between creative
                direction and the practical realities of production,
                including timelines, reviews, dependencies, and final
                deliverables.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
                  01
                </span>

                <h3 className="mt-4 text-xl font-semibold">
                  Creative Direction
                </h3>

                <p className="mt-4 leading-7 text-zinc-300">
                  Translating the campaign concept and cultural
                  context into practical production requirements.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
                  02
                </span>

                <h3 className="mt-4 text-xl font-semibold">
                  Production
                </h3>

                <p className="mt-4 leading-7 text-zinc-300">
                  Coordinating the work required to move the TVC and
                  related campaign deliverables forward.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
                  03
                </span>

                <h3 className="mt-4 text-xl font-semibold">
                  Delivery
                </h3>

                <p className="mt-4 leading-7 text-zinc-300">
                  Keeping stakeholders aligned around reviews,
                  requirements, timelines, and final delivery.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Creative + Technical */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                  Creative + Technical
                </span>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                  A project where technology, production, and
                  storytelling intersect.
                </h2>
              </div>

              <div>
                <p className="text-lg leading-8 text-zinc-600">
                  The Newroz campaign is a good example of a different
                  side of my project-management experience: working in
                  an environment where the final result depends on
                  both creative quality and coordinated execution.
                </p>

                <p className="mt-6 text-lg leading-8 text-zinc-600">
                  My background in technology and project delivery,
                  combined with my experience in music and creative
                  production, gives me a practical understanding of
                  both sides of that equation.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {[
                    "Creative Production",
                    "Campaign Delivery",
                    "TVC Production",
                    "Stakeholder Management",
                    "Timeline Coordination",
                    "Music",
                    "Cultural Storytelling",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-600"
                    >
                      {skill}
                    </span>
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
                Project Perspective
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Creative production taught me to manage a different
                kind of delivery challenge.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                Unlike a conventional software project, creative
                production has a different relationship between
                iteration, quality, stakeholders, and deadlines.
                Working in that environment strengthened my ability to
                coordinate people and deliverables while respecting
                the creative process.
              </p>
            </div>
          </div>
        </section>

        {/* Visuals Placeholder */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="rounded-[2rem] border border-dashed border-zinc-300 bg-zinc-50 px-8 py-16 text-center">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-zinc-400">
                Campaign Visuals
              </span>

              <h2 className="mt-4 text-2xl font-bold text-zinc-800">
                Production images and campaign work
              </h2>

              <p className="mx-auto mt-4 max-w-xl leading-7 text-zinc-500">
                Campaign visuals, production stills, and selected
                creative work will be added here.
              </p>
            </div>
          </div>
        </section>

        {/* Back */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <a
              href="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-indigo-600 hover:shadow-xl"
            >
              Back to Selected Work

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
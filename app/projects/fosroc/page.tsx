import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function FosrocPage() {
  return (
    <>
      <Navbar />

      <main className="bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pb-24 pt-20 md:pb-32 md:pt-28">
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-[-180px] h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-indigo-100/50 blur-3xl" />

            <div className="absolute -right-40 top-40 h-[400px] w-[400px] rounded-full bg-sky-100/40 blur-3xl" />
          </div>

          <div className="mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Engineering Case Study
              </span>

              <h1 className="mt-6 text-5xl font-black tracking-tight text-zinc-950 md:text-7xl">
                Concrete Mix
                <br />
                Optimization
              </h1>

              <p className="mt-7 max-w-3xl text-xl leading-8 text-zinc-600 md:text-2xl">
                Engineering analysis, field validation, and cost
                optimization.
              </p>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-500">
                Developed and validated optimized concrete mix designs
                through field sampling, laboratory testing, and
                engineering analysis while maintaining required
                performance.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  "Concrete Mix Design",
                  "Engineering",
                  "Cost Optimization",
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

        {/* Challenge */}
        <section className="border-t border-zinc-100 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                  The Challenge
                </span>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                  Optimizing cost without compromising performance.
                </h2>
              </div>

              <div>
                <p className="text-lg leading-8 text-zinc-600">
                  The project required a more cost-efficient concrete
                  mix while maintaining the required performance
                  characteristics.
                </p>

                <p className="mt-6 text-lg leading-8 text-zinc-600">
                  The work combined field observations, laboratory
                  testing, and engineering analysis to evaluate and
                  validate alternative mix designs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* My Role */}
        <section className="bg-zinc-50 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                My Role
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Connecting engineering analysis with a practical,
                measurable outcome.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-zinc-200 bg-white p-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Engineering Analysis
                </span>

                <p className="mt-4 leading-7 text-zinc-600">
                  Evaluated field observations and laboratory results
                  to assess concrete mix performance and identify
                  opportunities for optimization.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Field & Laboratory
                </span>

                <p className="mt-4 leading-7 text-zinc-600">
                  Connected field sampling and laboratory testing to
                  validate alternative mix designs under practical
                  project conditions.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Optimization
                </span>

                <p className="mt-4 leading-7 text-zinc-600">
                  Supported the development of an optimized mix design
                  focused on reducing cement-related cost while
                  maintaining required performance.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  Commercial Impact
                </span>

                <p className="mt-4 leading-7 text-zinc-600">
                  The engineering optimization translated into a
                  measurable commercial result, with approximately
                  $500,000 in cement-cost savings.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Results */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
                <div className="text-4xl font-bold tracking-tight text-zinc-900">
                  ~$500K
                </div>

                <p className="mt-3 text-sm font-medium text-zinc-500">
                  Cement Cost Savings
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
                <div className="text-4xl font-bold tracking-tight text-zinc-900">
                  Field + Lab
                </div>

                <p className="mt-3 text-sm font-medium text-zinc-500">
                  Validation Approach
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
                <div className="text-4xl font-bold tracking-tight text-zinc-900">
                  Maintained
                </div>

                <p className="mt-3 text-sm font-medium text-zinc-500">
                  Required Performance
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Approach */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                My Approach
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                From field data to an optimized mix.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                The work involved collecting field samples, evaluating
                laboratory results, and applying engineering analysis
                to develop and validate optimized concrete mix designs.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-zinc-200 bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-zinc-200/40">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  01
                </span>

                <h3 className="mt-4 text-xl font-semibold text-zinc-900">
                  Field Sampling
                </h3>

                <p className="mt-4 leading-7 text-zinc-600">
                  Collected and evaluated field samples to establish
                  performance data and understand the existing mix.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-zinc-200/40">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  02
                </span>

                <h3 className="mt-4 text-xl font-semibold text-zinc-900">
                  Laboratory Testing
                </h3>

                <p className="mt-4 leading-7 text-zinc-600">
                  Used laboratory testing to evaluate alternative mix
                  designs and validate their performance
                  characteristics.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8 transition-shadow hover:shadow-xl hover:shadow-zinc-200/40">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-600">
                  03
                </span>

                <h3 className="mt-4 text-xl font-semibold text-zinc-900">
                  Engineering Analysis
                </h3>

                <p className="mt-4 leading-7 text-zinc-600">
                  Analyzed the results to identify an optimized mix
                  design that reduced cement cost while maintaining
                  required performance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Outcome */}
        <section className="bg-zinc-950 px-6 py-24 text-white md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-300">
                  Outcome
                </span>

                <h2 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
                  A measurable engineering and commercial result.
                </h2>
              </div>

              <div>
                <div className="text-6xl font-black tracking-tight md:text-7xl">
                  ~$500K
                </div>

                <p className="mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
                  Approximately $500,000 in cement-cost savings through
                  an optimized concrete mix design while maintaining
                  the required performance requirements.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Technical Context */}
        <section className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr]">
              <div>
                <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                  Technical Context
                </span>

                <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                  Engineering work grounded in real project conditions.
                </h2>
              </div>

              <div>
                <p className="text-lg leading-8 text-zinc-600">
                  The work combined practical field data with
                  laboratory testing and engineering analysis.
                </p>

                <p className="mt-6 text-lg leading-8 text-zinc-600">
                  The focus was not simply reducing material usage,
                  but finding an optimized solution that could satisfy
                  the required performance criteria.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {[
                    "Concrete Mix Design",
                    "Field Sampling",
                    "Laboratory Testing",
                    "Engineering Analysis",
                    "Cost Optimization",
                    "Performance Validation",
                  ].map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2 text-sm font-medium text-zinc-600"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Lessons */}
        <section className="bg-zinc-50 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                What I Learned
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
                Technical decisions can create significant commercial
                value.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl border border-zinc-200 bg-white p-8">
                <p className="leading-7 text-zinc-600">
                  Engineering optimization is strongest when decisions
                  are supported by both field evidence and laboratory
                  data.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8">
                <p className="leading-7 text-zinc-600">
                  Cost reduction should be evaluated together with
                  performance requirements rather than treated as a
                  separate objective.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-white p-8">
                <p className="leading-7 text-zinc-600">
                  Technical analysis can create significant commercial
                  value when it leads to a practical, validated
                  solution.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Back to Projects */}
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
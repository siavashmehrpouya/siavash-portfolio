import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowUpRight,
  Mail,
  MapPin,
} from "lucide-react";

export default function ContactPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden px-6 pb-24 pt-24 md:pb-32 md:pt-32">
          <div className="absolute inset-0 -z-10">
            <div className="absolute left-1/2 top-[-220px] h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-indigo-100/50 blur-3xl" />

            <div className="absolute -right-40 top-72 h-[420px] w-[420px] rounded-full bg-violet-100/40 blur-3xl" />
          </div>

          <div className="mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-600">
                Contact
              </p>

              <h1 className="mt-6 text-5xl font-black tracking-tight text-zinc-950 md:text-7xl">
                Let&apos;s talk.
              </h1>

              <p className="mt-7 max-w-3xl text-xl leading-8 text-zinc-600 md:text-2xl">
                I&apos;m always open to conversations about technology,
                software delivery, creative production, and interesting
                projects.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Options */}
        <section className="border-t border-zinc-100 px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-6 md:grid-cols-3">
              {/* Professional */}
              <a
                href="mailto:siavash.mehrpouya@gmail.com?subject=Professional%20Opportunity"
                className="group rounded-3xl border border-zinc-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-100/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50">
                  <BriefcaseIcon />
                </div>

                <h2 className="mt-7 text-xl font-bold text-zinc-900">
                  Professional Opportunities
                </h2>

                <p className="mt-3 leading-7 text-zinc-600">
                  Technical Project Management, Development Management,
                  software delivery, digital products, and technology
                  projects.
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
                  Get in touch
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>

              {/* Creative */}
              <a
                href="mailto:siavash.mehrpouya@gmail.com?subject=Creative%20Project"
                className="group rounded-3xl border border-zinc-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-100/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50">
                  <CreativeIcon />
                </div>

                <h2 className="mt-7 text-xl font-bold text-zinc-900">
                  Creative Projects
                </h2>

                <p className="mt-3 leading-7 text-zinc-600">
                  Animation, media production, music, creative
                  collaboration, and projects where technology and
                  creativity intersect.
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>

              {/* General */}
              <a
                href="mailto:siavash.mehrpouya@gmail.com?subject=Hello%20Siavash"
                className="group rounded-3xl border border-zinc-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-100/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100">
                  <Mail className="h-5 w-5 text-zinc-700" />
                </div>

                <h2 className="mt-7 text-xl font-bold text-zinc-900">
                  Say Hello
                </h2>

                <p className="mt-3 leading-7 text-zinc-600">
                  Have a question, an idea, or simply want to connect?
                  Feel free to reach out.
                </p>

                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-zinc-900">
                  Send an email
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Direct Contact */}
        <section className="bg-zinc-950 px-6 py-20 text-white md:py-24">
          <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-indigo-300">
                Direct Contact
              </p>

              <a
                href="mailto:siavash.mehrpouya@gmail.com"
                className="mt-5 block text-2xl font-semibold transition-colors hover:text-indigo-300 md:text-3xl"
              >
                siavash.mehrpouya@gmail.com
              </a>

              <div className="mt-5 flex items-center gap-2 text-zinc-400">
                <MapPin className="h-4 w-4" />
                Vancouver, Canada
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://www.linkedin.com/in/siavash-mehrpouya"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-all hover:border-white/30 hover:bg-white/10"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-white text-[10px] font-bold text-zinc-950">
                  in
                </span>

                LinkedIn

                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="mailto:siavash.mehrpouya@gmail.com"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-zinc-900 transition-all hover:-translate-y-0.5 hover:bg-zinc-100"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function BriefcaseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5 text-indigo-600"
    >
      <rect
        x="3"
        y="7"
        width="18"
        height="13"
        rx="2"
      />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M3 12h18" />
      <path d="M10 12v2h4v-2" />
    </svg>
  );
}

function CreativeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      className="h-5 w-5 text-violet-600"
    >
      <path d="M12 3v18" />
      <path d="M3 12h18" />
      <circle cx="12" cy="12" r="8" />
      <path d="M8.5 8.5l7 7" />
      <path d="M15.5 8.5l-7 7" />
    </svg>
  );
}
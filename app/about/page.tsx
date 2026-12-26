
import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { Plane, Guitar, Theater, Mountain } from "lucide-react";

const interests = [
  {
    title: "Aviation",
    icon: Plane,
    description:
      "As a licensed private pilot (PPL), I enjoy flying light and ultralight aircraft.",
  },
  {
    title: "Music",
    icon: Guitar,
    description:
      "I've been playing guitar and singing from an early age. I enjoy songwriting and independent music production, both as a solo artist and as part of a musical duo with my wife, who is also a professional singer.",
  },
  {
    title: "Performing Arts",
    icon: Theater,
    description:
      "I occasionally take to the stage for live music and musical theatre, including performing as Captain von Trapp in The Sound of Music.",
  },
  {
    title: "Wilderness Exploration",
    icon: Mountain,
    description:
      "I enjoy exploring remote wilderness areas far from established roads and campsites. For me, much of the enjoyment comes from the challenge of reaching these places and overcoming obstacles along the way.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-zinc-50 text-zinc-900 pt-24">
        <About />

        {/* Personal Interests */}
        <section
          id="personal-interests"
          className="border-t border-zinc-200 bg-zinc-50 px-6 py-24"
        >
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-indigo-600">
                Personal Interests
              </p>

              <h2 className="mt-6 text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl">
                Beyond the professional world.
              </h2>

              <p className="mt-6 text-lg leading-8 text-zinc-600">
                Outside of work, I enjoy activities that bring together
                creativity, exploration, curiosity, and personal challenges.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {interests.map((interest) => {
                const Icon = interest.icon;

                return (
                  <div
                    key={interest.title}
                    className="group rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white">
                      <Icon className="h-7 w-7" />
                    </div>

                    <h3 className="mt-6 text-xl font-bold text-zinc-900">
                      {interest.title}
                    </h3>

                    <p className="mt-4 leading-7 text-zinc-600">
                      {interest.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

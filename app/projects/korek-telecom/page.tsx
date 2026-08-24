import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function KorekTelecomPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-zinc-50 px-6 pb-24 pt-32 text-zinc-900">
        <div className="mx-auto flex min-h-[60vh] max-w-4xl items-center justify-center">
          <div className="text-center">
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-600">
              Korek Telecom
            </span>

            <h1 className="mt-5 text-5xl font-bold tracking-tight md:text-6xl">
              Case Study
            </h1>

            <p className="mt-6 text-2xl font-medium text-zinc-500">
              Under Construction
            </p>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-500">
              Selected telecommunications and technology project
              experience will be presented here soon.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
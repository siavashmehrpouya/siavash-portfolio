"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/music", label: "Music" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    onScroll();

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4">
      <motion.nav
        animate={{
          maxWidth: scrolled ? "78rem" : "80rem",
          y: scrolled ? -2 : 0,
        }}
        transition={{
          duration: 0.25,
          ease: "easeOut",
        }}
        className={`mx-auto rounded-2xl border backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? "border-zinc-200/80 bg-white/75 shadow-lg shadow-black/5"
            : "border-transparent bg-white/60"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-5 sm:px-6">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-zinc-900 transition-opacity hover:opacity-80"
          >
            Siavash Mehrpouya
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => {
              const active =
                pathname === link.href ||
                (link.href === "/projects" &&
                  pathname.startsWith("/projects/"));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors duration-200 ${
                    active
                      ? "text-zinc-900"
                      : "text-zinc-500 hover:text-zinc-900"
                  }`}
                >
                  {link.label}

                  {active && (
                    <motion.span
                      layoutId="navbar-indicator"
                      className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-zinc-900"
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <a
            href="/resume.pdf"
            download
            className="hidden rounded-full border border-zinc-300 bg-zinc-900 px-5 py-2 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-black hover:shadow-md md:inline-flex"
          >
            Resume
          </a>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-900 transition-all hover:border-zinc-300 hover:bg-zinc-50 md:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{
                opacity: 0,
                height: 0,
              }}
              animate={{
                opacity: 1,
                height: "auto",
              }}
              exit={{
                opacity: 0,
                height: 0,
              }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
              className="overflow-hidden md:hidden"
            >
              <div className="border-t border-zinc-200/80 px-5 pb-5 pt-3 sm:px-6">
                <div className="flex flex-col">
                  {links.map((link, index) => {
                    const active =
                      pathname === link.href ||
                      (link.href === "/projects" &&
                        pathname.startsWith("/projects/"));

                    return (
                      <motion.div
                        key={link.href}
                        initial={{
                          opacity: 0,
                          x: -10,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          delay: index * 0.04,
                          duration: 0.2,
                        }}
                      >
                        <Link
                          href={link.href}
                          className={`flex items-center justify-between border-b border-zinc-100 py-4 text-base font-medium transition-colors ${
                            active
                              ? "text-zinc-900"
                              : "text-zinc-500 hover:text-zinc-900"
                          }`}
                        >
                          <span>{link.label}</span>

                          {active && (
                            <span className="h-2 w-2 rounded-full bg-indigo-500" />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}

                  <a
                    href="/resume.pdf"
                    download
                    className="mt-5 inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-black"
                  >
                    Download Resume
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
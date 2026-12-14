"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "@/content/site";
import { ease } from "@/lib/motion";
import { GlassSurface } from "@/components/reactbits/GlassSurface";
import { ShinyText } from "@/components/reactbits/ShinyText";

const navLinks = [
  { href: "/", label: "HOME" },
  { href: "/work", label: "WORK" },
  { href: "/info", label: "INFO" },
];

export function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMenuOpen(false);
  }, [pathname]);

  const isExpanded = scrolled || isHovered;

  const activeLink =
    navLinks.find((link) =>
      link.href === "/" ? pathname === "/" : pathname.startsWith(link.href)
    ) || navLinks[0];

  return (
    <>
      <header
        style={{ zIndex: 1000 }}
        className={`fixed top-0 left-0 right-0 transition-all duration-300 pointer-events-auto ${
          scrolled
            ? "bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "bg-transparent"
        }`}
      >
        <nav
          className="w-full px-4 md:px-6 py-3 md:py-3.5"
          aria-label="Navigasi Utama"
        >
          {/* Desktop Layout: logo left, React Bits frosted expandable menu centre, year + CV inline right */}
          <div className="hidden md:grid grid-cols-3 items-center w-full">
            <Link
              href="/"
              className="pointer-events-auto justify-self-start py-1 group flex items-center gap-2"
              aria-label="Adit — Beranda"
            >
              <span className="font-display text-lg md:text-xl tracking-[0.04em] text-(--foreground) group-hover:text-[#c7a974] transition-colors">
                ADIT
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#c7a974] opacity-75 group-hover:scale-125 transition-transform" />
            </Link>

            {/* Expandable Menu: Compact single pill at top, expands smoothly on scroll/hover */}
            <div
              className="justify-self-center pointer-events-auto"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <AnimatePresence mode="wait" initial={false}>
                {!isExpanded ? (
                  <motion.button
                    key="compact"
                    type="button"
                    onClick={() => setIsHovered((v) => !v)}
                    className="cursor-pointer"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                    aria-label="Buka menu navigasi"
                  >
                    <GlassSurface className="flex items-center gap-2 px-3.5 py-1.5 hover:border-[#c7a974]/40">
                      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-[#c7a974]" />
                      <span className="text-metadata text-(--foreground) font-medium tracking-[0.2em]">
                        {activeLink.label}
                      </span>
                      <span className="text-[9px] text-(--muted) opacity-70">▾</span>
                    </GlassSurface>
                  </motion.button>
                ) : (
                  <motion.div
                    key="expanded"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18, ease: ease.expo }}
                  >
                    <ul className="flex flex-col gap-1 py-0.5 bg-transparent">
                      {navLinks.map((link) => {
                        const isActive =
                          link.href === "/"
                            ? pathname === "/"
                            : pathname.startsWith(link.href);
                        return (
                          <li key={link.href} className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className={`w-1.5 h-1.5 rounded-full bg-[#c7a974] transition-opacity ${
                                isActive ? "opacity-100" : "opacity-0"
                              }`}
                            />
                            <Link
                              href={link.href}
                              aria-current={isActive ? "page" : undefined}
                              className={`text-metadata tracking-[0.2em] transition-colors hover:text-(--foreground) py-0.5 ${
                                isActive ? "text-(--foreground) font-medium" : "text-(--muted)"
                              }`}
                            >
                              {link.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right: [2026] and CV on the same line (setara) */}
            <div className="flex items-center gap-3.5 justify-self-end py-1">
              <ShinyText
                tone="gold"
                speed={5}
                className="text-metadata tracking-[0.15em]"
                text={`[${siteConfig.year}]`}
              />
              <span className="text-white/20 text-xs" aria-hidden="true">·</span>
              <a
                href="/CVAdit.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-metadata pointer-events-auto text-(--muted-light) hover:text-[#c7a974] transition-colors link-underline tracking-[0.15em]"
                aria-label="Lihat CV Fransisco Aditya Widiyanto"
              >
                CV ↗
              </a>
            </div>
          </div>

          {/* Mobile Flex Layout */}
          <div className="flex md:hidden items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 leading-none"
              aria-label="Adit — Beranda"
            >
              <span className="font-display text-base tracking-[0.06em] text-(--foreground)">
                ADIT
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#c7a974]" />
            </Link>

            <button
              className="text-metadata text-(--foreground) border border-white/15 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full hover:border-[#c7a974]/60 transition-colors cursor-pointer"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            >
              {menuOpen ? "TUTUP ✕" : `${activeLink.label} ▾`}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            style={{ zIndex: 999 }}
            className="fixed inset-0 bg-[#0a0a0a]/95 backdrop-blur-2xl flex flex-col justify-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0, 1] }}
          >
            <nav className="container-editorial" aria-label="Navigasi Mobile">
              <ul className="flex flex-col gap-2">
                {navLinks.map((link, i) => {
                  const isActive =
                    link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: i * 0.06,
                        duration: 0.3,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                    >
                      <Link
                        href={link.href}
                        className={`text-display-lg font-display flex items-baseline justify-between py-4 border-b border-white/10 transition-colors ${
                          isActive
                            ? "text-[#c7a974]"
                            : "text-(--foreground) hover:text-[#c7a974]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="text-metadata text-(--muted)">0{i + 1}</span>
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-10 flex flex-wrap gap-4 items-center">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-metadata text-(--muted) hover:text-(--foreground) transition-colors"
                >
                  EMAIL
                </a>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-metadata text-(--muted) hover:text-(--foreground) transition-colors"
                >
                  GITHUB
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-metadata text-(--muted) hover:text-(--foreground) transition-colors"
                >
                  LINKEDIN
                </a>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-metadata text-(--muted) hover:text-(--foreground) transition-colors"
                >
                  INSTAGRAM
                </a>
                <a
                  href={siteConfig.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-metadata text-(--muted) hover:text-(--foreground) transition-colors"
                >
                  TIKTOK
                </a>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="/CVAdit.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-metadata text-(--foreground) border border-white/20 px-4 py-2 rounded-full"
                >
                  LIHAT CV ↗
                </a>
                <a
                  href="/api/download-cv"
                  className="text-metadata text-[#0a0a0a] bg-[#c7a974] px-4 py-2 rounded-full font-medium"
                >
                  UNDUH CV ↓
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

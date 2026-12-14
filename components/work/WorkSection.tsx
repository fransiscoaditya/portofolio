"use client";

import { useState, useRef, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "motion/react";
import {
  projects,
  type Project,
  type ProjectType,
  type ProjectVideo,
} from "@/content/projects";
import { javanese } from "@/content/javanese";
import { SectionLabel } from "@/components/motion/SectionLabel";
import { ease } from "@/lib/motion";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { TiltedCard } from "@/components/reactbits/TiltedCard";
import { GlareHover } from "@/components/reactbits/GlareHover";
import { CountUp } from "@/components/reactbits/CountUp";
import { DecryptedText } from "@/components/reactbits/DecryptedText";
import { StarBorder } from "@/components/reactbits/StarBorder";
import { GlassSurface } from "@/components/reactbits/GlassSurface";

type FilterType = "ALL" | ProjectType;
type ViewMode = "showcase" | "index";

const FILTERS: { key: FilterType; label: string }[] = [
  { key: "ALL", label: "ALL" },
  { key: "WEB", label: "WEB" },
  { key: "MOBILE", label: "MOBILE" },
  { key: "SYSTEM", label: "SYSTEM" },
  { key: "GAME", label: "GAME" },
];

export function WorkSection({ showHeader = true }: { showHeader?: boolean }) {
  const [activeFilter, setActiveFilter] = useState<FilterType>("ALL");
  const [viewMode, setViewMode] = useState<ViewMode>("showcase");
  const [videoModal, setVideoModal] = useState<{
    project: Project;
    activeIndex: number;
  } | null>(null);

  const filtered =
    activeFilter === "ALL"
      ? projects.filter((p) => p.featured)
      : projects.filter((p) => p.type === activeFilter && p.featured);

  return (
    <section
      id="work"
      className="section-y relative"
      aria-labelledby="work-heading"
    >
      <div className="container-editorial">
        {showHeader && (
          <div className="flex items-end justify-between mb-8 md:mb-12 pb-4 border-b border-white/[0.08]">
            <div>
              <SectionLabel
                latin="SELECTED WORK"
                javanese={javanese.work}
                className="mb-2 h-5"
              />
              <h2
                id="work-heading"
                className="text-display-lg font-display font-light"
              >
                Work
              </h2>
            </div>
            <Link
              href="/work"
              className="text-metadata text-(--muted) hover:text-[#c7a974] transition-colors hidden md:block"
            >
              ALL PROJECTS →
            </Link>
          </div>
        )}

        {/* Filter & View Switcher Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12 md:mb-16">
          <GlassSurface
            className="inline-flex flex-wrap items-center gap-1 p-1.5"
            borderRadius="9999px"
          >
            <div
              className="flex flex-wrap items-center gap-1"
              role="tablist"
              aria-label="Filter project"
            >
              {FILTERS.map((f) => {
                const isActive = activeFilter === f.key;
                return (
                  <button
                    key={f.key}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(f.key)}
                    className={`relative px-4 py-1.5 rounded-full text-metadata tracking-[0.18em] transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#0a0a0a] font-bold"
                        : "text-(--muted) hover:text-(--foreground)"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="work-filter-pill"
                        className="absolute inset-0 rounded-full bg-[#f5f4f0] -z-10"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </GlassSurface>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-metadata text-(--muted-light) flex items-center gap-1.5">
              <CountUp
                key={filtered.length}
                to={filtered.length}
                padZero={2}
                duration={0.7}
                className="text-[#c7a974] font-bold"
              />
              <span>SISTEM</span>
            </span>

            <div className="inline-flex rounded-full border border-white/10 bg-[#101012] p-1">
              <button
                type="button"
                onClick={() => setViewMode("showcase")}
                className={`px-3 py-1 rounded-full font-mono text-[10px] tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                  viewMode === "showcase"
                    ? "bg-[#c7a974] text-[#0a0a0a] font-bold"
                    : "text-(--muted) hover:text-(--foreground)"
                }`}
              >
                SHOWCASE
              </button>
              <button
                type="button"
                onClick={() => setViewMode("index")}
                className={`px-3 py-1 rounded-full font-mono text-[10px] tracking-[0.15em] uppercase transition-colors cursor-pointer ${
                  viewMode === "index"
                    ? "bg-[#c7a974] text-[#0a0a0a] font-bold"
                    : "text-(--muted) hover:text-(--foreground)"
                }`}
              >
                INDEX
              </button>
            </div>
          </div>
        </div>

        {/* Project Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeFilter}-${viewMode}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: ease.expo }}
          >
            {viewMode === "showcase" ? (
              <ProjectShowcaseGrid
                projects={filtered}
                onOpenVideo={(project, activeIndex = 0) =>
                  setVideoModal({ project, activeIndex })
                }
              />
            ) : (
              <ProjectIndexList projects={filtered} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Mobile: see all */}
        {showHeader && (
          <div className="mt-12 md:hidden">
            <Link
              href="/work"
              className="text-metadata text-(--muted) hover:text-(--foreground) transition-colors"
            >
              ALL PROJECTS →
            </Link>
          </div>
        )}
      </div>

      {/* Interactive System Video Demo Modal */}
      <AnimatePresence>
        {videoModal && videoModal.project.videos && (
          <VideoDemoModal
            project={videoModal.project}
            videos={videoModal.project.videos}
            activeIndex={videoModal.activeIndex}
            onSelectVideo={(idx) =>
              setVideoModal((prev) => (prev ? { ...prev, activeIndex: idx } : null))
            }
            onClose={() => setVideoModal(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ─── Showcase Grid View (React Bits SpotlightCard + TiltedCard + Video) ─── */
function ProjectShowcaseGrid({
  projects,
  onOpenVideo,
}: {
  projects: Project[];
  onOpenVideo: (project: Project, index?: number) => void;
}) {
  return (
    <div className="flex flex-col gap-10 md:gap-14">
      {projects.map((project, i) => {
        const indexStr = String(i + 1).padStart(2, "0");
        const isEven = i % 2 === 1;
        const hasVideos = Boolean(project.videos && project.videos.length > 0);
        const primaryVideo = hasVideos ? project.videos![0] : null;

        return (
          <SpotlightCard
            key={project.slug}
            className="p-5 sm:p-7 md:p-9 lg:p-10 transition-transform duration-500"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Visual / Video Stage */}
              <div
                className={`lg:col-span-6 ${
                  isEven ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <TiltedCard
                  rotateAmplitude={6}
                  scaleOnHover={1.015}
                  showTooltip
                  captionText={hasVideos ? "PLAY SYSTEM DEMO ▶" : "EXPLORE SYSTEM →"}
                  className="rounded-xl"
                >
                  <GlareHover
                    borderRadius="12px"
                    glareOpacity={0.2}
                    className="border border-white/10 bg-[#070709]"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden group">
                      {primaryVideo ? (
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          poster={project.thumbnail}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        >
                          <source src={primaryVideo.src} type="video/mp4" />
                        </video>
                      ) : project.thumbnail ? (
                        <Image
                          src={project.thumbnail}
                          alt={`Tampilan ${project.title}`}
                          fill
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#121215]">
                          <span className="font-display text-2xl text-(--muted)">
                            {project.title}
                          </span>
                        </div>
                      )}

                      {/* Top corner badges over visual */}
                      <div className="pointer-events-none absolute top-3 inset-x-3 flex items-center justify-between gap-2 z-20">
                        <span className="px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/10 font-mono text-[10px] tracking-[0.16em] text-[#f5f4f0] uppercase">
                          {project.projectContext}
                        </span>
                        <span
                          className={`px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border font-mono text-[10px] tracking-[0.16em] uppercase flex items-center gap-1.5 ${
                            project.status === "LIVE"
                              ? "border-[#c7a974]/40 text-[#c7a974]"
                              : "border-white/15 text-[#d4d4d8]"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              project.status === "LIVE"
                                ? "bg-[#c7a974] animate-pulse"
                                : "bg-zinc-400"
                            }`}
                          />
                          {project.status}
                        </span>
                      </div>

                      {/* Overlay link / video launcher */}
                      {hasVideos ? (
                        <button
                          type="button"
                          onClick={() => onOpenVideo(project, 0)}
                          data-cursor="play"
                          aria-label={`Putar video demo ${project.title}`}
                          className="absolute inset-0 z-10 flex items-end justify-end p-4 bg-gradient-to-t from-black/70 via-transparent to-transparent cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-2 rounded-full bg-[#c7a974] text-[#0a0a0a] px-3.5 py-1.5 font-mono text-[10px] font-bold tracking-[0.15em] uppercase shadow-lg">
                            <span>▶</span>
                            <span>{project.videos!.length} VIDEO DEMO</span>
                          </span>
                        </button>
                      ) : (
                        <Link
                          href={`/work/${project.slug}`}
                          data-cursor="view"
                          aria-label={`Buka studi kasus ${project.title}`}
                          className="absolute inset-0 z-10"
                        />
                      )}
                    </div>
                  </GlareHover>
                </TiltedCard>
              </div>

              {/* System Explanation & Technical Architecture Column */}
              <div
                className={`lg:col-span-6 flex flex-col justify-between gap-6 ${
                  isEven ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div>
                  {/* Index + Category + Year */}
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <DecryptedText
                      text={indexStr}
                      className="font-mono text-xs tracking-[0.2em] text-[#c7a974] font-bold"
                    />
                    <span className="text-white/20">/</span>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-(--muted) uppercase">
                      {project.category}
                    </span>
                    <span className="ml-auto font-mono text-[11px] tracking-[0.15em] text-(--muted)">
                      [{project.year}]
                    </span>
                  </div>

                  {/* Monumental Title */}
                  <Link
                    href={`/work/${project.slug}`}
                    className="group inline-block"
                  >
                    <h3 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#f5f4f0] group-hover:text-[#c7a974] transition-colors leading-[1.05] tracking-[0.02em] mb-4">
                      {project.title}
                    </h3>
                  </Link>

                  {/* Full System Explanation */}
                  <p className="text-body-sm md:text-body-md text-(--muted-light) leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Impact / Challenge callout */}
                  {project.impact && (
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5 mb-5">
                      <span className="font-mono text-[9px] tracking-[0.22em] text-[#c7a974] uppercase block mb-1">
                        DAMPAK &amp; SOLUSI SISTEM
                      </span>
                      <p className="text-xs md:text-sm text-(--muted) leading-relaxed">
                        {project.impact}
                      </p>
                    </div>
                  )}

                  {/* Role & Stack */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <span className="font-mono text-[9px] tracking-[0.22em] text-(--muted) uppercase block mb-1.5">
                        PERAN
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.role.map((r) => (
                          <span
                            key={r}
                            className="font-mono text-[10px] tracking-[0.1em] text-[#f5f4f0]/90 bg-white/[0.04] border border-white/[0.08] px-2.5 py-0.5 rounded-full"
                          >
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="font-mono text-[9px] tracking-[0.22em] text-(--muted) uppercase block mb-1.5">
                        TECH STACK
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[10px] tracking-[0.08em] text-[#c7a974] bg-[#c7a974]/[0.08] border border-[#c7a974]/25 px-2.5 py-0.5 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Row */}
                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.08]">
                  <StarBorder
                    as={Link}
                    href={`/work/${project.slug}`}
                    color="#c7a974"
                    speed="5s"
                    innerClassName="px-5 py-2.5 text-metadata text-[#f5f4f0] hover:text-[#c7a974] tracking-[0.16em]"
                  >
                    STUDI KASUS SISTEM →
                  </StarBorder>

                  {hasVideos && (
                    <button
                      type="button"
                      onClick={() => onOpenVideo(project, 0)}
                      className="rounded-full border border-[#c7a974]/40 bg-[#c7a974]/10 hover:bg-[#c7a974] hover:text-[#0a0a0a] text-[#c7a974] px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer"
                    >
                      TONTON DEMO VIDEO ▶
                    </button>
                  )}

                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/15 hover:border-white/40 px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] text-(--muted-light) hover:text-(--foreground) uppercase transition-colors"
                    >
                      LIVE DEMO ↗
                    </a>
                  )}

                  {project.isPrivate && (
                    <span className="font-mono text-[10px] tracking-[0.15em] text-(--muted) border border-white/10 rounded-full px-3.5 py-2 uppercase">
                      🔒 INTERNAL CLIENT SYSTEM
                    </span>
                  )}
                </div>
              </div>
            </div>
          </SpotlightCard>
        );
      })}
    </div>
  );
}

/* ─── Classic Editorial Index List View (Cursor-Follow Hover Preview) ──────── */
function ProjectIndexList({ projects }: { projects: Project[] }) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 200, damping: 25 });
  const springY = useSpring(cursorY, { stiffness: 200, damping: 25 });
  const containerRef = useRef<HTMLDivElement>(null);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      cursorX.set(e.clientX - rect.left);
      cursorY.set(e.clientY - rect.top);
    },
    [cursorX, cursorY]
  );

  const hoveredProject = projects.find((p) => p.slug === hoveredSlug);

  return (
    <div
      ref={containerRef}
      className="relative border-t border-white/[0.08]"
      onMouseMove={onMouseMove}
      onMouseLeave={() => setHoveredSlug(null)}
    >
      <AnimatePresence>
        {hoveredProject && (
          <motion.div
            className="pointer-events-none absolute z-(--z-above) hidden md:block"
            style={{ x: springX, y: springY }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.2, ease: ease.out }}
          >
            <div
              className="relative overflow-hidden rounded-xl border border-[#c7a974]/40 shadow-2xl"
              style={{ width: 340, height: 210, transform: "translate(-50%, -125%)" }}
            >
              {hoveredProject.videos?.[0] ? (
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={hoveredProject.videos[0].src} type="video/mp4" />
                </video>
              ) : hoveredProject.thumbnail ? (
                <Image
                  src={hoveredProject.thumbnail}
                  alt={hoveredProject.title}
                  fill
                  className="object-cover object-top"
                  sizes="340px"
                />
              ) : null}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {projects.map((project, i) => {
        const indexStr = String(i + 1).padStart(2, "0");
        const isHovered = hoveredSlug === project.slug;
        const statusColor =
          project.status === "LIVE" ? "text-[#c7a974]" : "text-(--muted)";

        return (
          <Link
            key={project.slug}
            href={`/work/${project.slug}`}
            data-cursor="view"
            onMouseEnter={() => setHoveredSlug(project.slug)}
            className="group block border-b border-white/[0.08] py-8 md:py-11 transition-colors hover:bg-white/[0.02] px-2 sm:px-4"
            aria-label={`${project.title} — ${project.category} — ${project.year}`}
          >
            <div className="flex items-baseline gap-4 md:gap-8 mb-3">
              <span className="text-metadata text-[#c7a974] shrink-0 w-7">
                {indexStr}
              </span>
              <h3
                className={`text-display-lg font-display font-light leading-none flex-1 transition-transform duration-300 ${
                  isHovered ? "translate-x-3 text-[#f5f4f0]" : "text-[#f5f4f0]/90"
                }`}
              >
                {project.title}
              </h3>
              <span className="text-metadata text-(--muted) shrink-0 hidden md:block">
                [{project.year}]
              </span>
            </div>

            {project.shortDescription && (
              <div className="pl-11 md:pl-15 mb-4">
                <p className="text-body-sm text-(--muted) max-w-2xl">
                  {project.shortDescription}
                </p>
              </div>
            )}

            <div className="pl-11 md:pl-15 flex flex-wrap items-center justify-between gap-4">
              <span className="text-metadata text-(--foreground) opacity-70">
                {project.category} · {project.technologies.slice(0, 4).join(" · ")}
              </span>
              <span className={`text-[10px] font-mono tracking-[0.2em] ${statusColor}`}>
                ● {project.status} — VIEW →
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}

/* ─── Interactive Video Demo Cinema Modal ────────────────────────────────── */
function VideoDemoModal({
  project,
  videos,
  activeIndex,
  onSelectVideo,
  onClose,
}: {
  project: Project;
  videos: ProjectVideo[];
  activeIndex: number;
  onSelectVideo: (idx: number) => void;
  onClose: () => void;
}) {
  const current = videos[activeIndex] ?? videos[0];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{ zIndex: 2000 }}
      className="fixed inset-0 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Demo video ${project.title}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.25, ease: ease.expo }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl rounded-2xl border border-[#c7a974]/30 bg-[#0d0d10] overflow-hidden shadow-2xl"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#c7a974] uppercase block">
              SYSTEM DEMO PLAYER · {project.title}
            </span>
            <h4 className="font-display text-xl text-[#f5f4f0] mt-0.5">
              {current.title}
            </h4>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-(--muted-light) hover:text-(--foreground) hover:border-[#c7a974] transition-colors cursor-pointer"
          >
            TUTUP ✕
          </button>
        </div>

        <div className="relative aspect-video w-full bg-black">
          <video
            key={current.src}
            src={current.src}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-contain"
          />
        </div>

        <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
          <p className="text-xs sm:text-sm text-(--muted-light) max-w-xl">
            {current.subtitle}
          </p>

          {videos.length > 1 && (
            <div className="flex flex-wrap gap-2 shrink-0">
              {videos.map((v, idx) => (
                <button
                  key={v.src}
                  type="button"
                  onClick={() => onSelectVideo(idx)}
                  className={`px-3 py-1.5 rounded-full font-mono text-[10px] tracking-[0.14em] uppercase transition-colors cursor-pointer ${
                    idx === activeIndex
                      ? "bg-[#c7a974] text-[#0a0a0a] font-bold"
                      : "border border-white/15 text-(--muted-light) hover:border-[#c7a974]/60"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")} · {v.title}
                </button>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

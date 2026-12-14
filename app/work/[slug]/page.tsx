import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectBySlug, getAdjacentProjects, projects } from "@/content/projects";
import { Footer } from "@/components/footer/Footer";
import { Aurora } from "@/components/reactbits/Aurora";
import { BlurText } from "@/components/reactbits/BlurText";
import { DecryptedText } from "@/components/reactbits/DecryptedText";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { StarBorder } from "@/components/reactbits/StarBorder";
import { ShinyText } from "@/components/reactbits/ShinyText";
import {
  ProjectMediaHero,
  ProjectVideosAndGallery,
} from "@/components/work/ProjectMediaStage";

interface Params {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <>
      <article className="relative pt-28 md:pt-32 overflow-hidden bg-[#0a0a0a]">
        {/* Atmospheric Aurora glow behind case study header */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] opacity-55">
          <Aurora speed={0.4} blend={0.5} />
        </div>

        <div className="relative z-10">
          {/* Top breadcrumb */}
          <div className="container-editorial mb-6 flex items-center justify-between">
            <Link
              href="/work"
              className="text-metadata text-(--muted) hover:text-[#c7a974] transition-colors inline-flex items-center gap-2"
            >
              <span>← KEMBALI KE WORK</span>
            </Link>
            <span className="px-3 py-1 rounded-full border border-[#c7a974]/30 bg-[#c7a974]/10 font-mono text-[10px] tracking-[0.18em] text-[#c7a974] uppercase">
              {project.projectContext} · {project.status}
            </span>
          </div>

          {/* Interactive Video/Image TiltedCard Hero Stage */}
          <ProjectMediaHero project={project} />

          {/* Project Header + Spec Telemetry */}
          <div className="container-editorial py-12 md:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              <div className="lg:col-span-8">
                <DecryptedText
                  text={`${project.category} · ${project.type}`}
                  className="text-metadata text-[#c7a974] mb-3 tracking-[0.22em]"
                />
                <h1 className="text-display-xl font-display font-light leading-[0.98] tracking-[0.015em] text-[#f5f4f0] mt-2 mb-6">
                  <BlurText
                    text={project.title}
                    animateBy="words"
                    delay={60}
                  />
                </h1>
                {project.shortDescription && (
                  <p className="text-body-lg text-(--muted-light) max-w-2xl leading-relaxed">
                    {project.shortDescription}
                  </p>
                )}

                {/* Ringkasan Sistem */}
                <div className="mt-10 pt-8 border-t border-white/[0.08]">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-[#c7a974] uppercase block mb-3">
                    00 · PENJELASAN SISTEM
                  </span>
                  <p className="text-body-lg text-(--muted-light) leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Dampak Sistem */}
                {project.impact && (
                  <SpotlightCard className="mt-8 p-6 border-[#c7a974]/25">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-[#c7a974] uppercase block mb-2">
                      DAMPAK &amp; NILAI IMPLEMENTASI
                    </span>
                    <p className="text-body-md md:text-body-lg text-[#f5f4f0] leading-relaxed">
                      {project.impact}
                    </p>
                  </SpotlightCard>
                )}
              </div>

              {/* Metadata Sidebar inside React Bits SpotlightCard */}
              <div className="lg:col-span-4">
                <SpotlightCard className="p-6 md:p-7">
                  <span className="font-mono text-[10px] tracking-[0.22em] text-[#c7a974] uppercase block mb-5 pb-3 border-b border-white/[0.08]">
                    SPESIFIKASI PROYEK
                  </span>

                  <div className="flex flex-col gap-5">
                    <div>
                      <span className="text-metadata text-(--muted) block mb-1">TAHUN RILIS</span>
                      <span className="text-body-md text-[#f5f4f0] font-medium">
                        {project.year}
                      </span>
                    </div>

                    <div>
                      <span className="text-metadata text-(--muted) block mb-1.5">PERAN</span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.role.map((r) => (
                          <span
                            key={r}
                            className="font-mono text-[10px] tracking-[0.12em] bg-white/[0.04] border border-white/10 rounded-full px-3 py-1 text-[#f5f4f0]"
                          >
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-metadata text-(--muted) block mb-1.5">ARSITEKTUR &amp; TECH</span>
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((t) => (
                          <span
                            key={t}
                            className="font-mono text-[10px] tracking-[0.1em] bg-[#c7a974]/10 border border-[#c7a974]/30 rounded-full px-3 py-1 text-[#c7a974]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-col gap-3 pt-4 border-t border-white/[0.08]">
                      {project.href && (
                        <StarBorder
                          as="a"
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          color="#c7a974"
                          speed="4.5s"
                          className="w-full"
                          innerClassName="w-full py-3 text-metadata text-[#f5f4f0] hover:text-[#c7a974] tracking-[0.18em]"
                        >
                          LIVE DEMO ↗
                        </StarBorder>
                      )}

                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rounded-full text-metadata border border-white/15 py-3 hover:border-[#c7a974] transition-colors inline-block text-center text-(--muted-light) hover:text-[#f5f4f0]"
                        >
                          REPOSITORI GITHUB ↗
                        </a>
                      ) : project.isPrivate ? (
                        <div className="rounded-full text-metadata border border-white/10 bg-white/[0.02] py-3 text-center">
                          <ShinyText tone="silver" text="🔒 SOURCE CODE KONFIDENSIAL" />
                        </div>
                      ) : null}
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            </div>

            {/* Challenge / Approach / Result — 3 Architectural Cards */}
            {(project.challenge || project.approach || project.result) && (
              <div className="mt-16 md:mt-20 border-t border-white/[0.08] pt-14">
                <div className="mb-10">
                  <span className="font-mono text-[10px] tracking-[0.24em] text-[#c7a974] uppercase block mb-3">
                    ENGINEERING BREAKDOWN
                  </span>
                  <h2 className="text-display-md font-display text-[#f5f4f0] tracking-[0.02em] leading-[1.08]">
                    Tantangan, Pendekatan &amp; Hasil
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7">
                  {project.challenge && (
                    <SpotlightCard className="p-7 md:p-8">
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#c7a974] block mb-4">
                        01 · TANTANGAN
                      </span>
                      <p className="text-body-md text-(--muted-light) leading-relaxed">
                        {project.challenge}
                      </p>
                    </SpotlightCard>
                  )}
                  {project.approach && (
                    <SpotlightCard className="p-7 md:p-8">
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#c7a974] block mb-4">
                        02 · PENDEKATAN
                      </span>
                      <p className="text-body-md text-(--muted-light) leading-relaxed">
                        {project.approach}
                      </p>
                    </SpotlightCard>
                  )}
                  {project.result && (
                    <SpotlightCard className="p-7 md:p-8">
                      <span className="font-mono text-[10px] tracking-[0.22em] text-[#c7a974] block mb-4">
                        03 · HASIL NYATA
                      </span>
                      <p className="text-body-md text-(--muted-light) leading-relaxed">
                        {project.result}
                      </p>
                    </SpotlightCard>
                  )}
                </div>
              </div>
            )}

            {/* Video Demos & Interactive Gallery Lightbox */}
            <ProjectVideosAndGallery project={project} />
          </div>
        </div>

        {/* Next / Prev Case Study Navigator */}
        <div className="border-t border-white/[0.08] bg-[#0c0c0e]">
          <div className="container-editorial grid grid-cols-1 sm:grid-cols-2">
            {prev ? (
              <Link
                href={`/work/${prev.slug}`}
                className="group py-8 sm:py-10 sm:pr-8 border-b sm:border-b-0 sm:border-r border-white/[0.08] flex flex-col gap-2"
                aria-label={`Proyek sebelumnya: ${prev.title}`}
              >
                <span className="text-metadata text-(--muted) group-hover:text-[#c7a974] transition-colors">
                  ← PROYEK SEBELUMNYA
                </span>
                <span className="text-display-md font-display font-light text-[#f5f4f0] group-hover:translate-x-2 transition-transform">
                  {prev.shortTitle ?? prev.title}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block border-r border-white/[0.08]" />
            )}
            {next ? (
              <Link
                href={`/work/${next.slug}`}
                className="group py-8 sm:py-10 sm:pl-8 text-left sm:text-right flex flex-col sm:items-end gap-2"
                aria-label={`Proyek selanjutnya: ${next.title}`}
              >
                <span className="text-metadata text-(--muted) group-hover:text-[#c7a974] transition-colors">
                  PROYEK SELANJUTNYA →
                </span>
                <span className="text-display-md font-display font-light text-[#f5f4f0] group-hover:-translate-x-2 transition-transform">
                  {next.shortTitle ?? next.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}

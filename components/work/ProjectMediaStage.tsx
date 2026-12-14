"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { Project } from "@/content/projects";
import { TiltedCard } from "@/components/reactbits/TiltedCard";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { GlareHover } from "@/components/reactbits/GlareHover";
import { ease } from "@/lib/motion";

/**
 * Interactive Visual & Video Media Stage for /work/[slug].
 * Supports TiltedCard hero preview, playable system video demos, and clickable lightbox gallery.
 */
export function ProjectMediaHero({ project }: { project: Project }) {
  const hasVideos = Boolean(project.videos && project.videos.length > 0);
  const [showVideo, setShowVideo] = useState(hasVideos);

  return (
    <div className="container-editorial">
      <TiltedCard
        rotateAmplitude={4}
        scaleOnHover={1.01}
        className="rounded-2xl"
      >
        <div
          className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10] shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          style={{
            height: "clamp(300px, 52vw, 680px)",
            viewTransitionName: `project-image-${project.slug}`,
          } as React.CSSProperties}
        >
          {showVideo && hasVideos ? (
            <video
              src={project.videos![0].src}
              autoPlay
              muted
              loop
              controls
              playsInline
              poster={project.image}
              className="w-full h-full object-contain bg-black"
            />
          ) : project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              className="object-cover object-top"
              sizes="100vw"
            />
          ) : (
            <div className="w-full h-full bg-(--surface) flex items-center justify-center">
              <span className="text-display-md font-display font-light text-(--muted)">
                {project.shortTitle ?? project.title}
              </span>
            </div>
          )}

          {hasVideos && (
            <div className="absolute top-4 right-4 z-20 flex gap-2">
              <button
                type="button"
                onClick={() => setShowVideo(true)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                  showVideo
                    ? "bg-[#c7a974] text-[#0a0a0a] font-bold"
                    : "bg-black/75 backdrop-blur-md border border-white/20 text-white"
                }`}
              >
                ▶ VIDEO DEMO
              </button>
              <button
                type="button"
                onClick={() => setShowVideo(false)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[10px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                  !showVideo
                    ? "bg-[#c7a974] text-[#0a0a0a] font-bold"
                    : "bg-black/75 backdrop-blur-md border border-white/20 text-white"
                }`}
              >
                SCREENSHOT
              </button>
            </div>
          )}
        </div>
      </TiltedCard>
    </div>
  );
}

export function ProjectVideosAndGallery({ project }: { project: Project }) {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  return (
    <>
      {/* Dedicated System Video Showcase */}
      {project.videos && project.videos.length > 0 && (
        <div className="mt-16 md:mt-24 border-t border-white/[0.08] pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-8">
            <div>
              <span className="font-mono text-[10px] tracking-[0.24em] text-[#c7a974] uppercase block mb-2">
                LIVE SYSTEM DEMONSTRATION
              </span>
              <h2 className="text-display-md font-display text-[#f5f4f0]">
                Video Demo Aplikasi
              </h2>
            </div>
            <span className="text-metadata text-(--muted)">
              {project.videos.length} MODUL VIDEO SISTEM
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.videos.map((vid, idx) => (
              <SpotlightCard key={vid.src} className="p-4 sm:p-5">
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black mb-4">
                  <video
                    src={vid.src}
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#c7a974]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-xl text-[#f5f4f0]">
                    {vid.title}
                  </h3>
                </div>
                <p className="text-body-sm text-(--muted)">{vid.subtitle}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      )}

      {/* Gallery Showcase */}
      {project.gallery && project.gallery.length > 0 && (
        <div className="mt-16 md:mt-24 border-t border-white/[0.08] pt-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 mb-8">
            <div>
              <span className="font-mono text-[10px] tracking-[0.24em] text-[#c7a974] uppercase block mb-2">
                VISUAL INTERFACE
              </span>
              <h2 className="text-display-md font-display text-[#f5f4f0]">
                Galeri Sistem
              </h2>
            </div>
            <span className="text-metadata text-(--muted)">
              KLIK GAMBAR UNTUK MEMPERBESAR ↗
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.gallery.map((img, i) => (
              <TiltedCard
                key={i}
                rotateAmplitude={5}
                scaleOnHover={1.015}
                showTooltip
                captionText="ZOOM VIEW"
                className="rounded-xl"
              >
                <button
                  type="button"
                  onClick={() => setLightboxImg(img)}
                  data-cursor="open"
                  className="w-full text-left cursor-pointer"
                >
                  <GlareHover
                    borderRadius="12px"
                    className="border border-white/10 bg-[#0d0d10]"
                  >
                    <div className="relative overflow-hidden aspect-video bg-(--surface) flex items-center justify-center">
                      <Image
                        src={img}
                        alt={`${project.title} — image ${i + 1}`}
                        fill
                        loading="lazy"
                        className="object-cover object-top"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  </GlareHover>
                </button>
              </TiltedCard>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ zIndex: 2000 }}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 md:p-10"
            onClick={() => setLightboxImg(null)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25, ease: ease.expo }}
              className="relative w-full max-w-5xl aspect-video rounded-xl overflow-hidden border border-white/15 bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightboxImg}
                alt={project.title}
                fill
                className="object-contain"
                sizes="90vw"
              />
              <button
                type="button"
                onClick={() => setLightboxImg(null)}
                className="absolute top-4 right-4 rounded-full bg-black/80 border border-white/20 px-4 py-1.5 font-mono text-[10px] tracking-[0.16em] text-white hover:border-[#c7a974] cursor-pointer"
              >
                TUTUP ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

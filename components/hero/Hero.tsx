"use client";

import Link from "next/link";
import { siteConfig } from "@/content/site";
import { javanese } from "@/content/javanese";
import { projects } from "@/content/projects";
import { PageHero } from "@/components/hero/PageHero";
import { Aurora } from "@/components/reactbits/Aurora";
import { BlurText } from "@/components/reactbits/BlurText";
import { SplitText } from "@/components/reactbits/SplitText";
import { DecryptedText } from "@/components/reactbits/DecryptedText";
import { GradientText } from "@/components/reactbits/GradientText";
import { RotatingText } from "@/components/reactbits/RotatingText";
import { TrueFocus } from "@/components/reactbits/TrueFocus";
import { MagicBento, type MagicBentoItem } from "@/components/reactbits/MagicBento";
import { CountUp } from "@/components/reactbits/CountUp";
import { StarBorder } from "@/components/reactbits/StarBorder";
import { ShinyText } from "@/components/reactbits/ShinyText";

const credibilityBento: MagicBentoItem[] = [
  {
    id: "systems",
    label: "01 · PRODUCTION SYSTEMS",
    accent: "LIVE & CLIENT",
    metric: <CountUp to={projects.length} padZero={2} duration={1.4} />,
    title: "Real-World Software",
    description:
      "BI & SQL Dashboard Studio, sistem manajemen gudang enterprise (WMS), platform pembelajaran & kolaborasi, company profile, game web real-time, hingga aplikasi Android ML.",
    tags: ["Next.js", "Laravel", "Kotlin", "SQL"],
  },
  {
    id: "academic",
    label: "02 · AKADEMIK & ASISTENSI",
    accent: "UNIKA SOEGIJAPRANATA",
    metric: <CountUp to={3.82} decimals={2} duration={1.6} />,
    title: "IPK S1 Sistem Informasi",
    description:
      "Fokus pada Rekayasa Perangkat Lunak, Sistem Basis Data, dan Asisten Dosen mata kuliah Implementasi Basis Data serta Anggota SENAT 2 Periode.",
    tags: ["IPK 3.82", "SQL Architecture", "SENAT FIKOM"],
  },
  {
    id: "bangkit",
    label: "03 · NATIONAL COHORT",
    accent: "GOOGLE · GOTO · TRAVELOKA",
    metric: "2024",
    title: "Bangkit Academy Alumni",
    description:
      "Merancang aplikasi Android modern dengan TensorFlow Lite on-device untuk pemindaian kalori makanan serta aplikasi skrining medis terintegrasi API.",
    tags: ["Android Kotlin", "TensorFlow Lite", "REST API"],
  },
  {
    id: "publications",
    label: "04 · INTELEKTUAL & RISET",
    accent: "TERDAFTAR HAKI",
    metric: <CountUp to={4} padZero={2} duration={1.3} />,
    title: "Buku Ber-Hak Cipta",
    description:
      "Penulis 4 buku terdaftar HAKI di Google Books seputar integrasi ekosistem Metaverse, E-Marketplace, dan akselerasi pemrograman 8 bahasa dengan AI.",
    tags: ["4 Buku HAKI", "Google Books", "Riset Kedaireka"],
  },
];

export function Hero() {
  return (
    <div className="bg-[#0a0a0a]">
      {/* SECTION 1: Massive initials — shared opener with looping Tech.mp4 + React Bits LightRays & Particles */}
      <PageHero
        word="ADIT"
        accent={javanese.syllables.aditya}
        video="/images/Tech.mp4"
        meta="[SENANG BERTEMU DENGANMU]"
        metaRight="ꦱꦸꦒꦼꦁꦫꦮꦸꦃ"
      />

      {/* SECTION 2: Professional Positioning — React Bits Editorial Cinema Layer */}
      <section className="relative min-h-[82vh] flex flex-col justify-center px-6 md:px-16 lg:px-20 py-24 md:py-32 z-20 overflow-hidden">
        {/* Atmospheric obsidian-gold Aurora */}
        <div className="pointer-events-none absolute inset-0 opacity-60">
          <Aurora speed={0.45} blend={0.5} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto w-full">
          {/* Eyebrow + Rotating Specialty Pill */}
          <div className="flex flex-wrap items-center gap-4 mb-10 md:mb-12">
            <DecryptedText
              text={siteConfig.fullName.toUpperCase()}
              speed={35}
              className="text-metadata text-(--muted-light) tracking-[0.25em]"
            />
            <span className="text-white/20" aria-hidden="true">·</span>
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#c7a974]/35 bg-[#c7a974]/[0.08] px-4 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#c7a974] animate-pulse shrink-0" />
              <RotatingText
                texts={[
                  "WEB ARCHITECTURE",
                  "MOBILE ENGINEERING",
                  "ENTERPRISE SYSTEMS",
                  "ON-DEVICE MACHINE LEARNING",
                ]}
                className="font-mono text-[10px] tracking-[0.18em] text-[#c7a974] uppercase"
              />
            </div>
          </div>

          {/* Monumental Architectural Headlines */}
          <div className="flex flex-col gap-y-2 sm:gap-y-3">
            <SplitText
              text="WEB & MOBILE"
              as="h2"
              splitType="chars"
              delay={22}
              className="text-display-xl md:text-[7.5vw] font-display text-(--foreground) leading-[0.94] tracking-[0.015em]"
            />
            <SplitText
              text="DEVELOPER"
              as="h2"
              splitType="chars"
              delay={26}
              className="text-display-xl md:text-[7.5vw] font-display text-(--foreground) leading-[0.94] tracking-[0.015em]"
            />
            <h2 className="text-display-xl md:text-[7.5vw] font-display text-(--foreground) leading-[0.94] tracking-[0.015em] flex flex-wrap items-baseline gap-x-5">
              <span className="font-accent italic text-[#c7a974] normal-case tracking-normal text-[7vw] md:text-[5.25vw]">
                &amp;
              </span>
              <GradientText className="font-display">
                SOFTWARE ENGINEER
              </GradientText>
            </h2>
          </div>

          {/* Interactive TrueFocus Specialization Bar */}
          <div className="mt-10 md:mt-14">
            <TrueFocus
              sentence="Full-Stack Web|Android & Flutter|Database Systems|Real-Time Apps"
              itemClassName="font-mono text-xs md:text-sm tracking-[0.16em] uppercase text-[#f5f4f0]"
            />
          </div>

          {/* Bio + StarBorder Actions */}
          <div className="mt-10 md:mt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <BlurText
                text={siteConfig.shortBio}
                delay={35}
                animateBy="words"
                direction="bottom"
                className="text-body-lg text-(--muted-light)"
              />
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {siteConfig.availability.map((tag) => (
                  <span
                    key={tag}
                    className="text-metadata rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-(--muted-light) tracking-[0.16em]"
                  >
                    {tag}
                  </span>
                ))}
                <span className="rounded-full border border-[#c7a974]/35 bg-[#c7a974]/[0.08] px-3.5 py-1.5 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#c7a974] animate-pulse" />
                  <ShinyText tone="gold" className="text-metadata tracking-[0.16em]" text="AVAILABLE NOW" />
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3.5 shrink-0">
              <StarBorder
                as={Link}
                href="/work"
                color="#c7a974"
                speed="5s"
                innerClassName="px-6 py-3 gap-2 text-metadata text-[#f5f4f0] hover:text-[#c7a974] tracking-[0.18em]"
              >
                <span>LIHAT SISTEM &amp; PROYEK</span>
                <span>→</span>
              </StarBorder>
              <a
                href="/api/download-cv"
                className="rounded-full bg-[#f5f4f0] text-[#0a0a0a] hover:bg-[#c7a974] transition-colors px-6 py-3 text-metadata font-bold tracking-[0.18em] inline-flex items-center gap-2"
              >
                <span>UNDUH CV</span>
                <span>↓</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Engineering Credibility Bento — React Bits MagicBento */}
      <section className="relative px-6 md:px-16 lg:px-20 py-20 md:py-28 border-t border-white/[0.08]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
            <div>
              <span className="font-mono text-[10px] tracking-[0.25em] text-[#c7a974] uppercase block mb-3">
                ARSITEKTUR &amp; REKAM JEJAK
              </span>
              <h3 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#f5f4f0] tracking-[0.02em] leading-[1.05]">
                ENGINEERED FOR PRODUCTION IMPACT
              </h3>
            </div>
            <p className="text-body-sm md:text-body-md text-(--muted) max-w-md leading-relaxed">
              Kota Semarang, Indonesia · Membangun produk web, mobile, dan sistem manajemen terintegrasi yang diuji di dunia nyata.
            </p>
          </div>

          <MagicBento items={credibilityBento} />
        </div>
      </section>
    </div>
  );
}

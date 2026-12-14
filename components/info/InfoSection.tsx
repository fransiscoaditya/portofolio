"use client";

import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/motion/SectionLabel";
import { javanese } from "@/content/javanese";
import { siteConfig } from "@/content/site";
import { skillCategories } from "@/content/skills";
import { experiences, organizations, education, books } from "@/content/experience";
import { ProfileCard } from "@/components/reactbits/ProfileCard";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { BorderGlow } from "@/components/reactbits/BorderGlow";
import { MagicBento, type MagicBentoItem } from "@/components/reactbits/MagicBento";
import { GlareHover } from "@/components/reactbits/GlareHover";
import { CountUp } from "@/components/reactbits/CountUp";
import { DecryptedText } from "@/components/reactbits/DecryptedText";
import { ShinyText } from "@/components/reactbits/ShinyText";
import { TrueFocus } from "@/components/reactbits/TrueFocus";
import { Aurora } from "@/components/reactbits/Aurora";

// ── IdentitySection ─────────────────────────────────────────────────────────
export function IdentitySection() {
  return (
    <section
      id="identity"
      className="section-y relative border-t border-white/[0.08]"
      aria-labelledby="identity-heading"
    >
      <div className="container-editorial">
        <div className="mb-10 md:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <SectionLabel
              latin="IDENTITAS & PROFIL"
              javanese={javanese.about}
              className="mb-2 h-5"
            />
            <h2
              id="identity-heading"
              className="text-display-lg font-display font-light text-[#f5f4f0]"
            >
              Personal Dossier
            </h2>
          </div>
          <DecryptedText
            text="SEMARANG · INDONESIA"
            className="text-metadata tracking-[0.2em] text-[#c7a974]"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Flagship React Bits Holographic 3D ProfileCard */}
          <div className="lg:col-span-5">
            <Reveal>
              <ProfileCard
                avatarUrl={siteConfig.photo}
                name={siteConfig.fullName}
                title={siteConfig.role}
                handle="fransiscoaditya"
                location="Semarang, ID"
                status="Available"
                contactText="EMAIL ↗"
                href={`mailto:${siteConfig.email}`}
              />
            </Reveal>
          </div>

          {/* Right: Structured Editorial Dossier inside BorderGlow + SpotlightCard */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <BorderGlow borderRadius="20px">
                <SpotlightCard className="p-6 sm:p-8 md:p-10 border-0 rounded-[19px]">
                  <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/[0.08]">
                    <DecryptedText
                      text="[DOSSIER RESMI · ENGINEER]"
                      className="font-mono text-[10px] tracking-[0.22em] text-[#c7a974]"
                    />
                    <span className="font-mono text-[10px] tracking-[0.18em] text-(--muted)">
                      [{siteConfig.year}]
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                    <div className="sm:col-span-2">
                      <span className="text-metadata text-(--muted) block mb-1.5">
                        NAMA LENGKAP
                      </span>
                      <span className="font-display text-3xl md:text-4xl font-light text-[#f5f4f0] tracking-[0.01em]">
                        {siteConfig.fullName}
                      </span>
                    </div>

                    <div>
                      <span className="text-metadata text-(--muted) block mb-1.5">
                        BERBASIS DI
                      </span>
                      <span className="text-body-md text-[#f5f4f0]">
                        {siteConfig.location}
                      </span>
                    </div>

                    <div>
                      <span className="text-metadata text-(--muted) block mb-1.5">
                        TERSEDIA UNTUK
                      </span>
                      <ShinyText
                        tone="gold"
                        className="text-body-md font-medium"
                        text={`${siteConfig.availability.join(", ")} Opportunities ●`}
                      />
                    </div>

                    <div className="sm:col-span-2 pt-4 border-t border-white/[0.06]">
                      <span className="text-metadata text-(--muted) block mb-1.5">
                        PENDIDIKAN TINGGI
                      </span>
                      <span className="text-body-md text-[#f5f4f0]">
                        S1 Sistem Informasi — UNIKA Soegijapranata{" "}
                        <span className="text-[#c7a974] font-mono text-sm ml-1">
                          (IPK 3.82 / 4.00)
                        </span>
                      </span>
                    </div>

                    <div className="sm:col-span-2">
                      <span className="text-metadata text-(--muted) block mb-1.5">
                        PENDEKATAN REKAYASA
                      </span>
                      <p className="text-body-sm text-(--muted-light) leading-relaxed">
                        Menggabungkan arsitektur backend yang terstruktur, database berkinerja tinggi, dan antarmuka modern yang intuitif agar sistem siap dipakai di lingkungan produksi nyata.
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </BorderGlow>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── ExpertiseSection — React Bits MagicBento ─────────────────────────────────
const expertiseBentoItems: MagicBentoItem[] = [
  {
    id: "web-dev",
    label: "01 · CORE",
    accent: "WEB APPS",
    title: "Web Development",
    description:
      "Membangun aplikasi web modern berbasis React & Next.js dengan optimasi performa, SSR/SSG, serta antarmuka responsif.",
    tags: ["React", "Next.js", "TypeScript", "JavaScript"],
  },
  {
    id: "mobile-dev",
    label: "02 · MOBILE",
    accent: "NATIVE & CROSS",
    title: "Mobile Development",
    description:
      "Pengembangan aplikasi Android Kotlin & Flutter cross-platform termasuk inferensi Machine Learning on-device via TensorFlow Lite.",
    tags: ["Kotlin", "Flutter (Dart)", "TFLite", "Retrofit"],
  },
  {
    id: "backend-dev",
    label: "03 · SYSTEMS",
    accent: "API & LOGIC",
    title: "Backend & Platform",
    description:
      "Perancangan API RESTful, autentikasi berbasis peran (RBAC), dan sistem bisnis operasional seperti WMS & reservasi terpusat.",
    tags: ["Laravel", "PHP", "Node.js", "REST API"],
  },
  {
    id: "database-dev",
    label: "04 · DATA",
    accent: "INFRASTRUCTURE",
    title: "Database & Tools",
    description:
      "Desain skema relasional dan real-time database yang efisien untuk volume data operasional tinggi serta pipeline deployment modern.",
    tags: ["PostgreSQL", "MySQL", "Supabase", "Firebase"],
  },
];

export function ExpertiseSection() {
  return (
    <section
      id="expertise"
      className="section-y border-t border-white/[0.08]"
      aria-labelledby="expertise-heading"
    >
      <div className="container-editorial">
        <div className="border-b border-white/[0.08] pb-5 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <SectionLabel
              latin="KEAHLIAN"
              javanese={javanese.technology}
              className="mb-2 h-5"
            />
            <h2 id="expertise-heading" className="text-display-lg font-display font-light">
              Fokus
            </h2>
          </div>

          <TrueFocus
            sentence="Web|Mobile|Backend|Database"
            itemClassName="font-mono text-xs tracking-[0.2em] uppercase text-[#c7a974]"
          />
        </div>

        <MagicBento items={expertiseBentoItems} />
      </div>
    </section>
  );
}

// ── TechSection — Structured Matrix inside SpotlightCards ───────────────────
export function TechSection() {
  return (
    <section
      id="technology"
      className="section-y border-t border-white/[0.08]"
      aria-labelledby="tech-heading"
    >
      <div className="container-editorial">
        <div className="border-b border-white/[0.08] pb-5 mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <SectionLabel
              latin="TEKNOLOGI"
              javanese={javanese.technology}
              className="mb-2 h-5"
            />
            <h2 id="tech-heading" className="text-display-lg font-display font-light">
              Stack
            </h2>
          </div>
          <span className="text-metadata text-(--muted)">
            {skillCategories.length} KATEGORI TEKNIS UTAMA
          </span>
        </div>

        <Stagger staggerChildren={0.07} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, idx) => (
            <StaggerItem key={cat.label}>
              <SpotlightCard className="p-6 h-full">
                <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/[0.07]">
                  <span className="text-metadata text-[#c7a974] tracking-[0.2em] font-bold">
                    {cat.label}
                  </span>
                  <span className="font-mono text-[10px] text-(--muted)">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs sm:text-sm text-[#f5f4f0]/90 hover:border-[#c7a974]/60 hover:text-[#c7a974] hover:bg-[#c7a974]/[0.08] transition-all cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

// ── BooksSection — 4 Buku Ber-HAKI ───────────────────────────────────────────
export function BooksSection() {
  return (
    <section
      id="publications"
      className="section-y border-t border-white/[0.08]"
      aria-labelledby="books-heading"
    >
      <div className="container-editorial">
        <div className="border-b border-white/[0.08] pb-5 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-2">
          <div>
            <SectionLabel
              latin="PUBLIKASI & HAKI"
              javanese={javanese.about}
              className="mb-2 h-5"
            />
            <h2 id="books-heading" className="text-display-lg font-display font-light">
              Buku Ber-HAKI
            </h2>
          </div>
          <span className="text-metadata text-[#c7a974]">
            04 BUKU TERDAFTAR HAK CIPTA (GOOGLE BOOKS)
          </span>
        </div>

        <Stagger staggerChildren={0.08} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {books.map((book, i) => (
            <StaggerItem key={book.title}>
              <a
                href={book.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="open"
                className="group block h-full"
              >
                <SpotlightCard className="h-full transition-transform duration-300 group-hover:-translate-y-1">
                  <GlareHover
                    borderRadius="16px"
                    glareOpacity={0.14}
                    className="h-full"
                  >
                    <div className="flex flex-col h-full justify-between gap-7 p-7 sm:p-8">
                      <div>
                        <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-white/[0.06]">
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-xs text-[#c7a974] font-bold">
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className="font-mono text-xs text-(--muted)">
                              [{book.year}]
                            </span>
                          </div>
                          <span className="rounded-full text-[10px] font-mono tracking-[0.15em] text-[#c7a974] border border-[#c7a974]/35 bg-[#c7a974]/10 px-3 py-1 uppercase">
                            <ShinyText tone="gold" text={book.haki} />
                          </span>
                        </div>

                        <h3 className="font-display text-2xl md:text-[1.75rem] tracking-[0.02em] leading-[1.15] text-[#f5f4f0] group-hover:text-[#c7a974] transition-colors mb-3">
                          {book.title}
                        </h3>
                        <p className="text-body-sm text-(--muted-light) leading-relaxed">
                          {book.description}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
                        <span className="font-mono text-[10px] tracking-[0.18em] text-(--muted) uppercase">
                          GOOGLE BOOKS ARCHIVE
                        </span>
                        <span className="text-metadata text-[#c7a974] group-hover:translate-x-1 transition-transform">
                          BACA BUKU ↗
                        </span>
                      </div>
                    </div>
                  </GlareHover>
                </SpotlightCard>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

// ── ExperienceSection ─────────────────────────────────────────────────────────
export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="section-y relative"
      aria-labelledby="exp-heading"
    >
      <div className="container-editorial">
        {/* Executive Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <SpotlightCard className="p-5 md:p-6">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#c7a974] block mb-2">
              IPK AKADEMIK
            </span>
            <div className="font-display text-4xl md:text-5xl text-[#f5f4f0]">
              <CountUp to={3.82} decimals={2} duration={1.5} />
            </div>
            <span className="text-xs text-(--muted) mt-1 block">UNIKA Soegijapranata</span>
          </SpotlightCard>

          <SpotlightCard className="p-5 md:p-6">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#c7a974] block mb-2">
              REKAM JEJAK
            </span>
            <div className="font-display text-4xl md:text-5xl text-[#f5f4f0]">
              <CountUp to={experiences.length} padZero={2} duration={1.4} />
            </div>
            <span className="text-xs text-(--muted) mt-1 block">Peran &amp; Proyek Karir</span>
          </SpotlightCard>

          <SpotlightCard className="p-5 md:p-6">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#c7a974] block mb-2">
              PUBLIKASI HAKI
            </span>
            <div className="font-display text-4xl md:text-5xl text-[#f5f4f0]">
              <CountUp to={books.length} padZero={2} duration={1.4} />
            </div>
            <span className="text-xs text-(--muted) mt-1 block">Buku Hak Cipta Resmi</span>
          </SpotlightCard>

          <SpotlightCard className="p-5 md:p-6">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#c7a974] block mb-2">
              SENAT MAHASISWA
            </span>
            <div className="font-display text-4xl md:text-5xl text-[#f5f4f0]">
              <CountUp to={2} padZero={2} duration={1.2} />
            </div>
            <span className="text-xs text-(--muted) mt-1 block">Periode Kepemimpinan</span>
          </SpotlightCard>
        </div>

        <div className="border-b border-white/[0.08] pb-5 mb-12">
          <SectionLabel
            latin="PENGALAMAN & PROYEK"
            javanese={javanese.about}
            className="mb-2 h-5"
          />
          <h2 id="exp-heading" className="text-display-lg font-display font-light">
            Experience
          </h2>
        </div>

        <Stagger staggerChildren={0.07} className="flex flex-col gap-6">
          {experiences.map((exp, idx) => (
            <StaggerItem key={exp.title + exp.period}>
              <SpotlightCard className="p-7 sm:p-8 md:p-9">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  {/* Period & Classification */}
                  <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs text-[#c7a974] font-bold">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <DecryptedText
                        text={exp.period}
                        className="text-metadata text-(--muted-light)"
                      />
                    </div>
                    <span className="self-start rounded-full text-[10px] font-mono tracking-[0.16em] text-[#c7a974] border border-[#c7a974]/30 bg-[#c7a974]/[0.08] px-3.5 py-1 uppercase">
                      {exp.type}
                    </span>
                  </div>

                  {/* Role & Responsibilities */}
                  <div className="md:col-span-8 lg:col-span-9">
                    <h3 className="font-display text-2xl md:text-[1.85rem] tracking-[0.02em] leading-[1.15] text-[#f5f4f0] mb-2">
                      {exp.title}
                    </h3>
                    <p className="font-mono text-xs tracking-[0.14em] text-[#c7a974] uppercase mb-5">
                      {exp.organization}
                    </p>

                    <ul className="flex flex-col gap-2.5 text-body-sm text-(--muted)">
                      {exp.responsibilities.map((resp) => (
                        <li key={resp} className="flex items-start gap-3 leading-relaxed">
                          <span className="text-[#c7a974] mt-1.5 shrink-0 text-[9px]">◆</span>
                          <span className="text-(--muted-light)">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Organisasi Subsection */}
        <div className="mt-16 pt-10 border-t border-white/[0.08]">
          <span className="font-mono text-[10px] tracking-[0.22em] text-[#c7a974] uppercase block mb-6">
            ORGANISASI &amp; KEPEMIMPINAN KAMPUS
          </span>
          <div className="flex flex-col gap-5">
            {organizations.map((org) => (
              <BorderGlow key={org.organization} borderRadius="16px">
                <SpotlightCard className="p-6 md:p-8 border-0 rounded-[15px]">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    <div className="md:col-span-4 lg:col-span-3">
                      <span className="text-metadata text-[#c7a974]">{org.period}</span>
                    </div>
                    <div className="md:col-span-8 lg:col-span-9">
                      <h4 className="font-display text-2xl md:text-3xl text-[#f5f4f0] mb-1">
                        {org.role}
                      </h4>
                      <p className="font-mono text-xs tracking-[0.12em] text-[#c7a974] uppercase mb-3">
                        {org.organization}
                      </p>
                      <p className="text-body-sm text-(--muted-light) leading-relaxed">
                        {org.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </BorderGlow>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── EducationSection ──────────────────────────────────────────────────────────
export function EducationSection() {
  return (
    <section
      id="education"
      className="section-y border-t border-white/[0.08]"
      aria-labelledby="edu-heading"
    >
      <div className="container-editorial">
        <div className="border-b border-white/[0.08] pb-5 mb-12">
          <SectionLabel
            latin="PENDIDIKAN"
            javanese={javanese.about}
            className="mb-2 h-5"
          />
          <h2 id="edu-heading" className="text-display-lg font-display font-light">
            Education
          </h2>
        </div>

        <Stagger staggerChildren={0.1} className="flex flex-col gap-6">
          {education.map((edu) => (
            <StaggerItem key={edu.institution}>
              <BorderGlow borderRadius="18px">
                <SpotlightCard className="p-6 md:p-10 border-0 rounded-[17px]">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-3">
                      <span className="text-metadata text-(--muted) block mb-2">PERIODE</span>
                      <DecryptedText
                        text={edu.period}
                        className="font-mono text-sm tracking-[0.16em] text-[#c7a974]"
                      />
                    </div>
                    <div className="md:col-span-9">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="font-display text-3xl md:text-4xl text-[#f5f4f0]">
                          {edu.institution}
                        </h3>
                        <span className="rounded-full text-metadata text-[#0a0a0a] bg-[#c7a974] px-3.5 py-1 font-bold">
                          {edu.gpa}
                        </span>
                      </div>
                      <p className="text-body-md text-[#f5f4f0]/90 mb-2">
                        {edu.degree} — {edu.field}
                      </p>
                      {edu.note && (
                        <p className="text-metadata text-(--muted) opacity-80">
                          {edu.note}
                        </p>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </BorderGlow>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

// ── CurrentlySection ──────────────────────────────────────────────────────────
export function CurrentlySection() {
  const { currently } = siteConfig;
  const rows = [
    { key: "MEMBANGUN", value: currently.building, accent: false },
    { key: "BELAJAR", value: currently.learning, accent: false },
    { key: "MENJELAJAH", value: currently.exploring, accent: false },
    {
      key: "MENCARI",
      value: "Software Engineering / Web & Mobile Developer Opportunities (Full-Time)",
      accent: true,
    },
  ];

  return (
    <section
      id="currently"
      className="section-y relative border-t border-white/[0.08] overflow-hidden"
      aria-labelledby="currently-heading"
    >
      <div className="pointer-events-none absolute inset-0 opacity-35">
        <Aurora speed={0.35} blend={0.45} />
      </div>

      <div className="relative z-10 container-editorial">
        <div className="border-b border-white/[0.08] pb-5 mb-12 flex items-end justify-between">
          <div>
            <SectionLabel
              latin="SAAT INI"
              javanese={javanese.work}
              className="mb-2 h-5"
            />
            <h2 id="currently-heading" className="text-display-lg font-display font-light">
              Currently
            </h2>
          </div>
          <span className="rounded-full border border-[#c7a974]/35 bg-[#c7a974]/10 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#c7a974] uppercase flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c7a974] animate-pulse" />
            ACTIVE STATUS
          </span>
        </div>

        <BorderGlow borderRadius="20px">
          <SpotlightCard className="p-6 md:p-10 border-0 rounded-[19px]">
            <div className="flex flex-col divide-y divide-white/[0.08]">
              {rows.map((row) => (
                <div
                  key={row.key}
                  className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline"
                >
                  <span className="md:col-span-3 text-metadata text-(--muted) tracking-[0.22em]">
                    {row.key}
                  </span>
                  <div className="md:col-span-9">
                    <p
                      className={`text-heading-lg ${
                        row.accent ? "text-[#c7a974]" : "text-[#f5f4f0]"
                      }`}
                    >
                      {row.value}
                    </p>
                  </div>
                </div>
              ))}
              <div className="pt-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-baseline">
                <span className="md:col-span-3 text-metadata text-(--muted) tracking-[0.22em]">
                  TERSEDIA
                </span>
                <div className="md:col-span-9 flex flex-wrap gap-2">
                  {siteConfig.availability.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#c7a974]/15 border border-[#c7a974]/40 px-4 py-1 font-mono text-xs tracking-[0.16em] text-[#c7a974] uppercase"
                    >
                      {tag} ●
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </BorderGlow>
      </div>
    </section>
  );
}

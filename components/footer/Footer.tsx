"use client";

import { siteConfig } from "@/content/site";
import { Aurora } from "@/components/reactbits/Aurora";
import { BlurText } from "@/components/reactbits/BlurText";
import { GradientText } from "@/components/reactbits/GradientText";
import { StarBorder } from "@/components/reactbits/StarBorder";
import { Dock, type DockItemData } from "@/components/reactbits/Dock";
import { DecryptedText } from "@/components/reactbits/DecryptedText";

export function Footer() {
  const dockItems: DockItemData[] = [
    {
      label: "EMAIL",
      shortLabel: "MAIL",
      href: `mailto:${siteConfig.email}`,
    },
    {
      label: "GITHUB",
      shortLabel: "GH",
      href: siteConfig.github,
      external: true,
    },
    {
      label: "LINKEDIN",
      shortLabel: "IN",
      href: siteConfig.linkedin,
      external: true,
    },
    {
      label: "INSTAGRAM",
      shortLabel: "IG",
      href: siteConfig.instagram,
      external: true,
    },
    {
      label: "TIKTOK",
      shortLabel: "TT",
      href: siteConfig.tiktok,
      external: true,
    },
    {
      label: "KEMBALI KE ATAS",
      shortLabel: "↑ TOP",
      onClick: () => window.scrollTo({ top: 0, behavior: "smooth" }),
    },
  ];

  return (
    <footer
      className="relative section-y border-t border-white/[0.08] overflow-hidden bg-[#0a0a0a]"
      aria-label="Footer — Contact"
    >
      {/* Atmospheric Aurora curtain */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-50">
        <Aurora speed={0.4} blend={0.55} />
      </div>

      <div className="relative z-10 container-editorial">
        {/* Large CTA typography */}
        <div className="mb-16 md:mb-24">
          <div className="mb-4">
            <DecryptedText
              text="[KOLABORASI & REKRUTMEN · FULL-TIME]"
              className="text-metadata tracking-[0.22em] text-[#c7a974]"
            />
          </div>

          <h2 className="text-display-xl font-display font-light leading-[0.9] tracking-[-0.02em]">
            <BlurText
              text="Siap"
              animateBy="letters"
              delay={40}
              className="text-[#f5f4f0]"
            />
          </h2>
          <h2 className="text-display-xl font-display italic font-light leading-[0.95] tracking-[-0.02em] md:ml-[8%] mt-1">
            <GradientText className="font-accent italic font-normal normal-case">
              Berkontribusi.
            </GradientText>
          </h2>

          {/* Availability tagline */}
          <p className="text-body-md text-(--muted) mt-8 max-w-xl leading-relaxed">
            Terbuka untuk peluang kerja rekayasa perangkat lunak (Full-time).
            Siap membawa dedikasi, keterampilan teknis web &amp; mobile, serta kemampuan problem solving ke dalam tim perusahaan Anda.
            Berbasis di {siteConfig.location}.
          </p>

          {/* Primary CTA — Email & CV wrapped in React Bits StarBorder */}
          <div className="flex flex-wrap items-center gap-4 mt-9">
            <StarBorder
              as="a"
              href={`mailto:${siteConfig.email}`}
              color="#c7a974"
              speed="4.8s"
              innerClassName="px-7 py-3.5 text-metadata text-[#f5f4f0] hover:text-[#c7a974] tracking-[0.18em]"
            >
              KIRIM EMAIL ↗
            </StarBorder>

            <a
              href="/CVAdit.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full text-metadata border border-white/15 bg-white/[0.03] px-7 py-3.5 text-(--muted-light) hover:border-[#c7a974]/60 hover:text-(--foreground) transition-all inline-block tracking-[0.18em]"
            >
              LIHAT CV ↗
            </a>

            <a
              href="/api/download-cv"
              className="rounded-full text-metadata bg-[#f5f4f0] text-[#0a0a0a] border border-[#f5f4f0] px-7 py-3.5 hover:bg-[#c7a974] hover:border-[#c7a974] transition-colors inline-block font-bold tracking-[0.18em]"
            >
              UNDUH CV ↓
            </a>
          </div>
        </div>

        {/* Bottom row — React Bits Dock + Copyright */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pt-10 border-t border-white/[0.08]">
          <nav aria-label="Tautan Sosial" className="flex flex-col gap-3">
            <span className="text-[10px] font-mono tracking-[0.2em] text-(--muted) uppercase">
              KONEKSI LANGSUNG
            </span>
            <Dock items={dockItems} baseSize={42} magnification={58} />
          </nav>

          {/* Right: copyright & technical signature */}
          <div className="flex flex-col items-start md:items-end gap-2">
            <span className="text-metadata text-(--muted-light)">
              © {siteConfig.year} {siteConfig.fullName}
            </span>
            <span className="text-[10px] font-mono text-(--muted) opacity-60 tracking-[0.15em]">
              Next.js · TypeScript · Tailwind CSS · React Bits Motion
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

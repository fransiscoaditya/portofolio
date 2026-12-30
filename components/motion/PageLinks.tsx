"use client";

import { FlowingMenu, type FlowingMenuItem } from "@/components/reactbits/FlowingMenu";
import { DecryptedText } from "@/components/reactbits/DecryptedText";
import { projects } from "@/content/projects";

const portalLinks: FlowingMenuItem[] = [
  {
    href: "/work",
    label: "WORK",
    index: "01",
    note: `${String(projects.length).padStart(2, "0")} Proyek, Demo Video & Penjelasan Sistem`,
    marqueeItems: [
      "STATICTISTIK SQL STUDIO",
      "RATS GAME",
      "UD DJAYA WMS",
      "CALORIE SCANNER ML",
      "CO-LABZ",
      "ADITYA ELEKTRIK JAYA",
      "FIRST JOB GUIDE",
      "DESAIN INTERIOR",
    ],
  },
  {
    href: "/info",
    label: "INFO",
    index: "02",
    note: "Pengalaman, Pendidikan UNIKA & 4 Buku Ber-HAKI",
    marqueeItems: [
      "WEATSO WEB DEV",
      "TIMEDOOR ACADEMY",
      "BANGKIT ACADEMY 2024",
      "UNIKA IPK 3.82",
      "4 BUKU HAKI",
      "SENAT FIKOM",
    ],
  },
];

/**
 * Large Awwwards editorial portal links powered by React Bits FlowingMenu.
 * Hovering smoothly sweeps an animated marquee preview of systems and credentials.
 */
export function PageLinks() {
  return (
    <section className="section-y border-t border-white/[0.08]" aria-label="Jelajahi">
      <div className="container-editorial">
        <div className="flex items-center justify-between mb-8">
          <DecryptedText
            text="[NAVIGASI EKSPLORASI]"
            className="text-metadata tracking-[0.22em] text-[#c7a974]"
          />
          <span className="text-metadata text-(--muted) hidden sm:block">
            ARAHKAN KURSOR UNTUK PRATINJAU →
          </span>
        </div>

        <FlowingMenu items={portalLinks} />
      </div>
    </section>
  );
}

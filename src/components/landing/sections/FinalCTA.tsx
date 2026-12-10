"use client";

import { Upload } from "lucide-react";
import { ButtonLink, Reveal, Section } from "@/components/ui/primitives";

export function FinalCTA() {
  return (
    <Section className="pb-32 md:pb-40">
      <div className="relative overflow-hidden rounded-[32px] border border-white/[0.07] bg-[#0a0818] px-6 py-20 text-center sm:px-12 md:py-28">
        {/* echoes the hero's floor light: one horizon line, magenta to cyan */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-[radial-gradient(60%_80%_at_50%_100%,rgba(139,92,246,0.28),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-x-[8%] bottom-[22%] h-px bg-[linear-gradient(90deg,transparent,#ff6ad5_20%,#fff_50%,#7dd3fc_80%,transparent)] opacity-50" />

        <Reveal className="relative">
          <h2 className="mx-auto max-w-[820px] font-[family-name:var(--font-display)] text-[clamp(2.2rem,5vw,4.2rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            <span className="text-gradient-white">Your next role is closer</span>{" "}
            <span className="text-gradient-ai">than it looks.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] text-[17px] leading-relaxed text-white/60">
            Upload your resume once. CareerIQ builds your profile, finds roles that fit and shows you exactly how to get there.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="/register">Get Started</ButtonLink>
            <ButtonLink href="/#resume-lab" variant="secondary">
              <Upload className="h-4 w-4" />
              Upload Resume
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

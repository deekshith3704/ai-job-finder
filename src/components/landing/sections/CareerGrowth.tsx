"use client";

import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal, Section, SectionHeading, Skel } from "@/components/ui/primitives";

/* Small, purpose-built visuals: each one shows what the tool produces. */

function SkillsVisual() {
  return (
    <div className="w-full space-y-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex items-center gap-3">
          <Skel w="72px" h={6} className="shrink-0" />
          <span className="h-1.5 flex-1 rounded-full bg-white/10" />
        </div>
      ))}
    </div>
  );
}

function PathVisual() {
  const steps = [0, 1, 2, 3, 4];
  return (
    <div className="flex w-full items-center">
      {steps.map((i) => (
        <div key={i} className="flex flex-1 items-center last:flex-none">
          <div className="flex flex-col items-center gap-2">
            <span className="h-3 w-3 rounded-full border border-white/25" />
            <Skel w="28px" h={5} />
          </div>
          {i < steps.length - 1 && <span className="mx-1 mb-5 h-px flex-1 bg-white/15" />}
        </div>
      ))}
    </div>
  );
}

function InterviewVisual() {
  return (
    <div className="w-full">
      <div className="relative h-16 border-b border-l border-white/15">
        {[0.33, 0.66].map((t) => (
          <span key={t} className="absolute inset-x-0 h-px bg-white/[0.06]" style={{ top: `${t * 100}%` }} />
        ))}
      </div>
      <p className="mt-2 text-[12px] text-white/45">Your practice scores appear here</p>
    </div>
  );
}

function CoverLetterVisual() {
  return (
    <div className="w-full space-y-2">
      <Skel w="45%" h={6} />
      <Skel w="95%" h={6} />
      <div className="flex gap-2">
        <Skel w="30%" h={6} />
        <Skel w="40%" h={6} className="bg-iris-400/35" />
        <Skel w="20%" h={6} />
      </div>
      <Skel w="70%" h={6} />
    </div>
  );
}

function LearningVisual() {
  return (
    <ul className="w-full space-y-2 text-[13px]">
      {["Course", "Project", "Reading"].map((t) => (
        <li key={t} className="flex items-center justify-between gap-3 border-b border-white/[0.06] pb-2 last:border-0">
          <Skel w="55%" h={6} />
          <span className="shrink-0 text-white/40">{t}</span>
        </li>
      ))}
    </ul>
  );
}

const tools: { title: string; body: string; href: string; visual: ReactNode }[] = [
  {
    title: "Skill development",
    body: "A personalised roadmap of the technical and soft skills your target roles ask for, with progress you can track.",
    href: "/skills",
    visual: <SkillsVisual />,
  },
  {
    title: "Career path exploration",
    body: "See realistic next moves from where you are now, what each role requires and how people typically progress.",
    href: "/career-paths",
    visual: <PathVisual />,
  },
  {
    title: "Interview preparation",
    body: "Practise technical, HR and behavioural rounds, get feedback on every answer, and watch your scores improve.",
    href: "/interview-arena",
    visual: <InterviewVisual />,
  },
  {
    title: "Cover letter generation",
    body: "Draft a cover letter for a specific job that draws on your real projects and experience, then edit it your way.",
    href: "/resume-lab",
    visual: <CoverLetterVisual />,
  },
  {
    title: "Learning recommendations",
    body: "Courses, projects and reading chosen to close your highest-impact gaps first, not a generic course catalogue.",
    href: "/skills",
    visual: <LearningVisual />,
  },
];

export function CareerGrowth() {
  return (
    <Section id="career-growth">
      <SectionHeading
        eyebrow="Career growth"
        title="Become the candidate"
        accent="the role is looking for."
        body="Finding jobs is half of it. These tools help you close the gaps your matches reveal."
      />

      <div className="mt-14 border-b border-white/[0.07]">
        {tools.map((t, i) => (
          <Reveal key={t.title} delay={i * 0.05}>
            <a
              href={t.href}
              className="group grid items-center gap-6 border-t border-white/[0.07] py-8 transition-colors hover:bg-white/[0.015] md:grid-cols-[64px_1fr_minmax(0,360px)] md:gap-10 lg:py-10"
            >
              <span className="font-mono text-[14px] text-white/30 transition-colors group-hover:text-iris-300">0{i + 1}</span>
              <div>
                <h3 className="flex items-center gap-2 font-[family-name:var(--font-display)] text-[24px] font-semibold tracking-tight md:text-[28px]">
                  {t.title}
                  <ArrowUpRight className="h-5 w-5 -translate-x-1 text-iris-300 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                </h3>
                <p className="mt-2 max-w-[520px] text-[16px] leading-relaxed text-white/55">{t.body}</p>
              </div>
              <div className="flex rounded-2xl border border-white/[0.06] bg-[#0c0a1a] p-5">{t.visual}</div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

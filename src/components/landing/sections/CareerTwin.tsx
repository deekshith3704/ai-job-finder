"use client";

import { ArrowUpRight, Check, Circle, GraduationCap, Briefcase, RefreshCw, UserRound } from "lucide-react";
import { Panel, Reveal, SampleTag, Section, SectionHeading, Skel } from "@/components/ui/primitives";

const AXES = 6;

/** Empty radar grid: your profile is plotted here once you upload a resume. */
function SkillRadar() {
  const size = 260;
  const c = size / 2;
  const R = 96;
  const pt = (i: number, v: number) => {
    const a = (Math.PI * 2 * i) / AXES - Math.PI / 2;
    return [c + Math.cos(a) * R * v, c + Math.sin(a) * R * v];
  };
  const ring = (v: number) => Array.from({ length: AXES }, (_, i) => pt(i, v).join(",")).join(" ");

  return (
    <svg viewBox={`-36 -6 ${size + 72} ${size + 12}`} className="mx-auto w-full max-w-[300px]" role="img" aria-label="Skill overview chart, empty until a profile is added">
      {[0.25, 0.5, 0.75, 1].map((r) => (
        <polygon key={r} points={ring(r)} fill="none" stroke="rgba(255,255,255,0.08)" />
      ))}
      {Array.from({ length: AXES }, (_, i) => {
        const [x, y] = pt(i, 1);
        const [lx, ly] = pt(i, 1.22);
        return (
          <g key={i}>
            <line x1={c} y1={c} x2={x} y2={y} stroke="rgba(255,255,255,0.07)" />
            <rect x={lx - 22} y={ly - 3} width="44" height="6" rx="3" fill="rgba(255,255,255,0.09)" />
          </g>
        );
      })}
    </svg>
  );
}

function SkelList({ icon, widths, tone }: { icon: "check" | "gap"; widths: string[]; tone?: string }) {
  return (
    <ul className="mt-5 space-y-4">
      {widths.map((w, i) => (
        <li key={i} className="flex items-center gap-2.5">
          {icon === "check" ? <Check className="h-4 w-4 shrink-0 text-emerald-300" /> : <Circle className="h-3.5 w-3.5 shrink-0 text-amber-300" />}
          <Skel w={w} className={tone} />
        </li>
      ))}
    </ul>
  );
}

export function CareerTwin() {
  return (
    <Section id="career-twin">
      <SectionHeading
        eyebrow="AI Career Twin"
        title="One profile that"
        accent="understands your career."
        body="Your Career Twin is a living model of your professional identity. It updates whenever you add a skill, project or certification, and every recommendation on CareerIQ starts from it."
      />

      <Reveal delay={0.1} className="mt-14">
        <Panel className="overflow-hidden">
          {/* professional identity */}
          <div className="flex flex-wrap items-center gap-5 border-b border-white/[0.06] p-6 sm:p-8">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-iris-300 to-iris-600 text-[#120a2b]">
              <UserRound className="h-7 w-7" />
            </span>
            <div className="min-w-[200px] flex-1">
              <p className="font-[family-name:var(--font-display)] text-[24px] font-semibold">Your professional identity</p>
              <p className="text-white/50">Headline, target role and preferred locations</p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-white/55">
              <span className="inline-flex items-center gap-2"><GraduationCap className="h-4 w-4 text-iris-300" />Education</span>
              <span className="inline-flex items-center gap-2"><Briefcase className="h-4 w-4 text-iris-300" />Experience & projects</span>
              <SampleTag />
            </div>
          </div>

          <div className="grid lg:grid-cols-[1fr_1.15fr]">
            <div className="border-b border-white/[0.06] p-6 sm:p-8 lg:border-b-0 lg:border-r">
              <p className="text-[13px] uppercase tracking-[0.16em] text-white/40">Skills & experience overview</p>
              <div className="mt-4">
                <SkillRadar />
              </div>
              <p className="mt-2 text-center text-[13px] text-white/45">Your skills, compared with your target role</p>
            </div>

            <div className="grid sm:grid-cols-2">
              <div className="border-b border-white/[0.06] p-6 sm:border-r sm:p-8">
                <p className="text-[13px] uppercase tracking-[0.16em] text-white/40">Career strengths</p>
                <SkelList icon="check" widths={["80%", "65%", "72%"]} />
              </div>
              <div className="border-b border-white/[0.06] p-6 sm:p-8">
                <p className="text-[13px] uppercase tracking-[0.16em] text-white/40">Skill gaps</p>
                <SkelList icon="gap" widths={["70%", "50%", "62%"]} />
              </div>
              <div className="border-b border-white/[0.06] p-6 sm:border-b-0 sm:border-r sm:p-8">
                <p className="text-[13px] uppercase tracking-[0.16em] text-white/40">Suitable roles</p>
                <ul className="mt-5 space-y-4">
                  {[0, 1, 2].map((i) => (
                    <li key={i}>
                      <Skel w="55%" h={7} />
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                                              </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-[13px] uppercase tracking-[0.16em] text-white/40">Career readiness</p>
                <p className="mt-3 font-[family-name:var(--font-display)] text-[22px] font-semibold leading-tight">How ready you are, role by role</p>
                <p className="mt-2 text-[14px] leading-relaxed text-white/55">
                  See which gaps matter most and how closing them changes the jobs you qualify for.
                </p>
                <a href="#career-growth" className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-iris-300 hover:text-iris-200">
                  See your roadmap <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 border-t border-white/[0.06] px-6 py-4 text-[13px] text-white/45 sm:px-8">
            <RefreshCw className="h-3.5 w-3.5" />
            Updates automatically when you edit your profile or add a new skill, project or certification.
          </div>
        </Panel>
      </Reveal>
    </Section>
  );
}

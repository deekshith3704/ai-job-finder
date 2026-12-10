"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, FileText, History, Menu, Paperclip, Search, Send, UserRound, Zap } from "lucide-react";
import { useEffect, useState, type CSSProperties } from "react";
import { Reveal, Section, SectionHeading, ease } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

/* ---------- character, cropped from the supplied artwork (836 x 1254) ---------- */

const SRC = "/mentor/mentor.webp";
const IMG_W = 836;
const IMG_H = 1254;

/** Shows one rectangle of the artwork, scaled to fill its box. */
export function Crop({ x, y, w, h, className, style }: { x: number; y: number; w: number; h: number; className?: string; style?: CSSProperties }) {
  return (
    <div className={cn("relative overflow-hidden", className)} style={{ aspectRatio: `${w} / ${h}`, ...style }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SRC}
        alt=""
        draggable={false}
        className="pointer-events-none absolute max-w-none select-none"
        style={{
          width: `${(IMG_W / w) * 100}%`,
          height: `${(IMG_H / h) * 100}%`,
          left: `${(-x / w) * 100}%`,
          top: `${(-y / h) * 100}%`,
        }}
      />
    </div>
  );
}

export function MentorFigure() {
  return (
    <Crop
      x={92}
      y={118}
      w={412}
      h={400}
      className="w-full"
      style={{
        maskImage: "radial-gradient(75% 78% at 50% 45%, #000 62%, transparent 100%)",
        WebkitMaskImage: "radial-gradient(75% 78% at 50% 45%, #000 62%, transparent 100%)",
      }}
    />
  );
}

export function MentorAvatar({ size = 44 }: { size?: number }) {
  return (
    <div className="shrink-0 rounded-full p-[2px] shadow-[0_0_16px_rgba(139,92,246,0.55)]" style={{ background: "linear-gradient(135deg,#c4b5fd,#7c3aed)", width: size, height: size }}>
      <Crop x={110} y={748} w={62} h={62} className="h-full w-full rounded-full" />
    </div>
  );
}

/* ---------- conversation: describes what the mentor does, no sample data ---------- */

type Action = { icon: typeof Search; label: string; tone: string; q: string; a: string };

const actions: Action[] = [
  {
    icon: Search,
    label: "Find Matching Jobs",
    tone: "text-iris-300",
    q: "Which jobs are suitable for my profile?",
    a: "I compare your Career Twin with current openings and rank the roles that fit you best. For each one I explain which of your skills match, what is missing, and whether it is a strong fit or a stretch.",
  },
  {
    icon: FileText,
    label: "Analyze My Resume",
    tone: "text-iris-300",
    q: "Can you review my resume?",
    a: "I check your resume the way applicant-tracking systems and recruiters read it, point out missing sections and weak bullets, and suggest rewrites that lead with what you built and the result.",
  },
  {
    icon: Zap,
    label: "Improve My Skills",
    tone: "text-amber-300",
    q: "Which skills should I work on next?",
    a: "I find the gaps between your profile and the roles you want, put the highest-impact skills first, and build a learning roadmap you can track as you progress.",
  },
  {
    icon: Briefcase,
    label: "Prepare for Interviews",
    tone: "text-iris-300",
    q: "Help me prepare for an interview.",
    a: "I outline the question areas for the role, then run a practice session in the Interview Arena with feedback on every answer and examples of stronger responses.",
  },
];

function useTypewriter(text: string, speed = 14) {
  const [state, setState] = useState({ text, n: 0 });
  if (state.text !== text) setState({ text, n: 0 });
  useEffect(() => {
    const t = setInterval(() => setState((s) => (s.n >= s.text.length ? s : { ...s, n: s.n + 2 })), speed);
    return () => clearInterval(t);
  }, [text, speed]);
  return state.text === text ? text.slice(0, state.n) : "";
}

/* ---------- section ---------- */

export function CareerMentor() {
  const [active, setActive] = useState(0);
  const action = actions[active];
  const typed = useTypewriter(action.a);
  const typing = typed.length < action.a.length;

  return (
    <Section id="career-mentor">
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
        <SectionHeading
          eyebrow="AI Career Mentor"
          title="Ask anything."
          accent="Get answers about you."
          body="Your mentor knows your Career Twin, saved jobs and progress, so its guidance on jobs, resumes, skills and interviews is grounded in your actual qualifications."
        />

        <Reveal delay={0.1}>
          {/* Mentor workspace */}
          <div className="relative overflow-hidden rounded-[36px] border border-iris-400/30 bg-[#070615] shadow-[0_0_0_1px_rgba(139,92,246,0.08),0_30px_100px_-30px_rgba(99,102,241,0.6)]">
            {/* background: the same deep navy with violet and indigo light as the artwork */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_45%_at_25%_18%,rgba(124,58,237,0.35),transparent_70%),radial-gradient(45%_40%_at_100%_35%,rgba(79,70,229,0.35),transparent_70%),radial-gradient(60%_40%_at_80%_100%,rgba(99,102,241,0.25),transparent_70%)]" />
            <div className="pointer-events-none absolute -left-24 top-24 h-72 w-[140%] rotate-[-12deg] rounded-[50%] border border-iris-400/15" />

            <div className="relative px-5 pb-5 pt-5 sm:px-7 sm:pt-6">
              {/* top bar */}
              <div className="flex items-center justify-between">
                <span className="font-[family-name:var(--font-display)] text-[20px] font-semibold tracking-tight">
                  Career<span className="text-gradient-ai">IQ</span>
                </span>
                <div className="flex gap-2.5">
                  {[History, Menu].map((Icon, i) => (
                    <span key={i} className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.04]">
                      <Icon className="h-5 w-5 text-white/85" />
                    </span>
                  ))}
                </div>
              </div>

              {/* character + intro */}
              <div className="relative mt-1 grid grid-cols-[1.15fr_1fr] items-center gap-2">
                <MentorFigure />
                <div className="relative -ml-6 sm:-ml-10">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[13px] text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    Online
                  </span>
                  <p className="mt-3 font-[family-name:var(--font-display)] text-[clamp(1.1rem,2.2vw,1.6rem)] font-semibold leading-tight">CareerIQ Mentor</p>
                  <p className="mt-1 text-[13px] text-white/55 sm:text-[15px]">Your AI Career Assistant</p>
                  <div className="mt-5 rounded-2xl border border-white/10 bg-[#110e26]/90 py-3 pl-3 pr-4 text-[12px] leading-snug text-white/85 shadow-lg backdrop-blur sm:text-[14px]">
                    <span className="block border-l-2 border-iris-400 pl-3">Hi! I&apos;m your CareerIQ mentor. How can I help you today?</span>
                  </div>
                </div>
              </div>

              {/* quick actions */}
              <div className="-mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4" role="tablist" aria-label="Ask the mentor">
                {actions.map((a, i) => {
                  const Icon = a.icon;
                  const on = i === active;
                  return (
                    <button
                      key={a.label}
                      role="tab"
                      aria-selected={on}
                      onClick={() => setActive(i)}
                      className={cn(
                        "flex items-center gap-2.5 rounded-2xl border px-3 py-3 text-left text-[13px] leading-tight transition sm:text-[14px]",
                        on ? "border-iris-400/60 bg-iris-500/15 text-white" : "border-white/10 bg-white/[0.04] text-white/80 hover:border-white/25"
                      )}
                    >
                      <Icon className={cn("h-5 w-5 shrink-0", a.tone)} />
                      {a.label}
                    </button>
                  );
                })}
              </div>

              {/* conversation */}
              <div className="mt-6 min-h-[250px] space-y-4">
                <AnimatePresence mode="wait">
                  <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="space-y-4">
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }} className="flex items-center justify-end gap-3">
                      <div className="max-w-[75%] rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[14px] text-white/90 sm:text-[15px]">{action.q}</div>
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1e1a44]">
                        <UserRound className="h-5 w-5 text-white/85" />
                      </span>
                    </motion.div>

                    <div className="flex items-start gap-3">
                      <MentorAvatar />
                      <div className="max-w-[85%] rounded-2xl border border-iris-400/20 bg-[#13102b]/90 px-4 py-3 text-[14px] leading-relaxed text-white/85 sm:text-[15px]">
                        {typed}
                        {typing && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-iris-300" />}
                      </div>
                    </div>

                    {typing && (
                      <div className="flex items-center gap-3">
                        <MentorAvatar size={40} />
                        <span className="flex gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-3">
                          {[0, 1, 2].map((d) => (
                            <motion.span
                              key={d}
                              className="h-2 w-2 rounded-full bg-iris-400"
                              animate={{ opacity: [0.3, 1, 0.3] }}
                              transition={{ duration: 1, repeat: Infinity, delay: d * 0.18 }}
                            />
                          ))}
                        </span>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* input */}
              <div className="mt-4 flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-2 pl-4 pr-2">
                <Paperclip className="h-5 w-5 text-white/45" />
                <span className="flex-1 text-[14px] text-white/40 sm:text-[15px]">Ask anything about your career…</span>
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-iris-400 to-iris-600 shadow-[0_0_20px_rgba(139,92,246,0.6)]">
                  <Send className="h-4 w-4" />
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

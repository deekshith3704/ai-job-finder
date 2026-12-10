"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Compass, FileText, Briefcase, Mic, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/landing/Logo";
import { Panel, Reveal, SampleTag, Section, SectionHeading, ease } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

type Topic = { icon: typeof Compass; label: string; q: string; a: string };

const topics: Topic[] = [
  {
    icon: Compass,
    label: "Career guidance",
    q: "Which direction should I focus on first?",
    a: "The mentor compares your Career Twin with the roles you are interested in and explains which path is the shorter step from where you are today, and why.",
  },
  {
    icon: FileText,
    label: "Resume assistance",
    q: "How can I make my project section stronger?",
    a: "It reads your actual resume and suggests specific rewrites: leading with what you built, naming the tools you used and stating the result, in the terms applicant-tracking systems look for.",
  },
  {
    icon: Briefcase,
    label: "Job recommendations",
    q: "Why was this job recommended to me?",
    a: "It walks through the match: which of your skills and experiences meet the requirements, what is missing, and whether the role is a strong fit or a stretch.",
  },
  {
    icon: Mic,
    label: "Interview preparation",
    q: "What should I expect in an interview for this role?",
    a: "It outlines the likely question areas for the role and offers to start a practice session in the Interview Arena based on the job description.",
  },
];

function useTypewriter(text: string, speed = 14) {
  // count of revealed characters, tied to the text it belongs to (resets without an effect)
  const [state, setState] = useState({ text, n: 0 });
  if (state.text !== text) setState({ text, n: 0 });

  useEffect(() => {
    const t = setInterval(() => {
      setState((s) => (s.n >= s.text.length ? s : { ...s, n: s.n + 2 }));
    }, speed);
    return () => clearInterval(t);
  }, [text, speed]);

  return state.text === text ? text.slice(0, state.n) : "";
}

/**
 * Placeholder for the 3D mentor character. No 3D asset exists in the project yet;
 * when a .glb is added under /public, render it here with @react-three/fiber.
 */
function MentorAvatar({ speaking }: { speaking: boolean }) {
  return (
    <div className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#2a1f5c] to-[#120d2a] ring-1 ring-iris-400/40">
      <Logo className="h-6 w-6" />
      {speaking && <span className="absolute inset-0 animate-ping rounded-full ring-1 ring-iris-400/40" />}
    </div>
  );
}

export function CareerMentor() {
  const [active, setActive] = useState(0);
  const topic = topics[active];
  const typed = useTypewriter(topic.a);
  const speaking = typed.length < topic.a.length;
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [typed]);

  return (
    <Section id="career-mentor">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="AI Career Mentor"
            title="Ask anything."
            accent="Get answers about you."
            body="The mentor knows your Career Twin, your saved jobs and your progress, so its advice is grounded in your actual qualifications rather than generic tips."
          />
          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-2" role="tablist" aria-label="Mentor topics">
              {topics.map((t, i) => {
                const Icon = t.icon;
                const on = i === active;
                return (
                  <li key={t.label}>
                    <button
                      role="tab"
                      aria-selected={on}
                      onClick={() => setActive(i)}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left transition",
                        on ? "border-iris-400/35 bg-iris-500/[0.07]" : "border-transparent hover:bg-white/[0.03]"
                      )}
                    >
                      <Icon className={cn("h-5 w-5 shrink-0", on ? "text-iris-300" : "text-white/40")} />
                      <span className={cn("font-medium", on ? "text-white" : "text-white/60")}>{t.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <Panel className="flex h-[520px] flex-col overflow-hidden">
            <div className="flex items-center gap-3 border-b border-white/[0.06] px-6 py-4">
              <MentorAvatar speaking={speaking} />
              <div className="flex-1">
                <p className="font-medium">CareerIQ Mentor</p>
                <p className="text-[13px] text-white/45">{speaking ? "Typing…" : "Knows your profile"}</p>
              </div>
              <SampleTag className="hidden sm:inline" />
            </div>

            <div ref={scroller} className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="space-y-5">
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease }}
                    className="ml-auto max-w-[80%] rounded-2xl rounded-br-md bg-iris-500/90 px-4 py-3 text-[15px] text-white"
                  >
                    {topic.q}
                  </motion.div>
                  <div className="flex max-w-[88%] gap-3">
                    <MentorAvatar speaking={false} />
                    <div className="rounded-2xl rounded-tl-md bg-white/[0.05] px-4 py-3 text-[15px] leading-relaxed text-white/85">
                      {typed}
                      {speaking && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse bg-iris-300" />}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="border-t border-white/[0.06] p-4">
              <div className="flex flex-wrap gap-2 pb-3">
                {topics
                  .filter((_, i) => i !== active)
                  .slice(0, 2)
                  .map((t) => (
                    <button
                      key={t.q}
                      onClick={() => setActive(topics.indexOf(t))}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-[13px] text-white/60 transition hover:border-iris-400/50 hover:text-white"
                    >
                      {t.q}
                    </button>
                  ))}
              </div>
              <div className="flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.02] py-2 pl-5 pr-2 text-[15px] text-white/35">
                <span className="flex-1">Ask about your career…</span>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-iris-400 text-[#120a2b]">
                  <Send className="h-4 w-4" />
                </span>
              </div>
            </div>
          </Panel>
        </Reveal>
      </div>
    </Section>
  );
}

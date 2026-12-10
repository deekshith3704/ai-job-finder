"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Brain, FileUp, Search, TrendingUp, FileText, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { Panel, Reveal, SampleTag, Section, SectionHeading, Skel, ease } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

const STEP_MS = 5200;

const steps = [
  {
    icon: FileUp,
    title: "Upload your resume",
    body: "Drop in a PDF or DOCX. Nothing to retype: your existing resume is the starting point.",
  },
  {
    icon: Brain,
    title: "AI understands your profile",
    body: "Skills, experience, projects and education are extracted into a structured profile you can edit.",
  },
  {
    icon: Search,
    title: "Discover matching jobs",
    body: "Openings from permitted sources are ranked by how well they fit you, with the reasons shown.",
  },
  {
    icon: TrendingUp,
    title: "Grow your career",
    body: "See which skills close the gap to the roles you want, then practise and track your progress.",
  },
];

export function HowItWorks() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [active, paused]);

  return (
    <Section id="how-it-works">
      <SectionHeading
        eyebrow="How it works"
        title="From resume to the right role,"
        accent="in four steps."
        body="CareerIQ turns the document you already have into a living career profile, then keeps working for you."
      />

      <div className="mt-16 grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        {/* Step list */}
        <Reveal>
          <ol className="relative" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {/* rail */}
            <span className="absolute bottom-6 left-[23px] top-6 w-px bg-white/10" aria-hidden />
            {steps.map((s, i) => {
              const on = i === active;
              const Icon = s.icon;
              return (
                <li key={s.title}>
                  <button
                    onClick={() => setActive(i)}
                    aria-current={on ? "step" : undefined}
                    className="group relative flex w-full gap-5 rounded-2xl py-5 pr-4 text-left"
                  >
                    <span
                      className={cn(
                        "relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border transition-colors duration-500",
                        on ? "border-iris-400/70 bg-[#1a1438] text-iris-300" : "border-white/10 bg-[#0b0916] text-white/45 group-hover:text-white/75"
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="pt-1">
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[12px] text-white/35">0{i + 1}</span>
                        <span
                          className={cn(
                            "font-[family-name:var(--font-display)] text-[20px] font-semibold transition-colors",
                            on ? "text-white" : "text-white/55 group-hover:text-white/80"
                          )}
                        >
                          {s.title}
                        </span>
                      </span>
                      <motion.span
                        initial={false}
                        animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                        transition={{ duration: 0.45, ease }}
                        className="block overflow-hidden"
                      >
                        <span className="mt-2 block max-w-[420px] text-[15px] leading-relaxed text-white/60">{s.body}</span>
                        <span className="mt-4 block h-[2px] w-full max-w-[420px] overflow-hidden rounded-full bg-white/10">
                          {on && (
                            <motion.span
                              key={`${active}-${paused}`}
                              className="block h-full bg-gradient-to-r from-iris-400 to-iris-300"
                              initial={{ width: "0%" }}
                              animate={{ width: paused ? "0%" : "100%" }}
                              transition={{ duration: paused ? 0 : STEP_MS / 1000, ease: "linear" }}
                            />
                          )}
                        </span>
                      </motion.span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </Reveal>

        {/* Live preview */}
        <Reveal delay={0.1}>
          <Panel className="relative min-h-[420px] overflow-hidden p-6 sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <SampleTag />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease }}
              >
                {active === 0 && <UploadPreview />}
                {active === 1 && <ProfilePreview />}
                {active === 2 && <MatchesPreview />}
                {active === 3 && <GrowPreview />}
              </motion.div>
            </AnimatePresence>
          </Panel>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------- step previews (placeholders only, no sample data) ---------- */

const label = "text-[13px] uppercase tracking-[0.16em] text-white/40";

function UploadPreview() {
  return (
    <div>
      <div className="grid place-items-center rounded-2xl border border-dashed border-iris-400/40 bg-iris-500/[0.04] px-6 py-10 text-center">
        <FileUp className="h-8 w-8 text-iris-300" />
        <p className="mt-3 text-[15px] text-white/80">Drop your resume here</p>
        <p className="mt-1 text-[13px] text-white/40">PDF or DOCX</p>
      </div>
      <div className="mt-5 flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-white/[0.06]">
          <FileText className="h-5 w-5 text-white/70" />
        </span>
        <div className="flex-1">
          <div className="flex justify-between text-[14px]">
            <span>your_resume.pdf</span>
            <span className="text-white/45">Uploading</span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full rounded-full bg-iris-400" initial={{ width: "8%" }} animate={{ width: "100%" }} transition={{ duration: 3.2, ease }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfilePreview() {
  const rows: [string, string][] = [
    ["Name", "52%"],
    ["Education", "64%"],
    ["Experience", "48%"],
    ["Technical skills", "70%"],
    ["Interests", "40%"],
  ];
  return (
    <div>
      <p className={label}>Extracted profile</p>
      <dl className="mt-4 divide-y divide-white/[0.06]">
        {rows.map(([k, w], i) => (
          <motion.div
            key={k}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 + i * 0.18, duration: 0.4 }}
            className="flex items-center justify-between gap-6 py-4"
          >
            <dt className="shrink-0 text-[14px] text-white/45">{k}</dt>
            <dd className="flex flex-1 items-center justify-end gap-2">
              <Skel w={w} />
              <Check className="h-4 w-4 shrink-0 text-emerald-300" />
            </dd>
          </motion.div>
        ))}
      </dl>
    </div>
  );
}

function MatchesPreview() {
  const rows = [0, 1, 2];
  return (
    <div className="space-y-3">
      <p className={label}>Ranked by fit</p>
      {rows.map((i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 + i * 0.15 }}
          className="flex items-center justify-between gap-6 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-4"
        >
          <div className="flex-1 space-y-2">
            <p className="text-[14px] text-white/70">Job title · Company</p>
            <Skel w="45%" h={6} />
          </div>
          <div className="h-1.5 w-28 overflow-hidden rounded-full bg-white/10">
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function GrowPreview() {
  const skills = [0, 1, 2];
  return (
    <div>
      <p className={label}>Your roadmap to your target role</p>
      <div className="mt-5 space-y-5">
        {skills.map((i) => (
          <div key={i}>
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-white/70">Skill to build</span>
              <Skel w="18%" h={6} />
            </div>
            <div className="relative mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            </div>
          </div>
        ))}
      </div>
      <div className="mt-7 space-y-2 rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
        <p className="text-[14px] text-white/65">Suggested next step</p>
        <Skel w="85%" h={6} />
        <Skel w="60%" h={6} />
      </div>
    </div>
  );
}

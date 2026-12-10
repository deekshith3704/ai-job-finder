"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, Check, ExternalLink, MapPin, Minus, X, Clock, Info } from "lucide-react";
import { useEffect, useState } from "react";
import { Panel, Reveal, SampleTag, Section, SectionHeading, Skel, SkelChip, ease } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

/* Placeholder slots only: the fit levels drive the illustrative bars, no real or invented jobs. */
const slots = [0, 1, 2];

export function JobMatching() {
  const [selected, setSelected] = useState(0);
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <Section id="features">
      <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
        <SectionHeading
          eyebrow="AI job matching"
          title="Ranked by fit,"
          accent="not by date."
          body="Every opening is compared with your skills, experience, education, projects and preferences. You always see why a job was recommended and what stands between you and it."
        />
        <Reveal className="hidden lg:block">
          <SampleTag />
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-14">
        <Panel className="grid grid-cols-1 overflow-hidden lg:grid-cols-[380px_minmax(0,1fr)]">
          <div className="min-w-0 border-b border-white/[0.06] lg:border-b-0 lg:border-r">
            <div className="flex items-center justify-between px-5 py-4 text-[13px] text-white/45">
              <span>Recommended for you</span>
              <span>Sorted by match</span>
            </div>
            <ul className="flex gap-3 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1.5 lg:overflow-visible">
              {slots.map((i) => (
                <li key={i} className="min-w-[260px] lg:min-w-0">
                  <JobRow active={i === selected} onSelect={() => setSelected(i)} />
                </li>
              ))}
            </ul>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selected}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.4, ease }}
              className="min-w-0 p-6 sm:p-8"
            >
              <MatchExplanation onDetails={() => setDetailsOpen(true)} />
            </motion.div>
          </AnimatePresence>
        </Panel>
      </Reveal>

      <JobDetailsDrawer open={detailsOpen} onClose={() => setDetailsOpen(false)} />
    </Section>
  );
}

function FitBar() {
  return <div className="mt-1.5 h-1.5 w-16 rounded-full bg-white/10" />;
}

function JobRow({ active, onSelect }: { active: boolean; onSelect: () => void }) {
  return (
    <button
      onClick={onSelect}
      aria-pressed={active}
      className={cn(
        "w-full rounded-2xl border p-4 text-left transition",
        active ? "border-iris-400/40 bg-iris-500/[0.08]" : "border-transparent hover:bg-white/[0.03]"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-medium text-white/85">Job title</p>
          <p className="mt-0.5 text-[14px] text-white/45">Company</p>
        </div>
        <FitBar />
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-white/40">
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" />
          Location · Work mode
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Briefcase className="h-3.5 w-3.5" />
          Experience
        </span>
      </div>
    </button>
  );
}

function MatchRing() {
  const r = 34;
  return (
    <div className="relative h-[84px] w-[84px] shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[12px] text-white/50">Match</span>
    </div>
  );
}

function MatchExplanation({ onDetails }: { onDetails: () => void }) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-5">
        <MatchRing />
        <div className="min-w-[200px] flex-1">
          <p className="text-[13px] uppercase tracking-[0.16em] text-white/40">Overall match</p>
          <h3 className="mt-1 font-[family-name:var(--font-display)] text-[24px] font-semibold leading-tight">Job title</h3>
          <p className="text-white/50">Company · Location</p>
        </div>
        <button
          onClick={onDetails}
          className="w-full rounded-full border border-white/20 px-5 py-2.5 text-[14px] font-medium transition hover:border-iris-400/60 hover:bg-iris-500/10 sm:w-auto"
        >
          View job details
        </button>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 text-[14px] font-medium text-white/80">
            <Check className="h-4 w-4 text-emerald-300" /> Matching skills
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[64, 52, 44, 76].map((w, i) => (
              <SkelChip key={i} tone="match" w={w} />
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-[14px] font-medium text-white/80">
            <Minus className="h-4 w-4 text-amber-300" /> Missing skills
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[70, 54].map((w, i) => (
              <SkelChip key={i} tone="gap" w={w} />
            ))}
          </div>
        </div>
        <div>
          <p className="text-[14px] font-medium text-white/80">Requirements you meet</p>
          <ul className="mt-4 space-y-3.5">
            {["80%", "65%", "72%"].map((w, i) => (
              <li key={i} className="flex items-center gap-2.5">
                <Check className="h-4 w-4 shrink-0 text-emerald-300" />
                <Skel w={w} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-iris-400/15 bg-iris-500/[0.05] p-5">
        <p className="flex items-center gap-2 text-[14px] font-medium text-iris-200">
          <Info className="h-4 w-4" />
          Why this job matches
        </p>
        <p className="mt-2 text-[15px] leading-relaxed text-white/60">
          A plain-language explanation of how your skills, projects and experience line up with the role, and what is missing.
        </p>
      </div>
    </div>
  );
}

function JobDetailsDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button aria-label="Close job details" onClick={onClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Job details"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease }}
            className="absolute right-0 top-0 h-full w-full max-w-[520px] overflow-y-auto border-l border-white/10 bg-[#0b0916] p-7 sm:p-9"
          >
            <div className="flex items-start justify-between gap-4">
              <SampleTag />
              <button onClick={onClose} aria-label="Close" className="rounded-full p-2 text-white/60 hover:bg-white/10 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <h3 className="mt-6 font-[family-name:var(--font-display)] text-[28px] font-semibold leading-tight">Job title</h3>
            <p className="mt-1 text-white/50">Company</p>

            <dl className="mt-7 grid grid-cols-2 gap-4 text-[14px]">
              {["Location", "Employment type", "Experience", "Salary, if listed"].map((k) => (
                <div key={k} className="rounded-xl border border-white/[0.07] p-3.5">
                  <dt className="text-white/40">{k}</dt>
                  <dd className="mt-2.5">
                    <Skel w="70%" h={7} />
                  </dd>
                </div>
              ))}
            </dl>

            <h4 className="mt-8 font-medium">Responsibilities</h4>
            <ul className="mt-4 space-y-3">
              {["85%", "70%", "78%"].map((w, i) => (
                <li key={i} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-iris-400" />
                  <Skel w={w} />
                </li>
              ))}
            </ul>

            <h4 className="mt-8 font-medium">Required skills</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              {[60, 48, 72].map((w, i) => (
                <SkelChip key={i} tone="match" w={w} />
              ))}
              {[56, 64].map((w, i) => (
                <SkelChip key={`g${i}`} tone="gap" w={w} />
              ))}
            </div>

            <div className="mt-8 rounded-2xl border border-iris-400/15 bg-iris-500/[0.05] p-5 text-[15px] leading-relaxed text-white/60">
              <p className="mb-1 font-medium text-iris-200">AI match explanation</p>
              Why the role fits your profile, which requirements you meet and which skills to build.
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/[0.07] pt-6 text-[13px] text-white/45">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                Original source and posting date
              </span>
              <span className="inline-flex items-center gap-1.5 text-white/60">
                Apply on employer site <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

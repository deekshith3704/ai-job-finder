"use client";

import { AlertTriangle, ArrowRight, Check, FileText, FileUp, PenLine, Sparkles, Target, Download, LayoutTemplate } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type DragEvent } from "react";
import { Panel, Reveal, SampleTag, Section, SectionHeading, Skel, SkelChip } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

const ACCEPT = ".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export function ResumeLab() {
  return (
    <Section id="resume-lab">
      <div className="grid gap-10 lg:grid-cols-[1fr_440px] lg:items-end">
        <SectionHeading
          eyebrow="Resume Intelligence Lab"
          title="A resume that reads well"
          accent="to people and to ATS."
          body="Upload what you have. CareerIQ checks it the way applicant-tracking systems and recruiters read it, then helps you fix what matters for the roles you want."
        />
        <Reveal delay={0.1}>
          <ResumeDropzone />
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-14">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <AnnotatedResume />
          <AnalysisPanel />
        </div>
      </Reveal>

      {/* optimisation features as a quiet inline row rather than more cards */}
      <Reveal delay={0.1} className="mt-10 grid gap-x-10 gap-y-6 border-t border-white/[0.06] pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: Target, t: "Job-specific versions", d: "Tailor a copy of your resume to one posting's requirements." },
          { icon: PenLine, t: "Stronger descriptions", d: "Rewrite project and experience bullets around impact." },
          { icon: LayoutTemplate, t: "Resume builder", d: "Start from scratch with ATS-friendly layouts." },
          { icon: Download, t: "Edit and export", d: "Keep versions, then download as PDF or DOCX." },
        ].map(({ icon: Icon, t, d }) => (
          <div key={t} className="flex gap-4">
            <Icon className="mt-0.5 h-5 w-5 shrink-0 text-iris-300" />
            <div>
              <p className="font-medium">{t}</p>
              <p className="mt-1 text-[14px] leading-relaxed text-white/50">{d}</p>
            </div>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}

/** Real file picker / drop target. The file stays in the browser; analysis needs an account. */
function ResumeDropzone() {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);

  const take = (f?: File) => {
    if (!f) return;
    const ok = /\.(pdf|docx)$/i.test(f.name);
    setError(ok ? "" : "Please choose a PDF or DOCX file.");
    setFile(ok ? f : null);
  };

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    take(e.dataTransfer.files[0]);
  };

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={onDrop}
      className={cn(
        "rounded-2xl border border-dashed p-5 transition-colors",
        over ? "border-iris-300 bg-iris-500/10" : "border-white/15 bg-white/[0.02]"
      )}
    >
      <input ref={input} type="file" accept={ACCEPT} className="hidden" onChange={(e) => take(e.target.files?.[0])} />
      {!file ? (
        <button onClick={() => input.current?.click()} className="flex w-full items-center gap-4 text-left">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-iris-500/15 text-iris-300">
            <FileUp className="h-5 w-5" />
          </span>
          <span>
            <span className="block font-medium">Drop your resume or browse</span>
            <span className="block text-[13px] text-white/45">PDF or DOCX</span>
            {error && <span className="mt-1 block text-[13px] text-amber-300">{error}</span>}
          </span>
        </button>
      ) : (
        <div className="flex flex-wrap items-center gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/[0.06]">
            <FileText className="h-5 w-5 text-white/75" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-medium">{file.name}</p>
            <button onClick={() => setFile(null)} className="text-[13px] text-white/45 underline-offset-2 hover:underline">
              Choose another file
            </button>
          </div>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-full bg-iris-400 px-4 py-2 text-[14px] font-semibold text-[#120a2b] hover:bg-iris-300"
          >
            Analyze free <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </div>
  );
}

/** Numbered markers on the document correspond to findings in the analysis panel. */
function Marker({ n, tone = "gap" }: { n: number; tone?: "gap" | "ok" }) {
  return (
    <span
      className={cn(
        "absolute -left-3 grid h-6 w-6 place-items-center rounded-full text-[11px] font-semibold ring-4 ring-[#0c0a1a]",
        tone === "gap" ? "bg-amber-300 text-black" : "bg-emerald-300 text-black"
      )}
    >
      {n}
    </span>
  );
}

function AnnotatedResume() {
  return (
    <Panel className="relative overflow-hidden p-6 sm:p-8">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-[13px] text-white/45">your_resume.pdf</span>
        <SampleTag />
      </div>
      <div className="rounded-xl bg-[#141127] p-6 sm:p-8">
        <p className="font-[family-name:var(--font-display)] text-[22px] font-semibold text-white/80">Your Name</p>
        <Skel w="60%" h={6} className="mt-3" />

        <div className="relative mt-6 rounded-lg border border-dashed border-amber-300/40 p-3">
          <Marker n={1} />
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/40">Summary</p>
          <p className="mt-2 text-[13px] italic text-white/40">Missing section flagged</p>
        </div>

        <div className="relative mt-5 p-3">
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/40">Projects</p>
          <Skel w="55%" h={9} className="mt-3 bg-white/[0.14]" />
          <div className="relative mt-3 rounded-lg border border-dashed border-amber-300/40 p-2.5">
            <Marker n={2} />
            <Skel w="80%" h={6} />
          </div>
          <div className="mt-3 space-y-2">
            <Skel w="88%" h={6} />
            <Skel w="72%" h={6} />
          </div>
        </div>

        <div className="relative mt-3 p-3">
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/40">Experience</p>
          <Skel w="45%" h={9} className="mt-3 bg-white/[0.14]" />
          <div className="mt-3 space-y-2">
            <Skel w="92%" h={6} />
            <Skel w="64%" h={6} />
          </div>
        </div>

        <div className="relative mt-3 rounded-lg border border-dashed border-emerald-300/40 p-3">
          <Marker n={3} tone="ok" />
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/40">Skills</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {[48, 36, 52, 30, 44].map((w, i) => <Skel key={i} w={`${w}px`} h={6} />)}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function AnalysisPanel() {
  return (
    <Panel className="divide-y divide-white/[0.06]">
      <div className="p-6 sm:p-7">
        <p className="text-[13px] uppercase tracking-[0.16em] text-white/40">ATS compatibility</p>
        <p className="mt-2 text-[15px] text-white/60">A score for how reliably applicant-tracking systems can read your resume, with each issue listed.</p>
        <div className="mt-4 h-2 rounded-full bg-white/10" />
        <ul className="mt-4 space-y-2.5 text-[14px] text-white/70">
          <li className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-emerald-300" />Layout and formatting checks</li>
          <li className="flex items-center gap-2.5"><AlertTriangle className="h-4 w-4 shrink-0 text-amber-300" />Missing sections <span className="text-white/35">(1)</span></li>
          <li className="flex items-center gap-2.5"><AlertTriangle className="h-4 w-4 shrink-0 text-amber-300" />Bullets without outcomes <span className="text-white/35">(2)</span></li>
        </ul>
      </div>

      <div className="p-6 sm:p-7">
        <p className="text-[13px] uppercase tracking-[0.16em] text-white/40">Skills extracted <span className="text-white/30">(3)</span></p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[56, 44, 60, 40, 52].map((w, i) => <SkelChip key={i} w={w} />)}
          <SkelChip tone="match" w={88} />
        </div>
      </div>

      <div className="p-6 sm:p-7">
        <p className="text-[13px] uppercase tracking-[0.16em] text-white/40">Suggested rewrite <span className="text-white/30">(2)</span></p>
        <p className="mt-3 text-[13px] text-white/40">Before</p>
        <Skel w="70%" h={6} className="mt-2" />
        <p className="mt-4 text-[13px] text-white/40">After: leads with what you built and the result</p>
        <div className="mt-2 space-y-2">
          <Skel w="95%" h={6} className="bg-iris-400/30" />
          <Skel w="78%" h={6} className="bg-iris-400/30" />
        </div>
      </div>

      <div className="p-6 sm:p-7">
        <p className="flex items-center gap-2 text-[13px] uppercase tracking-[0.16em] text-iris-300">
          <Sparkles className="h-3.5 w-3.5" /> AI-drafted summary <span className="text-white/30">(1)</span>
        </p>
        <div className="mt-3 space-y-2">
          <Skel w="100%" h={6} />
          <Skel w="92%" h={6} />
          <Skel w="64%" h={6} />
        </div>
      </div>
    </Panel>
  );
}

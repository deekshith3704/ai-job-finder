"use client";

import { Check, FileText, FileUp, FolderOpen, GitCompareArrows, Plus, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { Button, Card, EmptyState, Field, Input, PageHeader, Textarea } from "../ui";
import { ResumeBuilder } from "./ResumeBuilder";

/* ---------------- My Career Profile ---------------- */

const PROFILE_KEY = "careeriq.profile";

type Profile = {
  name: string;
  email: string;
  phone: string;
  location: string;
  headline: string;
  education: string;
  experience: string;
  projects: string;
  technical: string[];
  soft: string[];
  certifications: string;
  achievements: string;
  interests: string;
};

const emptyProfile: Profile = {
  name: "",
  email: "",
  phone: "",
  location: "",
  headline: "",
  education: "",
  experience: "",
  projects: "",
  technical: [],
  soft: [],
  certifications: "",
  achievements: "",
  interests: "",
};

function TagInput({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder: string }) {
  const [draft, setDraft] = useState("");
  const add = () => {
    const t = draft.trim();
    if (t && !value.includes(t)) onChange([...value, t]);
    setDraft("");
  };
  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add();
    }
  };
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2 focus-within:border-iris-400/70">
      <div className="flex flex-wrap gap-2">
        {value.map((t) => (
          <span key={t} className="inline-flex items-center gap-1.5 rounded-full border border-iris-400/30 bg-iris-500/10 px-3 py-1 text-[13px]">
            {t}
            <button type="button" aria-label={`Remove ${t}`} onClick={() => onChange(value.filter((x) => x !== t))} className="text-white/50 hover:text-white">
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKey}
          onBlur={add}
          placeholder={value.length ? "" : placeholder}
          className="min-w-[160px] flex-1 bg-transparent px-2 py-1.5 text-[15px] outline-none placeholder:text-white/30"
        />
      </div>
    </div>
  );
}

export function ProfilePage() {
  const [p, setP] = useState<Profile>(emptyProfile);
  const [saved, setSaved] = useState(false);
  const loaded = useRef(false);

  // the profile is kept in this browser until accounts are connected
  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    const raw = localStorage.getItem(PROFILE_KEY);
    if (raw) {
      try {
        const parsed = { ...emptyProfile, ...JSON.parse(raw) };
        queueMicrotask(() => setP(parsed));
      } catch {}
    }
  }, []);

  const set = <K extends keyof Profile>(k: K, v: Profile[K]) => {
    setSaved(false);
    setP((x) => ({ ...x, [k]: v }));
  };
  const save = () => {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
    setSaved(true);
  };

  const sections: { key: keyof Profile; label: string; placeholder: string }[] = [
    { key: "education", label: "Education & qualifications", placeholder: "Degree, institution, years, grades" },
    { key: "experience", label: "Work experience", placeholder: "Role, organisation, dates, what you did" },
    { key: "projects", label: "Projects", placeholder: "Project name, tools used, what it does, results" },
    { key: "certifications", label: "Certifications", placeholder: "Certification, issuer, year" },
    { key: "achievements", label: "Achievements", placeholder: "Awards, rankings, recognitions" },
    { key: "interests", label: "Professional interests", placeholder: "Fields and roles you're interested in" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Career Profile"
        description="Your structured professional profile. Upload a resume to fill it automatically, or add details yourself."
        actions={
          <>
            <Link href="/app/resume-lab">
              <Button variant="secondary"><FileUp className="h-4 w-4" />Import from resume</Button>
            </Link>
            <Button onClick={save}>{saved ? <><Check className="h-4 w-4" />Saved</> : "Save changes"}</Button>
          </>
        }
      />

      <Card title="Personal & contact">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Full name"><Input value={p.name} onChange={(e) => set("name", e.target.value)} placeholder="Your full name" /></Field>
          <Field label="Email"><Input type="email" value={p.email} onChange={(e) => set("email", e.target.value)} placeholder="you@email.com" /></Field>
          <Field label="Phone"><Input type="tel" value={p.phone} onChange={(e) => set("phone", e.target.value)} placeholder="Phone number" /></Field>
          <Field label="Location"><Input value={p.location} onChange={(e) => set("location", e.target.value)} placeholder="City, country" /></Field>
          <div className="md:col-span-2">
            <Field label="Professional headline"><Input value={p.headline} onChange={(e) => set("headline", e.target.value)} placeholder="A one-line summary of who you are professionally" /></Field>
          </div>
        </div>
      </Card>

      <Card title="Skills">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Technical skills" hint="Press Enter after each skill.">
            <TagInput value={p.technical} onChange={(v) => set("technical", v)} placeholder="Add a technical skill" />
          </Field>
          <Field label="Soft skills" hint="Press Enter after each skill.">
            <TagInput value={p.soft} onChange={(v) => set("soft", v)} placeholder="Add a soft skill" />
          </Field>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {sections.map((s) => (
          <Card key={s.key} title={s.label}>
            <Textarea value={p[s.key] as string} onChange={(e) => set(s.key, e.target.value as never)} placeholder={s.placeholder} aria-label={s.label} />
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------------- AI Career Twin ---------------- */

function EmptyRadar() {
  const n = 6, c = 130, R = 96;
  const pt = (i: number, v: number) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    return [c + Math.cos(a) * R * v, c + Math.sin(a) * R * v];
  };
  const ring = (v: number) => Array.from({ length: n }, (_, i) => pt(i, v).join(",")).join(" ");
  return (
    <svg viewBox="0 0 260 260" className="mx-auto w-full max-w-[260px]" aria-hidden>
      {[0.25, 0.5, 0.75, 1].map((r) => <polygon key={r} points={ring(r)} fill="none" stroke="rgba(255,255,255,0.08)" />)}
      {Array.from({ length: n }, (_, i) => {
        const [x, y] = pt(i, 1);
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="rgba(255,255,255,0.07)" />;
      })}
    </svg>
  );
}

export function CareerTwinPage() {
  const blocks = [
    { title: "Professional strengths", body: "What you do best, drawn from your experience and projects." },
    { title: "Missing skills", body: "Gaps between your profile and the roles you want." },
    { title: "Preferred & suitable roles", body: "Roles you've chosen plus roles your profile fits." },
    { title: "Long-term career goals", body: "Where you want to be, and the path toward it." },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="AI Career Twin" description="A living model of your professional identity. It updates whenever your profile changes and powers every recommendation." />
      <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <Card title="Skills & experience overview">
          <EmptyRadar />
          <p className="mt-3 text-center text-[14px] text-white/50">Your skill profile is plotted here once your Career Twin is built.</p>
        </Card>
        <Card>
          <EmptyState
            icon={Sparkles}
            title="Your Career Twin hasn't been built yet"
            body="Upload your resume or complete your profile. CareerIQ will analyse your skills, education, experience, projects and interests to create it."
            action={{ label: "Upload resume", href: "/app/resume-lab" }}
          />
        </Card>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {blocks.map((b) => (
          <Card key={b.title} title={b.title}>
            <p className="text-[14px] leading-relaxed text-white/50">{b.body}</p>
            <p className="mt-4 text-[13px] text-white/30">Not available yet</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Resume Intelligence Lab ---------------- */

const tabs = ["Analysis", "Job-specific versions", "Resume builder", "My resumes"] as const;

export function ResumeLabPage() {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [over, setOver] = useState(false);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Analysis");

  const take = (f?: File) => {
    if (!f) return;
    const ok = /\.(pdf|docx)$/i.test(f.name);
    setError(ok ? "" : "Please choose a PDF or DOCX file.");
    setFile(ok ? f : null);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Resume Intelligence Lab" description="Upload, analyse, improve and tailor your resume for the roles you want." />

      <div
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); }}
        className={cn("rounded-[20px] border border-dashed p-8 text-center transition-colors", over ? "border-iris-300 bg-iris-500/10" : "border-white/15 bg-[#0c0a1a]")}
      >
        <input ref={input} type="file" accept=".pdf,.docx" className="hidden" onChange={(e) => take(e.target.files?.[0])} />
        {!file ? (
          <>
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-iris-500/15 text-iris-300"><FileUp className="h-6 w-6" /></span>
            <p className="mt-4 text-[17px] font-medium">Drop your resume here</p>
            <p className="mt-1 text-[14px] text-white/45">PDF or DOCX</p>
            <Button className="mt-5" onClick={() => input.current?.click()}>Browse files</Button>
            {error && <p className="mt-3 text-[13px] text-rose-300">{error}</p>}
          </>
        ) : (
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/[0.06]"><FileText className="h-5 w-5" /></span>
            <div className="text-left">
              <p className="font-medium">{file.name}</p>
              <p className="text-[13px] text-white/45">{(file.size / 1024).toFixed(0)} KB · ready to analyse</p>
            </div>
            <Button variant="secondary" onClick={() => setFile(null)}>Remove</Button>
          </div>
        )}
      </div>

      <div className="no-scrollbar flex gap-2 overflow-x-auto" role="tablist">
        {tabs.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className={cn("shrink-0 rounded-full px-4 py-2 text-[14px] transition", tab === t ? "bg-iris-500/15 text-white ring-1 ring-iris-400/40" : "text-white/55 hover:text-white")}>
            {t}
          </button>
        ))}
      </div>

      <Card>
        {tab === "Analysis" && <EmptyState icon={FileText} title="No analysis yet" body="After upload you'll see ATS compatibility, extracted skills, missing information, stronger descriptions and a suggested professional summary." />}
        {tab === "Job-specific versions" && <EmptyState icon={GitCompareArrows} title="No tailored versions" body="Create a copy of your resume tailored to one job's requirements and keep it alongside your main resume." />}
        {tab === "Resume builder" && <ResumeBuilder />}
        {tab === "My resumes" && <EmptyState icon={FolderOpen} title="No resumes saved" body="Resumes you upload or build are listed here, ready to edit and download as PDF or DOCX." />}
      </Card>
    </div>
  );
}

export function AddButton({ label, onClick }: { label: string; onClick: () => void }) {
  return <Button onClick={onClick}><Plus className="h-4 w-4" />{label}</Button>;
}

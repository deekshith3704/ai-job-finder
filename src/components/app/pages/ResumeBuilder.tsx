"use client";

import { ArrowLeft, ArrowRight, Check, Download, Plus, RotateCcw, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { Button, Field, Input, Textarea } from "../ui";

/* ---------------- data model (filled only by the user) ---------------- */

type Experience = { role: string; org: string; start: string; end: string; bullets: string };
type Education = { degree: string; school: string; start: string; end: string; details: string };
type Project = { name: string; tools: string; description: string };
type Certification = { name: string; issuer: string; year: string };

type Resume = {
  name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  links: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  projects: Project[];
  skills: string[];
  certifications: Certification[];
};

const empty: Resume = {
  name: "",
  headline: "",
  email: "",
  phone: "",
  location: "",
  links: "",
  summary: "",
  experience: [],
  education: [],
  projects: [],
  skills: [],
  certifications: [],
};

const blank = {
  experience: { role: "", org: "", start: "", end: "", bullets: "" } as Experience,
  education: { degree: "", school: "", start: "", end: "", details: "" } as Education,
  projects: { name: "", tools: "", description: "" } as Project,
  certifications: { name: "", issuer: "", year: "" } as Certification,
};

const STORAGE_KEY = "careeriq.resume-builder";
const steps = ["Personal", "Summary", "Experience", "Education", "Projects", "Skills", "Certifications"] as const;
type Step = (typeof steps)[number];

/* ---------------- small helpers ---------------- */

type ListKey = "experience" | "education" | "projects" | "certifications";

function ListEditor<K extends ListKey>({
  label,
  items,
  onAdd,
  onRemove,
  render,
}: {
  label: string;
  items: Resume[K];
  onAdd: () => void;
  onRemove: (i: number) => void;
  render: (i: number) => React.ReactNode;
}) {
  return (
    <div className="space-y-4">
      {items.length === 0 && <p className="rounded-xl border border-dashed border-white/10 py-6 text-center text-[14px] text-white/40">No {label.toLowerCase()} added yet.</p>}
      {items.map((_, i) => (
        <div key={i} className="rounded-2xl border border-white/[0.08] p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[13px] text-white/45">
              {label} {i + 1}
            </span>
            <button type="button" onClick={() => onRemove(i)} aria-label={`Remove ${label.toLowerCase()} ${i + 1}`} className="text-white/40 hover:text-rose-300">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
          {render(i)}
        </div>
      ))}
      <Button type="button" variant="secondary" onClick={onAdd}>
        <Plus className="h-4 w-4" />
        Add {label.toLowerCase()}
      </Button>
    </div>
  );
}

function SkillsEditor({ value, onChange }: { value: string[]; onChange: (v: string[]) => void }) {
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
    <Field label="Skills" hint="Press Enter after each skill. Use the exact names employers use.">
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
            placeholder={value.length ? "" : "Add a skill"}
            className="min-w-[160px] flex-1 bg-transparent px-2 py-1.5 text-[15px] outline-none placeholder:text-white/30"
          />
        </div>
      </div>
    </Field>
  );
}

const dates = (a: string, b: string) => [a, b].filter(Boolean).join(" – ");
const lines = (s: string) => s.split("\n").map((l) => l.replace(/^[-•*]\s*/, "").trim()).filter(Boolean);

/* ---------------- printable preview ---------------- */

function H({ children }: { children: React.ReactNode }) {
  return <h3 className="mb-2 mt-5 border-b border-neutral-300 pb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-neutral-800">{children}</h3>;
}

function Preview({ r }: { r: Resume }) {
  const contact = [r.email, r.phone, r.location, r.links].filter(Boolean);
  const isEmpty = !r.name && !r.summary && !r.experience.length && !r.education.length && !r.projects.length && !r.skills.length && !r.certifications.length;

  return (
    <div id="resume-print" className="mx-auto aspect-[210/297] w-full max-w-[640px] overflow-hidden rounded-md bg-white p-[7%] font-sans text-[11px] leading-[1.5] text-neutral-800 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]">
      {isEmpty ? (
        <div className="grid h-full place-items-center text-center text-[13px] text-neutral-400">Your resume preview appears here as you type.</div>
      ) : (
        <>
          {r.name && <h2 className="text-[22px] font-bold leading-tight text-neutral-900">{r.name}</h2>}
          {r.headline && <p className="mt-0.5 text-[12px] text-neutral-600">{r.headline}</p>}
          {contact.length > 0 && <p className="mt-1.5 text-[10.5px] text-neutral-500">{contact.join("  ·  ")}</p>}

          {r.summary && (
            <>
              <H>Summary</H>
              <p>{r.summary}</p>
            </>
          )}

          {r.experience.length > 0 && (
            <>
              <H>Experience</H>
              <div className="space-y-3">
                {r.experience.map((e, i) => (
                  <div key={i}>
                    <div className="flex justify-between gap-3">
                      <p className="font-semibold text-neutral-900">{[e.role, e.org].filter(Boolean).join(", ")}</p>
                      <p className="shrink-0 text-neutral-500">{dates(e.start, e.end)}</p>
                    </div>
                    {lines(e.bullets).length > 0 && (
                      <ul className="mt-1 list-disc space-y-0.5 pl-4">
                        {lines(e.bullets).map((b, j) => <li key={j}>{b}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}

          {r.education.length > 0 && (
            <>
              <H>Education</H>
              <div className="space-y-2">
                {r.education.map((e, i) => (
                  <div key={i}>
                    <div className="flex justify-between gap-3">
                      <p className="font-semibold text-neutral-900">{[e.degree, e.school].filter(Boolean).join(", ")}</p>
                      <p className="shrink-0 text-neutral-500">{dates(e.start, e.end)}</p>
                    </div>
                    {e.details && <p>{e.details}</p>}
                  </div>
                ))}
              </div>
            </>
          )}

          {r.projects.length > 0 && (
            <>
              <H>Projects</H>
              <div className="space-y-2">
                {r.projects.map((p, i) => (
                  <div key={i}>
                    <p className="font-semibold text-neutral-900">
                      {p.name}
                      {p.tools && <span className="font-normal text-neutral-500"> · {p.tools}</span>}
                    </p>
                    {p.description && <p>{p.description}</p>}
                  </div>
                ))}
              </div>
            </>
          )}

          {r.skills.length > 0 && (
            <>
              <H>Skills</H>
              <p>{r.skills.join(", ")}</p>
            </>
          )}

          {r.certifications.length > 0 && (
            <>
              <H>Certifications</H>
              <ul className="space-y-0.5">
                {r.certifications.map((c, i) => (
                  <li key={i}>{[c.name, c.issuer, c.year].filter(Boolean).join(" · ")}</li>
                ))}
              </ul>
            </>
          )}
        </>
      )}
    </div>
  );
}

/* ---------------- builder ---------------- */

export function ResumeBuilder() {
  const [r, setR] = useState<Resume>(empty);
  const [step, setStep] = useState<Step>("Personal");
  const [savedAt, setSavedAt] = useState(false);
  const loaded = useRef(false);

  // restore a draft kept in this browser
  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = { ...empty, ...JSON.parse(raw) } as Resume;
        queueMicrotask(() => setR(parsed));
      } catch {}
    }
  }, []);

  const update = (next: Resume) => {
    setR(next);
    setSavedAt(false);
  };
  const set = <K extends keyof Resume>(k: K, v: Resume[K]) => update({ ...r, [k]: v });
  const setItem = <K extends ListKey>(k: K, i: number, patch: Partial<Resume[K][number]>) =>
    set(k, r[k].map((x, j) => (j === i ? { ...x, ...patch } : x)) as Resume[K]);
  const addItem = <K extends ListKey>(k: K) => set(k, [...r[k], { ...blank[k] }] as Resume[K]);
  const removeItem = <K extends ListKey>(k: K, i: number) => set(k, r[k].filter((_, j) => j !== i) as Resume[K]);

  const save = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(r));
    setSavedAt(true);
  };
  const reset = () => {
    if (!window.confirm("Clear this resume draft? This can't be undone.")) return;
    localStorage.removeItem(STORAGE_KEY);
    setR(empty);
    setStep("Personal");
  };
  const download = () => {
    save();
    window.print();
  };

  const idx = steps.indexOf(step);

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_minmax(0,560px)]">
      {/* Editor */}
      <div className="min-w-0">
        <ol className="no-scrollbar flex gap-2 overflow-x-auto pb-1" aria-label="Builder steps">
          {steps.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => setStep(s)}
                aria-current={s === step ? "step" : undefined}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full px-3.5 py-2 text-[13px] transition",
                  s === step ? "bg-iris-500/15 text-white ring-1 ring-iris-400/40" : "text-white/55 hover:text-white"
                )}
              >
                <span className={cn("grid h-5 w-5 place-items-center rounded-full text-[11px]", i < idx ? "bg-iris-400 text-[#120a2b]" : "bg-white/10")}>
                  {i < idx ? <Check className="h-3 w-3" /> : i + 1}
                </span>
                {s}
              </button>
            </li>
          ))}
        </ol>

        <div className="mt-5 space-y-4">
          {step === "Personal" && (
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full name"><Input value={r.name} onChange={(e) => set("name", e.target.value)} /></Field>
              <Field label="Professional headline"><Input value={r.headline} onChange={(e) => set("headline", e.target.value)} placeholder="Your target role or specialty" /></Field>
              <Field label="Email"><Input type="email" value={r.email} onChange={(e) => set("email", e.target.value)} /></Field>
              <Field label="Phone"><Input type="tel" value={r.phone} onChange={(e) => set("phone", e.target.value)} /></Field>
              <Field label="Location"><Input value={r.location} onChange={(e) => set("location", e.target.value)} placeholder="City, country" /></Field>
              <Field label="Links"><Input value={r.links} onChange={(e) => set("links", e.target.value)} placeholder="Portfolio, LinkedIn or GitHub" /></Field>
            </div>
          )}

          {step === "Summary" && (
            <Field label="Professional summary" hint="2–3 sentences: who you are, your strongest skills and the role you're aiming for.">
              <Textarea value={r.summary} onChange={(e) => set("summary", e.target.value)} className="min-h-[160px]" />
            </Field>
          )}

          {step === "Experience" && (
            <ListEditor<"experience">
              label="Experience"
              items={r.experience}
              onAdd={() => addItem("experience")}
              onRemove={(i) => removeItem("experience", i)}
              render={(i) => {
                const e = r.experience[i];
                return (
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Role"><Input value={e.role} onChange={(ev) => setItem("experience", i, { role: ev.target.value })} /></Field>
                    <Field label="Organisation"><Input value={e.org} onChange={(ev) => setItem("experience", i, { org: ev.target.value })} /></Field>
                    <Field label="Start"><Input value={e.start} onChange={(ev) => setItem("experience", i, { start: ev.target.value })} placeholder="Month Year" /></Field>
                    <Field label="End"><Input value={e.end} onChange={(ev) => setItem("experience", i, { end: ev.target.value })} placeholder="Month Year or Present" /></Field>
                    <div className="md:col-span-2">
                      <Field label="What you did" hint="One point per line. Lead with what you built or achieved and the result.">
                        <Textarea value={e.bullets} onChange={(ev) => setItem("experience", i, { bullets: ev.target.value })} />
                      </Field>
                    </div>
                  </div>
                );
              }}
            />
          )}

          {step === "Education" && (
            <ListEditor<"education">
              label="Education"
              items={r.education}
              onAdd={() => addItem("education")}
              onRemove={(i) => removeItem("education", i)}
              render={(i) => {
                const e = r.education[i];
                return (
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Degree or qualification"><Input value={e.degree} onChange={(ev) => setItem("education", i, { degree: ev.target.value })} /></Field>
                    <Field label="Institution"><Input value={e.school} onChange={(ev) => setItem("education", i, { school: ev.target.value })} /></Field>
                    <Field label="Start"><Input value={e.start} onChange={(ev) => setItem("education", i, { start: ev.target.value })} placeholder="Year" /></Field>
                    <Field label="End"><Input value={e.end} onChange={(ev) => setItem("education", i, { end: ev.target.value })} placeholder="Year or Expected" /></Field>
                    <div className="md:col-span-2">
                      <Field label="Details" hint="Optional: grade, honours or relevant coursework."><Input value={e.details} onChange={(ev) => setItem("education", i, { details: ev.target.value })} /></Field>
                    </div>
                  </div>
                );
              }}
            />
          )}

          {step === "Projects" && (
            <ListEditor<"projects">
              label="Project"
              items={r.projects}
              onAdd={() => addItem("projects")}
              onRemove={(i) => removeItem("projects", i)}
              render={(i) => {
                const p = r.projects[i];
                return (
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field label="Project name"><Input value={p.name} onChange={(ev) => setItem("projects", i, { name: ev.target.value })} /></Field>
                    <Field label="Tools used"><Input value={p.tools} onChange={(ev) => setItem("projects", i, { tools: ev.target.value })} /></Field>
                    <div className="md:col-span-2">
                      <Field label="Description" hint="What it does and the result."><Textarea value={p.description} onChange={(ev) => setItem("projects", i, { description: ev.target.value })} /></Field>
                    </div>
                  </div>
                );
              }}
            />
          )}

          {step === "Skills" && <SkillsEditor value={r.skills} onChange={(v) => set("skills", v)} />}

          {step === "Certifications" && (
            <ListEditor<"certifications">
              label="Certification"
              items={r.certifications}
              onAdd={() => addItem("certifications")}
              onRemove={(i) => removeItem("certifications", i)}
              render={(i) => {
                const c = r.certifications[i];
                return (
                  <div className="grid gap-4 md:grid-cols-3">
                    <Field label="Name"><Input value={c.name} onChange={(ev) => setItem("certifications", i, { name: ev.target.value })} /></Field>
                    <Field label="Issuer"><Input value={c.issuer} onChange={(ev) => setItem("certifications", i, { issuer: ev.target.value })} /></Field>
                    <Field label="Year"><Input value={c.year} onChange={(ev) => setItem("certifications", i, { year: ev.target.value })} /></Field>
                  </div>
                );
              }}
            />
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
          <div className="flex gap-2">
            <Button type="button" variant="ghost" disabled={idx === 0} onClick={() => setStep(steps[idx - 1])}>
              <ArrowLeft className="h-4 w-4" />Back
            </Button>
            <Button type="button" variant="ghost" disabled={idx === steps.length - 1} onClick={() => setStep(steps[idx + 1])}>
              Next<ArrowRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="ghost" onClick={reset}><RotateCcw className="h-4 w-4" />Reset</Button>
            <Button type="button" variant="secondary" onClick={save}>{savedAt ? <><Check className="h-4 w-4" />Saved</> : "Save draft"}</Button>
            <Button type="button" onClick={download}><Download className="h-4 w-4" />Download PDF</Button>
          </div>
        </div>
      </div>

      {/* Live preview */}
      <div className="min-w-0">
        <p className="mb-3 text-[13px] text-white/45">Live preview · single-column, ATS-friendly layout</p>
        <Preview r={r} />
      </div>
    </div>
  );
}

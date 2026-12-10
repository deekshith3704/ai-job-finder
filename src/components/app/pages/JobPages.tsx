"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Bookmark, Briefcase, Building2, CalendarDays, Check, ClipboardList, Clock, Compass, ExternalLink, Globe, GraduationCap, Info, MapPin, Minus, Plus, RefreshCw, Search, SlidersHorizontal, Sparkles, Star, Trash2, Wallet, X, Zap } from "lucide-react";
import { Skel, SkelChip } from "@/components/ui/primitives";
import { useEffect, useState, type FormEvent } from "react";
import { Button, Card, EmptyState, Field, Input, PageHeader, Pill, Select, Textarea } from "../ui";
import { applicationStatuses, employmentTypes, experienceLevels, workModes } from "./constants";

/* ---------------- Job Discovery ---------------- */

export function JobDiscoveryPage() {
  const [modes, setModes] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  const [showFilters, setShowFilters] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader title="Job Discovery" description="Search openings from permitted job sources. Each listing keeps its original source and application link." />

      <Card>
        <form onSubmit={(e) => e.preventDefault()} className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
          <Input placeholder="Job title or keyword" aria-label="Job title or keyword" />
          <Input placeholder="Location" aria-label="Location" />
          <div className="flex gap-3">
            <Button type="button" variant="secondary" onClick={() => setShowFilters((s) => !s)} aria-expanded={showFilters}>
              <SlidersHorizontal className="h-4 w-4" />Filters
            </Button>
            <Button type="submit"><Search className="h-4 w-4" />Search</Button>
          </div>
        </form>

        <AnimatePresence initial={false}>
          {showFilters && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
              <div className="mt-5 grid gap-5 border-t border-white/[0.07] pt-5 md:grid-cols-2 xl:grid-cols-3">
                <Field label="Technical skills"><Input placeholder="e.g. skills you want to use" /></Field>
                <Field label="Industry"><Input placeholder="Industry" /></Field>
                <Field label="Company"><Input placeholder="Company name" /></Field>
                <Field label="Experience level">
                  <Select defaultValue=""><option value="">Any</option>{experienceLevels.map((x) => <option key={x}>{x}</option>)}</Select>
                </Field>
                <Field label="Minimum salary" hint="Only when the listing includes it."><Input type="number" min={0} placeholder="Amount per year" /></Field>
                <Field label="Education requirement"><Input placeholder="e.g. degree or qualification" /></Field>
                <div>
                  <p className="mb-2 text-[14px] font-medium text-white/80">Work mode</p>
                  <div className="flex flex-wrap gap-2">{workModes.map((m) => <Pill key={m} active={modes.includes(m)} onClick={() => toggle(modes, setModes, m)}>{m}</Pill>)}</div>
                </div>
                <div className="md:col-span-2">
                  <p className="mb-2 text-[14px] font-medium text-white/80">Employment type</p>
                  <div className="flex flex-wrap gap-2">{employmentTypes.map((m) => <Pill key={m} active={types.includes(m)} onClick={() => toggle(types, setTypes, m)}>{m}</Pill>)}</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>

      <Card>
        <EmptyState icon={Search} title="No jobs to show yet" body="Job discovery starts once your profile is set up. Openings are collected from permitted sources, with duplicates and expired listings removed." action={{ label: "Upload resume", href: "/app/resume-lab" }} />
      </Card>
    </div>
  );
}

/* ---------------- Recommended Jobs ---------------- */

export function RecommendedPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Recommended Jobs" description="Jobs ranked by how well they match your profile, not by date. Every recommendation explains why." />
      <Card>
        <EmptyState icon={Star} title="No recommendations yet" body="Each recommendation will show an overall match, matching and missing skills, requirements you meet and reasons it may suit you." action={{ label: "Complete your profile", href: "/app/profile" }} />
      </Card>
    </div>
  );
}

/* ---------------- Job Details ---------------- */

/** Placeholder line for a value that is filled in when a real job is opened. */
function Pending({ w = "60%" }: { w?: string }) {
  return <Skel w={w} h={8} />;
}

export function JobDetailsPage() {
  const facts = [
    { icon: MapPin, label: "Location" },
    { icon: Building2, label: "Work arrangement" },
    { icon: Briefcase, label: "Employment type" },
    { icon: GraduationCap, label: "Experience required" },
    { icon: Wallet, label: "Salary", note: "Shown only if the listing includes it" },
    { icon: CalendarDays, label: "Posted", note: "Shown only if verified" },
    { icon: Clock, label: "Application deadline", note: "Shown only if verified" },
    { icon: Globe, label: "Source", note: "Original job board or careers page" },
  ];
  const sections = ["Job description", "Responsibilities", "Required qualifications"];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Job Details"
        description="The full picture for one job: what it involves, what it requires, how well you match and where to apply."
        actions={
          <Link href="/app/jobs">
            <Button variant="secondary"><ArrowLeft className="h-4 w-4" />Back to jobs</Button>
          </Link>
        }
      />

      <div className="flex items-center gap-3 rounded-2xl border border-iris-400/25 bg-iris-500/[0.06] px-4 py-3 text-[14px] text-white/70">
        <Info className="h-4 w-4 shrink-0 text-iris-300" />
        No job is open. Choose one from Job Discovery, Recommended Jobs or Saved Jobs to fill this page.
      </div>

      {/* Header */}
      <Card>
        <div className="flex flex-wrap items-start gap-5">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-white/40">
            <Building2 className="h-6 w-6" />
          </span>
          <div className="min-w-[220px] flex-1 space-y-2.5">
            <p className="font-[family-name:var(--font-display)] text-[24px] font-semibold text-white/85">Job title</p>
            <p className="text-white/50">Company</p>
          </div>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <Button variant="secondary" disabled><Bookmark className="h-4 w-4" />Save</Button>
            <Button variant="secondary" disabled><ClipboardList className="h-4 w-4" />Track application</Button>
            <Button disabled>Apply on employer site<ExternalLink className="h-4 w-4" /></Button>
          </div>
        </div>
        <dl className="mt-6 grid gap-3 border-t border-white/[0.07] pt-6 sm:grid-cols-2 xl:grid-cols-4">
          {facts.map(({ icon: Icon, label, note }) => (
            <div key={label} className="rounded-xl border border-white/[0.07] p-3.5">
              <dt className="flex items-center gap-2 text-[13px] text-white/45"><Icon className="h-4 w-4 text-iris-300" />{label}</dt>
              <dd className="mt-2.5"><Pending w="70%" /></dd>
              {note && <p className="mt-2 text-[12px] text-white/30">{note}</p>}
            </div>
          ))}
        </dl>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Job content */}
        <div className="space-y-6">
          {sections.map((s) => (
            <Card key={s} title={s}>
              <div className="space-y-3">
                <Pending w="96%" />
                <Pending w="88%" />
                <Pending w="70%" />
              </div>
            </Card>
          ))}
          <Card title="Required skills">
            <div className="flex flex-wrap gap-2">
              {[64, 52, 72, 48, 60].map((w, i) => <SkelChip key={i} w={w} />)}
            </div>
          </Card>
        </div>

        {/* Match */}
        <div className="space-y-6">
          <Card title="Your match">
            <div className="flex items-center gap-5">
              <div className="grid h-[88px] w-[88px] shrink-0 place-items-center rounded-full border-[6px] border-white/[0.08] text-[12px] text-white/45">Match</div>
              <p className="text-[14px] leading-relaxed text-white/55">Your overall match is calculated from your skills, experience, education, projects and preferences.</p>
            </div>
            <div className="mt-6 space-y-5">
              <div>
                <p className="flex items-center gap-2 text-[14px] font-medium text-white/80"><Check className="h-4 w-4 text-emerald-300" />Matching skills</p>
                <div className="mt-3 flex flex-wrap gap-2">{[56, 44, 64].map((w, i) => <SkelChip key={i} tone="match" w={w} />)}</div>
              </div>
              <div>
                <p className="flex items-center gap-2 text-[14px] font-medium text-white/80"><Minus className="h-4 w-4 text-amber-300" />Missing skills</p>
                <div className="mt-3 flex flex-wrap gap-2">{[60, 48].map((w, i) => <SkelChip key={i} tone="gap" w={w} />)}</div>
              </div>
              <div>
                <p className="text-[14px] font-medium text-white/80">Requirements you meet</p>
                <ul className="mt-3 space-y-3">{["80%", "64%"].map((w, i) => <li key={i} className="flex items-center gap-2.5"><Check className="h-4 w-4 shrink-0 text-emerald-300" /><Pending w={w} /></li>)}</ul>
              </div>
            </div>
          </Card>
          <Card title="Why this job may suit you">
            <div className="space-y-3"><Pending w="94%" /><Pending w="82%" /><Pending w="58%" /></div>
          </Card>
          <Card title="Areas to improve">
            <div className="space-y-3"><Pending w="86%" /><Pending w="66%" /></div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Saved Jobs ---------------- */

export function SavedJobsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Saved Jobs" description="Jobs you've bookmarked to compare and decide which to pursue." />
      <Card>
        <EmptyState icon={Bookmark} title="No saved jobs" body="Save jobs from discovery or recommendations. You can compare them side by side and move them into your applications." action={{ label: "Discover jobs", href: "/app/jobs" }} />
      </Card>
    </div>
  );
}

/* ---------------- Opportunity Radar ---------------- */

export function RadarPage() {
  const lanes = [
    { icon: Sparkles, title: "Newly discovered", body: "Fresh openings that match your profile." },
    { icon: Star, title: "Highly relevant", body: "Your strongest matches right now." },
    { icon: RefreshCw, title: "Recently updated", body: "Listings that changed since you last looked." },
    { icon: Zap, title: "Matches new skills", body: "Roles unlocked by skills you've just added." },
    { icon: Compass, title: "Titles you may not have considered", body: "Different job titles that fit your existing capabilities." },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="Opportunity Radar" description="Discover opportunities beyond the exact job titles you search for." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {lanes.map(({ icon: Icon, title, body }) => (
          <Card key={title}>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-iris-500/10 text-iris-300"><Icon className="h-5 w-5" /></span>
              <p className="font-medium">{title}</p>
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-white/50">{body}</p>
            <p className="mt-5 rounded-xl border border-dashed border-white/10 py-6 text-center text-[13px] text-white/35">Nothing here yet</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Application Management ---------------- */

type Application = {
  id: string;
  title: string;
  company: string;
  link: string;
  status: (typeof applicationStatuses)[number];
  interview: string;
  reminder: string;
  recruiter: string;
  notes: string;
};

const APPS_KEY = "careeriq.applications";
const blankApp = { title: "", company: "", link: "", status: "Applied" as Application["status"], interview: "", reminder: "", recruiter: "", notes: "" };

export function ApplicationsPage() {
  const [apps, setApps] = useState<Application[]>([]);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(blankApp);
  const [err, setErr] = useState("");

  // entries you add are kept in this browser until accounts are connected
  useEffect(() => {
    const raw = localStorage.getItem(APPS_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Application[];
        queueMicrotask(() => setApps(parsed));
      } catch {}
    }
  }, []);
  const persist = (next: Application[]) => {
    setApps(next);
    localStorage.setItem(APPS_KEY, JSON.stringify(next));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!draft.title.trim() || !draft.company.trim()) return setErr("Job title and company are required.");
    persist([...apps, { ...draft, id: crypto.randomUUID() }]);
    setDraft(blankApp);
    setErr("");
    setOpen(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Application Management"
        description="Track every application from saved to offer. Apply on the employer's official page, then record it here."
        actions={<Button onClick={() => setOpen(true)}><Plus className="h-4 w-4" />Add application</Button>}
      />

      {apps.length === 0 && (
        <Card>
          <EmptyState compact icon={ClipboardList} title="No applications recorded" body="Add an application to start tracking its status, interview dates, recruiter details, notes and reminders." />
        </Card>
      )}

      <div className="flex gap-4 overflow-x-auto pb-2">
        {applicationStatuses.map((s) => {
          const items = apps.filter((a) => a.status === s);
          return (
            <div key={s} className="w-[260px] shrink-0 rounded-[20px] border border-white/[0.07] bg-[#0c0a1a] p-3">
              <div className="flex items-center justify-between px-1.5 py-1">
                <p className="text-[14px] font-medium">{s}</p>
                <span className="rounded-full bg-white/[0.06] px-2 text-[12px] text-white/55">{items.length}</span>
              </div>
              <div className="mt-2 min-h-[120px] space-y-2">
                {items.map((a) => (
                  <div key={a.id} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[14px] font-medium">{a.title}</p>
                        <p className="truncate text-[13px] text-white/50">{a.company}</p>
                      </div>
                      <button aria-label="Delete application" onClick={() => persist(apps.filter((x) => x.id !== a.id))} className="text-white/35 hover:text-rose-300">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    {a.interview && <p className="mt-2 text-[12px] text-iris-200">Interview: {a.interview}</p>}
                    {a.reminder && <p className="mt-1 text-[12px] text-amber-200">Reminder: {a.reminder}</p>}
                    <Select
                      aria-label="Change status"
                      value={a.status}
                      onChange={(e) => persist(apps.map((x) => (x.id === a.id ? { ...x, status: e.target.value as Application["status"] } : x)))}
                      className="mt-2 py-1.5 text-[13px]"
                    >
                      {applicationStatuses.map((o) => <option key={o}>{o}</option>)}
                    </Select>
                  </div>
                ))}
                {items.length === 0 && <p className="rounded-xl border border-dashed border-white/[0.07] py-8 text-center text-[12px] text-white/30">Empty</p>}
              </div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button aria-label="Close" onClick={() => setOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.form
              onSubmit={submit}
              role="dialog"
              aria-modal="true"
              aria-label="Add application"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 h-full w-full max-w-[480px] space-y-4 overflow-y-auto border-l border-white/10 bg-[#0b0916] p-7"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-[family-name:var(--font-display)] text-[22px] font-semibold">Add application</h2>
                <button type="button" aria-label="Close" onClick={() => setOpen(false)} className="rounded-full p-2 text-white/60 hover:bg-white/10"><X className="h-5 w-5" /></button>
              </div>
              <Field label="Job title"><Input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} /></Field>
              <Field label="Company"><Input value={draft.company} onChange={(e) => setDraft({ ...draft, company: e.target.value })} /></Field>
              <Field label="Application link"><Input type="url" placeholder="https://" value={draft.link} onChange={(e) => setDraft({ ...draft, link: e.target.value })} /></Field>
              <Field label="Status">
                <Select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as Application["status"] })}>
                  {applicationStatuses.map((o) => <option key={o}>{o}</option>)}
                </Select>
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Interview date"><Input type="date" value={draft.interview} onChange={(e) => setDraft({ ...draft, interview: e.target.value })} /></Field>
                <Field label="Reminder"><Input type="date" value={draft.reminder} onChange={(e) => setDraft({ ...draft, reminder: e.target.value })} /></Field>
              </div>
              <Field label="Recruiter details"><Input placeholder="Name, email or phone" value={draft.recruiter} onChange={(e) => setDraft({ ...draft, recruiter: e.target.value })} /></Field>
              <Field label="Notes"><Textarea value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} /></Field>
              {err && <p className="text-[13px] text-rose-300">{err}</p>}
              <Button type="submit" className="w-full py-3">Save application</Button>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

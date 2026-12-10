"use client";

import { BarChart3, Bell, BookOpen, Briefcase, Building2, CalendarDays, ClipboardList, Compass, FileText, GraduationCap, History, Mic, Paperclip, Search, Send, Star, Target, Trophy, UserRound, Zap } from "lucide-react";
import { useState, type FormEvent } from "react";
import { MentorAvatar, MentorFigure } from "@/components/landing/sections/CareerMentor";
import { cn } from "@/lib/cn";
import { Button, Card, EmptyState, Field, Input, PageHeader, Pill, Select, Stat, Textarea, Toggle } from "../ui";
import { employmentTypes, interviewTypes, workModes } from "./constants";

/* ---------------- Skill Development ---------------- */

export function SkillsPage() {
  const [target, setTarget] = useState("");
  return (
    <div className="space-y-6">
      <PageHeader title="Skill Development" description="See the skills your target roles need, close the gaps with a personalised roadmap and track your progress." />
      <Card title="Target role">
        <form onSubmit={(e) => e.preventDefault()} className="flex flex-col gap-3 sm:flex-row">
          <Input value={target} onChange={(e) => setTarget(e.target.value)} placeholder="The role you're working toward" aria-label="Target role" />
          <Button type="submit" disabled={!target.trim()}><Target className="h-4 w-4" />Set target</Button>
        </form>
      </Card>
      <div className="grid gap-6 lg:grid-cols-3">
        <Card title="Current skills"><EmptyState compact icon={GraduationCap} title="No skills yet" body="Skills from your resume and profile appear here." action={{ label: "Add skills", href: "/app/profile" }} /></Card>
        <Card title="Missing skills"><EmptyState compact icon={Zap} title="No gaps identified" body="Set a target role and upload your resume to find technical and soft-skill gaps." /></Card>
        <Card title="Learning roadmap"><EmptyState compact icon={BookOpen} title="No roadmap yet" body="A step-by-step plan with recommended courses and resources will be generated for you." /></Card>
      </div>
    </div>
  );
}

/* ---------------- Career Path Explorer ---------------- */

export function CareerPathsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Career Path Explorer" description="Explore suitable roles, possible transitions and the qualifications each step requires." />
      <Card>
        <form onSubmit={(e) => e.preventDefault()} className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
          <Input placeholder="Current role or field" aria-label="Current role or field" />
          <Input placeholder="Role or field you're interested in" aria-label="Interested role" />
          <Button type="submit"><Compass className="h-4 w-4" />Explore</Button>
        </form>
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Suggested roles"><EmptyState compact icon={Compass} title="No suggestions yet" body="Roles that suit your qualifications and interests will be listed here." /></Card>
        <Card title="Compare career options"><EmptyState compact icon={BarChart3} title="Nothing to compare" body="Pick two or more roles to compare required skills, qualifications and progression." /></Card>
      </div>
    </div>
  );
}

/* ---------------- AI Interview Arena ---------------- */

export function InterviewPage() {
  const [type, setType] = useState<string | null>(null);
  return (
    <div className="space-y-6">
      <PageHeader title="AI Interview Arena" description="Practise interviews and get feedback on every answer: strengths, weaknesses, improvements and better example answers." />
      <Card title="Choose a practice type">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {interviewTypes.map((t) => (
            <button
              key={t.title}
              onClick={() => setType(t.title)}
              aria-pressed={type === t.title}
              className={cn("rounded-2xl border p-4 text-left transition", type === t.title ? "border-iris-400/60 bg-iris-500/10" : "border-white/[0.08] hover:border-white/25")}
            >
              <Mic className={cn("h-5 w-5", type === t.title ? "text-iris-300" : "text-white/45")} />
              <p className="mt-3 font-medium">{t.title}</p>
              <p className="mt-1 text-[13px] leading-relaxed text-white/50">{t.body}</p>
            </button>
          ))}
        </div>
        {type === "Job description" && (
          <div className="mt-5"><Field label="Job description"><Textarea placeholder="Paste the job description here" /></Field></div>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-4">
          <Button disabled={!type}>Start practice session</Button>
          <p className="text-[13px] text-white/45">Questions are tailored to your profile once your resume is uploaded.</p>
        </div>
      </Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Performance history"><EmptyState compact icon={History} title="No sessions yet" body="Scores and feedback from each practice session are kept here so you can track improvement." /></Card>
        <Card title="Areas to prepare"><EmptyState compact icon={Target} title="Nothing flagged yet" body="Topics that need more preparation appear after your first session." /></Card>
      </div>
    </div>
  );
}

/* ---------------- AI Career Mentor ---------------- */

const starters = [
  { icon: Search, label: "Find Matching Jobs" },
  { icon: FileText, label: "Analyze My Resume" },
  { icon: Zap, label: "Improve My Skills" },
  { icon: Briefcase, label: "Prepare for Interviews" },
];

export function MentorPage() {
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    setSent((s) => [...s, t]);
    setDraft("");
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    send(draft);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="AI Career Mentor" description="Ask about opportunities, your resume, skills, interviews and career moves. Answers are based on your own profile." />
      <div className="relative overflow-hidden rounded-[28px] border border-iris-400/25 bg-[#070615]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_45%_at_20%_15%,rgba(124,58,237,0.3),transparent_70%),radial-gradient(45%_40%_at_100%_30%,rgba(79,70,229,0.3),transparent_70%)]" />
        <div className="relative grid lg:grid-cols-[340px_1fr]">
          {/* character */}
          <div className="border-b border-white/[0.06] p-6 lg:border-b-0 lg:border-r">
            <div className="mx-auto max-w-[260px]"><MentorFigure /></div>
            <div className="mt-2 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 text-[13px] text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />Online
              </span>
              <p className="mt-3 font-[family-name:var(--font-display)] text-[22px] font-semibold">CareerIQ Mentor</p>
              <p className="text-[14px] text-white/55">Your AI Career Assistant</p>
            </div>
          </div>

          {/* chat */}
          <div className="flex min-h-[540px] flex-col p-5 sm:p-6">
            <div className="flex-1 space-y-4">
              <div className="flex items-start gap-3">
                <MentorAvatar />
                <div className="rounded-2xl border border-iris-400/20 bg-[#13102b]/90 px-4 py-3 text-[15px] text-white/85">
                  Hi! I&apos;m your CareerIQ mentor. How can I help you today?
                </div>
              </div>
              {sent.map((m, i) => (
                <div key={i} className="flex items-center justify-end gap-3">
                  <div className="max-w-[75%] rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 text-[15px]">{m}</div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#1e1a44]"><UserRound className="h-5 w-5" /></span>
                </div>
              ))}
              {sent.length > 0 && (
                <p className="text-center text-[13px] text-white/40">The mentor answers from your Career Twin. Upload your resume so it can respond with advice about you.</p>
              )}
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {starters.map(({ icon: Icon, label }) => (
                <button key={label} onClick={() => send(label)} className="flex items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-3 text-left text-[13px] text-white/80 transition hover:border-iris-400/50">
                  <Icon className="h-5 w-5 shrink-0 text-iris-300" />{label}
                </button>
              ))}
            </div>
            <form onSubmit={submit} className="mt-4 flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-2 pl-4 pr-2">
              <Paperclip className="h-5 w-5 text-white/45" />
              <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Ask anything about your career…" aria-label="Message" className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-white/35" />
              <button type="submit" aria-label="Send" className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-iris-400 to-iris-600 shadow-[0_0_20px_rgba(139,92,246,0.6)]">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Company Explorer ---------------- */

export function CompaniesPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Company Explorer" description="Explore companies, their openings and career pages. Verified details are shown, and unavailable information is clearly marked." />
      <Card>
        <form onSubmit={(e) => e.preventDefault()} className="grid gap-3 md:grid-cols-[1fr_1fr_1fr_auto]">
          <Input placeholder="Company name" aria-label="Company name" />
          <Input placeholder="Industry" aria-label="Industry" />
          <Input placeholder="Location" aria-label="Location" />
          <Button type="submit"><Search className="h-4 w-4" />Search</Button>
        </form>
      </Card>
      <Card><EmptyState icon={Building2} title="No companies to show" body="Search for a company to see its overview, industry, locations, open roles and official career page." /></Card>
    </div>
  );
}

/* ---------------- Career Analytics ---------------- */

export function AnalyticsPage() {
  const metrics = [
    { label: "Jobs discovered", icon: Search },
    { label: "Relevant opportunities", icon: Star },
    { label: "Saved jobs", icon: Briefcase },
    { label: "Applications", icon: ClipboardList },
    { label: "Interview invitations", icon: CalendarDays },
    { label: "Offers", icon: Trophy },
    { label: "Skills acquired", icon: GraduationCap },
    { label: "Resume score", icon: FileText },
    { label: "Interview practice", icon: Mic },
  ];
  return (
    <div className="space-y-6">
      <PageHeader title="Career Analytics" description="Track your job search and career development over time." />
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-5">
        {metrics.map((m) => <Stat key={m.label} label={m.label} icon={m.icon} />)}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Application outcomes"><EmptyState compact icon={BarChart3} title="No data yet" body="A breakdown of your applications by status appears once you start tracking them." /></Card>
        <Card title="Progress over time"><EmptyState compact icon={BarChart3} title="No data yet" body="Resume improvement, skills gained and practice performance will be charted here." /></Card>
      </div>
    </div>
  );
}

/* ---------------- Notifications ---------------- */

const notificationTypes = [
  "Daily job recommendations",
  "Newly discovered matching jobs",
  "High-relevance opportunities",
  "Application reminders",
  "Interview reminders",
  "Changes to saved job listings",
  "Skill development recommendations",
];

export function NotificationsPage() {
  const [prefs, setPrefs] = useState<Record<string, boolean>>(() => Object.fromEntries(notificationTypes.map((t) => [t, true])));
  const [tab, setTab] = useState<"All" | "Unread">("All");
  return (
    <div className="space-y-6">
      <PageHeader title="Notifications" description="Job alerts, reminders and recommendations in one place." />
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Card action={<div className="flex gap-2">{(["All", "Unread"] as const).map((t) => <Pill key={t} active={tab === t} onClick={() => setTab(t)}>{t}</Pill>)}</div>} title="Inbox">
          <EmptyState icon={Bell} title="You're all caught up" body="Notifications will appear here as new matches, reminders and updates arrive." />
        </Card>
        <Card title="Preferences">
          <ul className="divide-y divide-white/[0.06]">
            {notificationTypes.map((t) => (
              <li key={t} className="flex items-center justify-between gap-4 py-3 text-[14px] text-white/75">
                {t}
                <Toggle label={t} checked={prefs[t]} onChange={(v) => setPrefs((p) => ({ ...p, [t]: v }))} />
              </li>
            ))}
          </ul>
          <div className="mt-4">
            <Field label="Frequency">
              <Select defaultValue="Daily digest"><option>Instant</option><option>Daily digest</option><option>Weekly digest</option></Select>
            </Field>
          </div>
        </Card>
      </div>
    </div>
  );
}

/* ---------------- Settings ---------------- */

export function SettingsPage() {
  const [modes, setModes] = useState<string[]>([]);
  const [types, setTypes] = useState<string[]>([]);
  const toggle = (list: string[], set: (v: string[]) => void, v: string) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage your account, job preferences and privacy." />
      <Card title="Account">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Full name"><Input placeholder="Your full name" /></Field>
          <Field label="Email"><Input type="email" placeholder="you@email.com" /></Field>
          <Field label="New password"><Input type="password" autoComplete="new-password" placeholder="Leave blank to keep current" /></Field>
          <Field label="Confirm new password"><Input type="password" autoComplete="new-password" /></Field>
        </div>
      </Card>
      <Card title="Job preferences">
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="Preferred job roles"><Input placeholder="Roles you're targeting" /></Field>
          <Field label="Preferred locations"><Input placeholder="Cities or countries" /></Field>
          <Field label="Expected salary" hint="Optional"><Input type="number" min={0} placeholder="Amount per year" /></Field>
          <Field label="Long-term career goal"><Input placeholder="Where you want to be" /></Field>
          <div>
            <p className="mb-2 text-[14px] font-medium text-white/80">Work mode</p>
            <div className="flex flex-wrap gap-2">{workModes.map((m) => <Pill key={m} active={modes.includes(m)} onClick={() => toggle(modes, setModes, m)}>{m}</Pill>)}</div>
          </div>
          <div>
            <p className="mb-2 text-[14px] font-medium text-white/80">Employment type</p>
            <div className="flex flex-wrap gap-2">{employmentTypes.map((m) => <Pill key={m} active={types.includes(m)} onClick={() => toggle(types, setTypes, m)}>{m}</Pill>)}</div>
          </div>
        </div>
      </Card>
      <Card title="Privacy & data">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="max-w-[520px] text-[14px] text-white/55">Download a copy of your profile data, or permanently delete your account and everything in it.</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary">Download my data</Button>
            <Button variant="secondary" className="border-rose-400/40 text-rose-300 hover:border-rose-400/70">Delete account</Button>
          </div>
        </div>
      </Card>
      <div className="flex justify-end"><Button>Save settings</Button></div>
    </div>
  );
}

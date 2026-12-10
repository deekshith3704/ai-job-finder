"use client";

import Link from "next/link";
import { ArrowRight, Bookmark, Bot, CalendarDays, Circle, ClipboardList, FileUp, Mic, Search, Sparkles, Star, UserRound, Target } from "lucide-react";
import { Card, EmptyState, PageHeader, Stat } from "../ui";
import { applicationStatuses } from "./constants";

const setup = [
  { title: "Upload your resume", body: "We extract your skills, experience and education.", href: "/app/resume-lab", icon: FileUp },
  { title: "Complete your career profile", body: "Add anything your resume is missing.", href: "/app/profile", icon: UserRound },
  { title: "Set your job preferences", body: "Roles, locations, work mode and salary.", href: "/app/settings", icon: Target },
  { title: "Review your Career Twin", body: "See strengths, gaps and suitable roles.", href: "/app/career-twin", icon: Sparkles },
];

const quickActions = [
  { label: "Discover jobs", href: "/app/jobs", icon: Search },
  { label: "Ask the mentor", href: "/app/mentor", icon: Bot },
  { label: "Practise an interview", href: "/app/interview", icon: Mic },
  { label: "Track applications", href: "/app/applications", icon: ClipboardList },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader title="Welcome to CareerIQ" description="Your career workspace. Complete the steps below and your dashboard will fill with matches, progress and insights." />

      {/* Getting started */}
      <Card title="Get started" action={<span className="text-[13px] text-white/45">0 of {setup.length} done</span>}>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/10" />
        <ol className="mt-5 grid gap-3 md:grid-cols-2">
          {setup.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.title}>
                <Link href={s.href} className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] p-4 transition hover:border-iris-400/40 hover:bg-iris-500/[0.05]">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-iris-500/10 text-iris-300">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 font-medium">
                      <span className="font-mono text-[12px] text-white/35">0{i + 1}</span>
                      {s.title}
                    </span>
                    <span className="mt-0.5 block text-[13px] text-white/50">{s.body}</span>
                  </span>
                  <Circle className="h-5 w-5 shrink-0 text-white/20 group-hover:hidden" />
                  <ArrowRight className="hidden h-5 w-5 shrink-0 text-iris-300 group-hover:block" />
                </Link>
              </li>
            );
          })}
        </ol>
      </Card>

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Jobs discovered" icon={Search} />
        <Stat label="Saved jobs" icon={Bookmark} />
        <Stat label="Applications" icon={ClipboardList} />
        <Stat label="Interviews" icon={CalendarDays} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <Card title="Recommended for you" action={<Link href="/app/recommended" className="text-[13px] text-iris-300 hover:text-iris-200">View all</Link>}>
          <EmptyState
            icon={Star}
            title="No recommendations yet"
            body="Once your resume is uploaded, jobs that match your profile appear here with a match score and the reasons behind it."
            action={{ label: "Upload resume", href: "/app/resume-lab" }}
          />
        </Card>

        <div className="space-y-6">
          <Card title="Quick actions">
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map(({ label, href, icon: Icon }) => (
                <Link key={href} href={href} className="flex flex-col gap-3 rounded-2xl border border-white/[0.07] p-4 text-[14px] transition hover:border-iris-400/40 hover:bg-iris-500/[0.05]">
                  <Icon className="h-5 w-5 text-iris-300" />
                  {label}
                </Link>
              ))}
            </div>
          </Card>
          <Card title="Upcoming interviews">
            <EmptyState compact icon={CalendarDays} title="Nothing scheduled" body="Interview dates you add to an application show up here with reminders." />
          </Card>
        </div>
      </div>

      <Card title="Application pipeline" action={<Link href="/app/applications" className="text-[13px] text-iris-300 hover:text-iris-200">Manage</Link>}>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
          {applicationStatuses.map((s) => (
            <div key={s} className="rounded-xl border border-white/[0.07] px-3 py-3">
              <p className="text-[12px] text-white/50">{s}</p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-[20px] font-semibold text-white/80">0</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

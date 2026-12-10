"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import type { ReactNode, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/** Page title block used at the top of every app page. */
export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-[family-name:var(--font-display)] text-[28px] font-semibold tracking-tight sm:text-[32px]">{title}</h1>
        {description && <p className="mt-1.5 max-w-[640px] text-[15px] text-white/55">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  );
}

export function Card({ title, action, className, children }: { title?: string; action?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cn("rounded-[20px] border border-white/[0.07] bg-[#0c0a1a] p-5 sm:p-6", className)}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="text-[15px] font-semibold text-white/90">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

/** What a new account sees before there is any data: what will appear and how to get it. */
export function EmptyState({
  icon: Icon,
  title,
  body,
  action,
  compact,
}: {
  icon: LucideIcon;
  title: string;
  body: string;
  action?: { label: string; href: string };
  compact?: boolean;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center", compact ? "py-8" : "py-14")}>
      <span className="grid h-12 w-12 place-items-center rounded-2xl border border-iris-400/25 bg-iris-500/10 text-iris-300">
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-4 font-medium text-white/90">{title}</p>
      <p className="mt-1.5 max-w-[380px] text-[14px] leading-relaxed text-white/50">{body}</p>
      {action && (
        <Link href={action.href} className="mt-5">
          <Button>{action.label}</Button>
        </Link>
      )}
    </div>
  );
}

export function Button({
  variant = "primary",
  className,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" }) {
  const styles = {
    primary:
      "bg-gradient-to-r from-[#b9a6ff] via-iris-400 to-iris-500 text-[#120a2b] font-semibold shadow-[0_8px_30px_-10px_rgba(139,92,246,0.8)] hover:brightness-110",
    secondary: "border border-white/20 bg-white/[0.03] text-white hover:border-white/40 hover:bg-white/[0.06]",
    ghost: "text-white/70 hover:bg-white/[0.05] hover:text-white",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[14px] transition disabled:cursor-not-allowed disabled:opacity-50",
        styles[variant],
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

const fieldBase =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[15px] text-white placeholder:text-white/30 outline-none transition focus:border-iris-400/70 focus:bg-white/[0.05] focus:ring-2 focus:ring-iris-500/20";

export function Field({ label, hint, error, children }: { label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[14px] font-medium text-white/80">{label}</span>
      {children}
      {error ? <span className="mt-1.5 block text-[13px] text-rose-300">{error}</span> : hint && <span className="mt-1.5 block text-[13px] text-white/40">{hint}</span>}
    </label>
  );
}

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldBase, className)} {...rest} />;
}

export function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(fieldBase, "min-h-[110px] resize-y", className)} {...rest} />;
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(fieldBase, "appearance-none bg-[#0c0a1a]", className)} {...rest}>
      {children}
    </select>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn("relative h-6 w-11 shrink-0 rounded-full transition", checked ? "bg-iris-500" : "bg-white/15")}
    >
      <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all", checked ? "left-[22px]" : "left-0.5")} />
    </button>
  );
}

/** Metric tile; shows an em dash until real data exists. */
export function Stat({ label, value, icon: Icon }: { label: string; value?: string | number; icon: LucideIcon }) {
  return (
    <div className="rounded-[20px] border border-white/[0.07] bg-[#0c0a1a] p-5">
      <div className="flex items-center justify-between">
        <span className="text-[13px] text-white/50">{label}</span>
        <Icon className="h-4 w-4 text-iris-300" />
      </div>
      <p className="mt-3 font-[family-name:var(--font-display)] text-[28px] font-semibold">{value ?? "—"}</p>
    </div>
  );
}

/** Pill-style option toggle used for filters and preferences. */
export function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-[13px] transition",
        active ? "border-iris-400/60 bg-iris-500/15 text-white" : "border-white/10 text-white/60 hover:border-white/25 hover:text-white"
      )}
    >
      {children}
    </button>
  );
}

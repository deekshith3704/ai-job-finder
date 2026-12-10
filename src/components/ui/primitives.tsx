"use client";

import Link from "next/link";
import { motion, type HTMLMotionProps } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const ease = [0.22, 1, 0.36, 1] as const;

/** Fades content up once when it scrolls into view. */
export function Reveal({ delay = 0, className, children, ...rest }: HTMLMotionProps<"div"> & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease, delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, className, children }: { id?: string; className?: string; children: ReactNode }) {
  return (
    <section id={id} className={cn("relative mx-auto w-full max-w-[1440px] scroll-mt-24 px-6 py-24 md:py-32 lg:px-24", className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.22em] text-iris-300">
      <span className="h-px w-6 bg-gradient-to-r from-transparent to-iris-400" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  body,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-[680px]", align === "center" && "mx-auto text-center", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
        <span className="text-gradient-white">{title}</span>
        {accent && (
          <>
            {" "}
            <span className="text-gradient-ai">{accent}</span>
          </>
        )}
      </h2>
      {body && <p className="mt-5 text-[17px] leading-relaxed text-white/60">{body}</p>}
    </Reveal>
  );
}

/** Same look as the hero's primary / secondary buttons. */
export function ButtonLink({
  href,
  variant = "primary",
  children,
  className,
}: {
  href: string;
  variant?: "primary" | "secondary";
  children: ReactNode;
  className?: string;
}) {
  if (variant === "secondary") {
    return (
      <Link
        href={href}
        className={cn(
          "group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/[0.02] px-7 py-4 text-[15px] font-medium transition hover:border-white/50 hover:bg-white/[0.06]",
          className
        )}
      >
        {children}
      </Link>
    );
  }
  return (
    <Link
      href={href}
      className={cn(
        "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#b9a6ff] via-iris-400 to-iris-500 px-7 py-4 text-[15px] font-semibold text-[#120a2b] shadow-[0_10px_40px_-10px_rgba(139,92,246,0.8)] transition hover:shadow-[0_14px_50px_-8px_rgba(139,92,246,1)]",
        className
      )}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

/** Solid product surface, used for interface previews (deliberately not glass). */
export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={cn(
        "rounded-[24px] border border-white/[0.08] bg-[#0c0a1a] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.05)]",
        className
      )}
    >
      {children}
    </div>
  );
}

export function SampleTag({ className }: { className?: string }) {
  return (
    <span className={cn("rounded-full border border-white/10 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-white/40", className)}>
      Preview
    </span>
  );
}

export function Chip({ tone = "neutral", children }: { tone?: "match" | "gap" | "neutral"; children: ReactNode }) {
  const tones = {
    match: "border-emerald-400/25 bg-emerald-400/[0.08] text-emerald-200",
    gap: "border-amber-400/25 bg-amber-400/[0.07] text-amber-200",
    neutral: "border-white/10 bg-white/[0.04] text-white/75",
  };
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px]", tones[tone])}>{children}</span>;
}

/** Neutral placeholder bar used in interface previews in place of real or invented data. */
export function Skel({ w = "100%", h = 8, className }: { w?: string; h?: number; className?: string }) {
  return <span className={cn("block rounded-full bg-white/[0.09]", className)} style={{ width: w, height: h }} />;
}

/** Placeholder chip: same shape as a Chip, no text. */
export function SkelChip({ tone = "neutral", w = 64 }: { tone?: "match" | "gap" | "neutral"; w?: number }) {
  const tones = {
    match: "border-emerald-400/25 bg-emerald-400/[0.08]",
    gap: "border-amber-400/25 bg-amber-400/[0.07]",
    neutral: "border-white/10 bg-white/[0.04]",
  };
  return <span className={cn("inline-block h-[28px] rounded-full border", tones[tone])} style={{ width: w }} />;
}

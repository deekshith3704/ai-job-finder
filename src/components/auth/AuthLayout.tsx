"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Logo } from "@/components/landing/Logo";

const CrystalVideo = dynamic(() => import("@/components/landing/CrystalVideo"), { ssr: false });

/**
 * Login / registration layout. The whole page uses the website's violet atmosphere;
 * the form sits on a solid, high-contrast card so fields stay easy to read.
 */
export function AuthLayout({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return (
    <main className="hero-silk relative min-h-svh overflow-hidden">
      {/* same atmosphere as the homepage hero, across the full page */}
      <div className="silk-sweep pointer-events-none absolute -right-40 -top-40 h-[900px] w-[1300px]" />
      <div className="pointer-events-none absolute -right-32 top-24 h-[620px] w-[420px] rotate-[18deg] rounded-full bg-indigo-500/25 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[520px] w-[620px] rounded-full bg-iris-600/15 blur-[140px]" />
      <div className="grain pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid min-h-svh w-full max-w-[1440px] lg:grid-cols-[1.05fr_1fr]">
        {/* Visual side */}
        <div className="relative hidden flex-col lg:flex">
          <Link href="/" className="relative z-20 flex items-center gap-2.5 px-12 pt-10">
            <Logo className="h-9 w-9" />
            <span className="font-[family-name:var(--font-display)] text-[26px] font-semibold tracking-tight">
              Career<span className="text-gradient-ai">IQ</span>
            </span>
          </Link>
          {/* crystal sits in its own band, above the tagline */}
          <div className="relative min-h-[380px] flex-1">
            <div className="absolute inset-x-[-12%] inset-y-[-6%]">
              <CrystalVideo />
            </div>
          </div>
          <div className="relative z-10 px-12 pb-12">
            <p className="max-w-[480px] font-[family-name:var(--font-display)] text-[36px] font-semibold leading-[1.08] tracking-[-0.03em]">
              <span className="text-gradient-white">Your next opportunity,</span> <span className="text-gradient-ai">powered by AI.</span>
            </p>
            <p className="mt-3 max-w-[440px] text-[15px] leading-relaxed text-white/60">
              Upload your resume once. CareerIQ builds your profile, finds roles that fit and helps you grow into them.
            </p>
          </div>
        </div>

        {/* Form side */}
        <div className="relative flex flex-col justify-center px-5 py-8 sm:px-10">
          <Link href="/" className="mb-8 flex items-center gap-2.5 lg:hidden">
            <Logo className="h-8 w-8" />
            <span className="font-[family-name:var(--font-display)] text-[22px] font-semibold tracking-tight">
              Career<span className="text-gradient-ai">IQ</span>
            </span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[460px] rounded-[28px] border border-white/10 bg-[#0b0919]/90 p-7 shadow-[0_40px_100px_-30px_rgba(76,29,149,0.7),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:p-9"
          >
            <h1 className="font-[family-name:var(--font-display)] text-[30px] font-semibold tracking-tight">{title}</h1>
            <p className="mt-2 text-[15px] text-white/60">{subtitle}</p>
            <div className="mt-8">{children}</div>
            <div className="mt-8 text-center text-[14px] text-white/60">{footer}</div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

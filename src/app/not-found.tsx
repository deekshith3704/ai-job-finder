import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LayoutDashboard } from "lucide-react";
import { Logo } from "@/components/landing/Logo";

export const metadata: Metadata = { title: "Page not found · CareerIQ" };

export default function NotFound() {
  return (
    <main className="hero-silk relative grid min-h-svh place-items-center overflow-hidden px-6">
      <div className="silk-sweep pointer-events-none absolute -right-40 -top-40 h-[900px] w-[1300px]" />
      <div className="grain pointer-events-none absolute inset-0" />
      <div className="relative max-w-[560px] text-center">
        <Link href="/" className="inline-flex items-center gap-2.5">
          <Logo className="h-9 w-9" />
          <span className="font-[family-name:var(--font-display)] text-[24px] font-semibold tracking-tight">
            Career<span className="text-gradient-ai">IQ</span>
          </span>
        </Link>
        <p className="mt-12 font-[family-name:var(--font-display)] text-[96px] font-semibold leading-none tracking-[-0.04em]">
          <span className="text-gradient-ai">404</span>
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-display)] text-[28px] font-semibold">This page doesn&apos;t exist</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-white/60">The link may be broken or the page may have moved.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.03] px-6 py-3.5 text-[15px] font-medium hover:border-white/40"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <Link
            href="/app/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b9a6ff] via-iris-400 to-iris-500 px-6 py-3.5 text-[15px] font-semibold text-[#120a2b]"
          >
            <LayoutDashboard className="h-4 w-4" />
            Go to dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}

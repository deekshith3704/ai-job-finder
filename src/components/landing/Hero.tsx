"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { MatchCard } from "./MatchCard";

const CrystalVideo = dynamic(() => import("./CrystalVideo"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <div className="h-40 w-40 animate-pulse rounded-full bg-iris-500/20 blur-3xl" />
    </div>
  ),
});

const ease = [0.22, 1, 0.36, 1] as const;
const container: Variants = { show: { transition: { staggerChildren: 0.11, delayChildren: 0.25 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 28, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.9, ease } },
};

export function Hero() {
  return (
    <section className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-24">
      <div className="grid min-h-[calc(100svh-210px)] items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        {/* Copy */}
        <motion.div variants={container} initial="hidden" animate="show" className="relative z-20 pt-6 lg:pt-0">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-iris-400/50 bg-iris-500/[0.07] px-4 py-2 text-[14px] text-white/90 shadow-[0_0_24px_-6px_rgba(139,92,246,0.7)]">
              <Sparkles className="h-4 w-4 fill-iris-400 text-iris-400" />
              AI-Powered Career Copilot
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-8 font-[family-name:var(--font-display)] text-[clamp(2.8rem,5.4vw,5.4rem)] whitespace-nowrap font-semibold leading-[0.98] tracking-[-0.035em]"
          >
            <span className="text-gradient-white">Your Next</span>
            <br />
            <span className="text-gradient-white">Opportunity,</span>
            <br />
            <span className="text-gradient-ai drop-shadow-[0_0_30px_rgba(139,92,246,0.35)]">Powered by AI.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-7 max-w-[580px] text-[clamp(1rem,1.35vw,1.25rem)] leading-relaxed text-white/70">
            Upload your resume. Let our AI find the best-matching jobs, prepare you for interviews, and guide your career
            journey.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href="/register"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-[#b9a6ff] via-iris-400 to-iris-500 px-8 py-[18px] text-[16px] font-semibold text-[#120a2b] shadow-[0_10px_40px_-8px_rgba(139,92,246,0.8)] transition hover:shadow-[0_14px_50px_-6px_rgba(139,92,246,1)]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              Upload Resume
              <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/#features"
              className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/[0.02] px-8 py-[17px] text-[16px] font-medium backdrop-blur transition hover:border-white/50 hover:bg-white/[0.06]"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full border border-white/70">
                <Play className="ml-0.5 h-3 w-3 fill-white" />
              </span>
              Explore Features
            </Link>
          </motion.div>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease, delay: 0.2 }}
          className="relative pb-10 lg:h-[640px] lg:pb-0"
        >
          <div className="relative z-10 -mx-6 h-[300px] sm:h-[420px] lg:absolute lg:inset-[-4%_-20%_-14%_-18%] lg:mx-0 lg:h-auto">
            <CrystalVideo />
          </div>
          <div className="pointer-events-none relative z-0 mx-auto w-full max-w-[480px] lg:absolute lg:right-0 lg:top-[6%] lg:mx-0 lg:w-[min(560px,92%)] lg:max-w-none">
            <MatchCard />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

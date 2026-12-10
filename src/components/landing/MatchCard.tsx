"use client";

import { motion, animate, useMotionValue, useTransform } from "framer-motion";
import { Check } from "lucide-react";
import { useEffect } from "react";

const R = 52;
const C = 2 * Math.PI * R;
const items = ["Top Opportunities", "Personalized Insights", "Career Growth Plan"];

export function MatchCard({ score = 95 }: { score?: number }) {
  const v = useMotionValue(0);
  const text = useTransform(v, (n) => `${Math.round(n)}%`);
  const offset = useTransform(v, (n) => C * (1 - (n / 100) * 0.75)); // 270° arc

  useEffect(() => {
    const c = animate(v, score, { duration: 2, delay: 0.9, ease: [0.22, 1, 0.36, 1] });
    return () => c.stop();
  }, [score, v]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="float-card glass-card flex items-center gap-4 rounded-[24px] px-5 py-5 sm:gap-8 sm:rounded-[28px] sm:px-7 sm:py-7">
        {/* Score ring */}
        <div className="relative h-[104px] w-[104px] shrink-0 sm:h-[136px] sm:w-[136px]">
          <svg viewBox="0 0 128 128" className="h-full w-full -rotate-[225deg]">
            <defs>
              <linearGradient id="ring-g" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#6366f1" />
                <stop offset="1" stopColor="#c4b5fd" />
              </linearGradient>
            </defs>
            <circle cx="64" cy="64" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="7"
              strokeDasharray={`${C * 0.75} ${C}`} strokeLinecap="round" />
            <motion.circle cx="64" cy="64" r={R} fill="none" stroke="url(#ring-g)" strokeWidth="7"
              strokeLinecap="round" strokeDasharray={C} style={{ strokeDashoffset: offset }}
              className="drop-shadow-[0_0_8px_rgba(139,92,246,0.9)]" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pt-1">
            <motion.span className="font-[family-name:var(--font-display)] text-[30px] font-semibold leading-none max-sm:text-[24px]">
              {text}
            </motion.span>
            <span className="mt-1.5 text-center text-[13px] leading-tight text-white/75">
              Job Match
              <br />
              Score
            </span>
          </div>
        </div>

        <div className="h-[120px] w-px bg-gradient-to-b from-transparent via-white/25 to-transparent" />

        <ul className="space-y-3 sm:space-y-4">
          {items.map((t, i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.3 + i * 0.15, duration: 0.6 }}
              className="flex items-center gap-2.5 text-[14px] text-white/90 sm:gap-3.5 sm:text-[17px]"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/45 bg-white/[0.04]">
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
              {t}
            </motion.li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const links: [string, string][] = [
  ["Home", "/"],
  ["Features", "/#features"],
  ["How It Works", "/#how-it-works"],
  ["Pricing", "/pricing"],
  ["FAQ", "/faq"],
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.includes("#") && pathname.startsWith(href));

  // lock page scroll and allow Esc while the mobile menu is open
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-30 mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-6 lg:px-24"
    >
      <Link href="/" className="flex items-center gap-2.5">
        <Logo className="h-9 w-9" />
        <span className="font-[family-name:var(--font-display)] text-[26px] font-semibold tracking-tight">
          Career<span className="text-gradient-ai">IQ</span>
        </span>
      </Link>

      <nav className="hidden items-center gap-8 lg:flex xl:gap-12" aria-label="Main">
        {links.map(([label, href]) => {
          const on = isActive(href);
          return (
            <Link
              key={label}
              href={href}
              aria-current={on ? "page" : undefined}
              className={`relative py-2 text-[15px] transition-colors ${on ? "text-white" : "text-white/70 hover:text-white"}`}
            >
              {label}
              {on && (
                <span className="absolute -bottom-2 left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-iris-300 to-iris-500 shadow-[0_0_12px_rgba(167,139,250,0.9)]" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="hidden items-center gap-2 lg:flex">
        <Link href="/login" className="rounded-full px-4 py-3 text-[15px] font-medium text-white/75 transition hover:text-white">
          Log in
        </Link>
        <Link
          href="/register"
          className="group flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.03] px-6 py-3 text-[15px] font-medium backdrop-blur transition hover:border-iris-400/70 hover:bg-iris-500/10"
        >
          Get Started
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <button
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen(true)}
        className="rounded-lg border border-white/15 p-2 lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col bg-[#05040b]/95 px-6 py-6 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5">
                <Logo className="h-9 w-9" />
                <span className="font-[family-name:var(--font-display)] text-[26px] font-semibold tracking-tight">
                  Career<span className="text-gradient-ai">IQ</span>
                </span>
              </Link>
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="rounded-lg border border-white/15 p-2">
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-12 flex flex-col" aria-label="Mobile">
              {links.map(([label, href], i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05 }}
                >
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`block border-b border-white/[0.07] py-5 font-[family-name:var(--font-display)] text-[26px] font-semibold ${
                      isActive(href) ? "text-white" : "text-white/60"
                    }`}
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3 pb-4">
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b9a6ff] via-iris-400 to-iris-500 py-4 text-[16px] font-semibold text-[#120a2b]"
              >
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center rounded-full border border-white/20 py-4 text-[16px] font-medium"
              >
                Log in
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

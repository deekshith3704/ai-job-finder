"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Bell, LogOut, Menu, Search, Settings, UserRound, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "@/components/landing/Logo";
import { cn } from "@/lib/cn";
import { navGroups } from "./nav";

function Brand() {
  return (
    <Link href="/app/dashboard" className="flex items-center gap-2.5 px-2">
      <Logo className="h-8 w-8" />
      <span className="font-[family-name:var(--font-display)] text-[22px] font-semibold tracking-tight">
        Career<span className="text-gradient-ai">IQ</span>
      </span>
    </Link>
  );
}

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  // most specific match wins, so /app/jobs/details does not also light up /app/jobs
  const activeHref = navGroups
    .flatMap((g) => g.items)
    .filter((i) => pathname === i.href || pathname.startsWith(i.href + "/"))
    .sort((a, b) => b.href.length - a.href.length)[0]?.href;

  return (
    <nav className="space-y-6" aria-label="App">
      {navGroups.map((g) => (
        <div key={g.title}>
          <p className="px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-white/35">{g.title}</p>
          <ul className="mt-2 space-y-0.5">
            {g.items.map(({ label, href, icon: Icon }) => {
              const on = href === activeHref;
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={onNavigate}
                    aria-current={on ? "page" : undefined}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-2.5 text-[14px] transition",
                      on ? "bg-iris-500/15 text-white shadow-[inset_0_0_0_1px_rgba(167,139,250,0.3)]" : "text-white/60 hover:bg-white/[0.04] hover:text-white"
                    )}
                  >
                    <Icon className={cn("h-[18px] w-[18px] shrink-0", on ? "text-iris-300" : "text-white/45")} />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function AccountMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    window.addEventListener("mousedown", close);
    return () => window.removeEventListener("mousedown", close);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Account menu"
        aria-expanded={open}
        className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-iris-300 to-iris-600 text-[#120a2b]"
      >
        <UserRound className="h-5 w-5" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="absolute right-0 top-12 z-40 w-52 rounded-2xl border border-white/10 bg-[#0e0b1f] p-1.5 shadow-2xl"
          >
            <Link href="/app/profile" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[14px] text-white/80 hover:bg-white/[0.05]">
              <UserRound className="h-4 w-4" /> My profile
            </Link>
            <Link href="/app/settings" onClick={() => setOpen(false)} className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[14px] text-white/80 hover:bg-white/[0.05]">
              <Settings className="h-4 w-4" /> Settings
            </Link>
            <Link href="/" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[14px] text-rose-300 hover:bg-white/[0.05]">
              <LogOut className="h-4 w-4" /> Log out
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [drawer]);

  return (
    <div className="min-h-svh bg-[#05040b]">
      {/* soft atmosphere carried over from the website */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(45%_35%_at_85%_0%,rgba(99,102,241,0.14),transparent_70%),radial-gradient(35%_30%_at_20%_0%,rgba(124,58,237,0.1),transparent_70%)]" />

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[272px] flex-col border-r border-white/[0.06] bg-[#07061290] px-4 py-6 backdrop-blur-xl lg:flex">
        <Brand />
        <div className="mt-8 flex-1 overflow-y-auto pr-1">
          <SidebarNav />
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button aria-label="Close menu" onClick={() => setDrawer(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 left-0 flex w-[290px] flex-col border-r border-white/10 bg-[#07060f] px-4 py-6"
            >
              <div className="flex items-center justify-between">
                <Brand />
                <button onClick={() => setDrawer(false)} aria-label="Close menu" className="rounded-lg border border-white/15 p-2">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-8 flex-1 overflow-y-auto">
                <SidebarNav onNavigate={() => setDrawer(false)} />
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative lg:pl-[272px]">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-white/[0.06] bg-[#05040b]/80 px-4 py-3 backdrop-blur-xl sm:px-8">
          <button onClick={() => setDrawer(true)} aria-label="Open menu" className="rounded-lg border border-white/15 p-2 lg:hidden">
            <Menu className="h-5 w-5" />
          </button>
          <div className="relative max-w-[420px] flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
            <input
              type="search"
              placeholder="Search jobs, companies, skills…"
              aria-label="Search"
              className="w-full rounded-full border border-white/10 bg-white/[0.03] py-2.5 pl-10 pr-4 text-[14px] outline-none placeholder:text-white/30 focus:border-iris-400/60"
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Link href="/app/notifications" aria-label="Notifications" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/70 hover:text-white">
              <Bell className="h-[18px] w-[18px]" />
            </Link>
            <AccountMenu />
          </div>
        </header>

        <main className="relative mx-auto w-full max-w-[1280px] px-4 py-8 sm:px-8 sm:py-10">{children}</main>
      </div>
    </div>
  );
}

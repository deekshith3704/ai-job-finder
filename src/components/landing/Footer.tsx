import Link from "next/link";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Product",
    links: [
      ["How It Works", "/#how-it-works"],
      ["Job Matching", "/#features"],
      ["Resume Intelligence Lab", "/#resume-lab"],
      ["AI Career Twin", "/#career-twin"],
      ["AI Career Mentor", "/#career-mentor"],
    ],
  },
  {
    title: "Features",
    links: [
      ["Opportunity Radar", "/opportunity-radar"],
      ["Interview Arena", "/interview-arena"],
      ["Skill Development", "/skills"],
      ["Career Path Explorer", "/career-paths"],
      ["Company Explorer", "/companies"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Contact", "/contact"],
      ["Pricing", "/pricing"],
    ],
  },
  {
    title: "Support",
    links: [
      ["Help & Support", "/help"],
      ["Privacy Policy", "/privacy"],
      ["Terms & Conditions", "/terms"],
    ],
  },
];

/* Minimal brand glyphs (lucide no longer ships brand icons). */
const socials = [
  {
    label: "LinkedIn",
    href: "", // add the real profile URL to show this icon
    d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.78-1.7-2.78-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z",
  },
  {
    label: "X",
    href: "", // add the real profile URL to show this icon
    d: "M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.2h1.7L7.4 4.73H5.58l11.1 14.47Z",
  },
  {
    label: "GitHub",
    href: "", // add the real profile URL to show this icon
    d: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z",
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#04030a]">
      <div className="mx-auto w-full max-w-[1440px] px-6 pb-10 pt-16 lg:px-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Logo className="h-8 w-8" />
              <span className="font-[family-name:var(--font-display)] text-[22px] font-semibold tracking-tight">
                Career<span className="text-gradient-ai">IQ</span>
              </span>
            </Link>
            <p className="mt-5 max-w-[340px] text-[15px] leading-relaxed text-white/50">
              An AI career platform that turns your resume into a living profile, finds jobs that fit and helps you grow into the roles you want.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-10 sm:grid-cols-4" aria-label="Footer">
            {columns.map((c) => (
              <div key={c.title}>
                <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-white/40">{c.title}</p>
                <ul className="mt-4 space-y-3">
                  {c.links.map(([label, href]) => (
                    <li key={label}>
                      <Link href={href} className="text-[15px] text-white/65 transition-colors hover:text-white">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/[0.06] pt-8 sm:flex-row sm:items-center">
          <p className="text-[13px] text-white/40">© 2026 CareerIQ. All rights reserved.</p>
          <div className="flex gap-2">
            {socials.filter((s) => s.href).map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/55 transition hover:border-white/30 hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                  <path d={s.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

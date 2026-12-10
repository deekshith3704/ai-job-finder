import { ArrowLeft } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { ButtonLink } from "@/components/ui/primitives";

/** Shared page for routes that are linked from the homepage but not built yet. */
export function ComingSoon({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <main className="relative flex min-h-svh flex-col overflow-hidden bg-[#05040b]">
      <div className="hero-silk pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-70" />
      <div className="relative">
        <Navbar />
      </div>
      <section className="relative mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-6 py-24 lg:px-24">
        <span className="text-[13px] font-medium uppercase tracking-[0.22em] text-iris-300">{eyebrow}</span>
        <h1 className="mt-5 max-w-[760px] font-[family-name:var(--font-display)] text-[clamp(2.2rem,5vw,4rem)] font-semibold leading-[1.04] tracking-[-0.03em]">
          <span className="text-gradient-white">{title}</span>
        </h1>
        <p className="mt-5 max-w-[560px] text-[17px] leading-relaxed text-white/60">{body}</p>
        <p className="mt-3 text-[14px] text-white/40">This page is being built and will be available soon.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/" variant="secondary">
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </ButtonLink>
        </div>
      </section>
      <Footer />
    </main>
  );
}

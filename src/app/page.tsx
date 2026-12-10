import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/sections/HowItWorks";
import { JobMatching } from "@/components/landing/sections/JobMatching";
import { ResumeLab } from "@/components/landing/sections/ResumeLab";
import { CareerTwin } from "@/components/landing/sections/CareerTwin";
import { CareerMentor } from "@/components/landing/sections/CareerMentor";
import { CareerGrowth } from "@/components/landing/sections/CareerGrowth";
import { FinalCTA } from "@/components/landing/sections/FinalCTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-[#05040b]">
      {/* Hero: its atmosphere is scoped to this block so it doesn't stretch down the page */}
      <div className="hero-silk relative min-h-svh">
        <div className="silk-sweep pointer-events-none absolute -right-40 -top-40 h-[900px] w-[1300px]" />
        <div className="pointer-events-none absolute -right-32 top-24 h-[620px] w-[420px] rotate-[18deg] rounded-full bg-indigo-500/25 blur-[120px]" />
        <div className="grain pointer-events-none absolute inset-0" />
        <Navbar />
        <Hero />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#05040b]" />
      </div>

      <HowItWorks />
      <JobMatching />
      <ResumeLab />
      <CareerTwin />
      <CareerMentor />
      <CareerGrowth />
      <FinalCTA />
      <Footer />
    </main>
  );
}

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button, Field, Input, Select } from "@/components/app/ui";
import { cn } from "@/lib/cn";
import { AuthLayout } from "./AuthLayout";
import { PasswordInput } from "./PasswordInput";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Audiences named in the product brief. */
export const careerStages = [
  "College student",
  "Fresh graduate",
  "Fresher looking for a first job",
  "Entry-level professional",
  "Experienced professional",
  "Switching careers",
];

const rules = [
  { label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { label: "One uppercase letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "One number", test: (p: string) => /\d/.test(p) },
];

type Errors = Partial<Record<"name" | "email" | "stage" | "password" | "confirm" | "terms", string>>;

export function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", stage: "", password: "", confirm: "", terms: false });
  const [errors, setErrors] = useState<Errors>({});
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (form.name.trim().length < 2) next.name = "Enter your full name.";
    if (!EMAIL.test(form.email.trim())) next.email = "Enter a valid email address.";
    if (!form.stage) next.stage = "Choose the option that describes you best.";
    if (!rules.every((r) => r.test(form.password))) next.password = "Your password doesn't meet all the requirements.";
    if (form.confirm !== form.password || !form.confirm) next.confirm = "Passwords don't match.";
    if (!form.terms) next.terms = "Please accept the Terms and Privacy Policy.";
    setErrors(next);
    if (Object.keys(next).length === 0) router.push("/app/dashboard");
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start with your resume. We'll build your career profile from it."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-iris-300 hover:text-iris-200">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={submit} noValidate className="space-y-5">
        <Field label="Full name" error={errors.name}>
          <Input autoComplete="name" placeholder="Your full name" value={form.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!errors.name} />
        </Field>
        <Field label="Email" error={errors.email}>
          <Input type="email" autoComplete="email" placeholder="you@email.com" value={form.email} onChange={(e) => set("email", e.target.value)} aria-invalid={!!errors.email} />
        </Field>
        <Field label="Where are you in your career?" error={errors.stage}>
          <Select value={form.stage} onChange={(e) => set("stage", e.target.value)} aria-invalid={!!errors.stage}>
            <option value="" disabled>
              Select one
            </option>
            {careerStages.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </Select>
        </Field>
        <Field label="Password" error={errors.password}>
          <PasswordInput autoComplete="new-password" placeholder="Create a password" value={form.password} onChange={(e) => set("password", e.target.value)} aria-invalid={!!errors.password} />
        </Field>
        <ul className="-mt-2 grid gap-1.5 text-[13px]">
          {rules.map((r) => {
            const ok = r.test(form.password);
            return (
              <li key={r.label} className={cn("flex items-center gap-2", ok ? "text-emerald-300" : "text-white/40")}>
                <Check className="h-3.5 w-3.5" />
                {r.label}
              </li>
            );
          })}
        </ul>
        <Field label="Confirm password" error={errors.confirm}>
          <PasswordInput autoComplete="new-password" placeholder="Repeat your password" value={form.confirm} onChange={(e) => set("confirm", e.target.value)} aria-invalid={!!errors.confirm} />
        </Field>
        <div>
          <label className="flex cursor-pointer items-start gap-2.5 text-[14px] text-white/65">
            <input type="checkbox" checked={form.terms} onChange={(e) => set("terms", e.target.checked)} className="mt-0.5 h-4 w-4 accent-[#8b5cf6]" />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="text-iris-300 hover:text-iris-200">
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="text-iris-300 hover:text-iris-200">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.terms && <p className="mt-1.5 text-[13px] text-rose-300">{errors.terms}</p>}
        </div>
        <Button type="submit" className="w-full py-3.5 text-[15px]">
          Create account <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </AuthLayout>
  );
}

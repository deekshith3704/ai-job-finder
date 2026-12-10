"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button, Field, Input } from "@/components/app/ui";
import { AuthLayout } from "./AuthLayout";
import { PasswordInput } from "./PasswordInput";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (!EMAIL.test(email.trim())) next.email = "Enter a valid email address.";
    if (!password) next.password = "Enter your password.";
    setErrors(next);
    if (Object.keys(next).length === 0) router.push("/app/dashboard");
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to continue your career journey."
      footer={
        <>
          New to CareerIQ?{" "}
          <Link href="/register" className="font-medium text-iris-300 hover:text-iris-200">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={submit} noValidate className="space-y-5">
        <Field label="Email" error={errors.email}>
          <Input type="email" autoComplete="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} />
        </Field>
        <Field label="Password" error={errors.password}>
          <PasswordInput autoComplete="current-password" placeholder="Your password" value={password} onChange={(e) => setPassword(e.target.value)} aria-invalid={!!errors.password} />
        </Field>
        <div className="flex items-center justify-between text-[14px]">
          <label className="flex cursor-pointer items-center gap-2 text-white/65">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="h-4 w-4 accent-[#8b5cf6]" />
            Remember me
          </label>
          <Link href="/help" className="text-iris-300 hover:text-iris-200">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full py-3.5 text-[15px]">
          Log in <ArrowRight className="h-4 w-4" />
        </Button>
      </form>
    </AuthLayout>
  );
}

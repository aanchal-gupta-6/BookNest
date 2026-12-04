
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  Loader2,
  ArrowLeft,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify({ name, email, password }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Registration failed.");
      }

      router.replace("/library");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to create account."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F5F0] px-5 py-10 text-[#243D30]">
      <div className="w-full max-w-md">

        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#244B3A] text-white shadow-lg">
            <BookOpen size={30} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            BookNest
          </h1>

          <p className="mt-2 text-sm text-[#7B857C]">
            Your personal reading space
          </p>
        </div>

        <div className="rounded-3xl border border-[#E5E1D8] bg-white p-7 shadow-sm sm:p-9">

          <button
            type="button"
            onClick={() => router.push("/login")}
            className="mb-6 flex items-center gap-2 text-sm text-[#779477] hover:text-[#244B3A]"
          >
            <ArrowLeft size={16} />
            Back to login
          </button>

          <div className="mb-7">
            <h2 className="text-2xl font-bold">
              Create your account
            </h2>

            <p className="mt-2 text-sm text-[#858B84]">
              Join BookNest and start your reading journey.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-5">

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Full name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#244B3A]">
                <User size={18} className="text-[#89958E]" />

                <input
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="h-12 w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Email address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#244B3A]">
                <Mail size={18} className="text-[#89958E]" />

                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-12 w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#244B3A]">
                <LockKeyhole size={18} className="text-[#89958E]" />

                <input
                  type={showPassword ? "text" : "password"}
                  required
                  minLength={8}
                  maxLength={128}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Create a password"
                  className="h-12 w-full bg-transparent text-sm outline-none"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-[#89958E] hover:text-[#244B3A]"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Confirm password
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#244B3A]">
                <LockKeyhole size={18} className="text-[#89958E]" />

                <input
                  type="password"
                  required
                  maxLength={128}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  className="h-12 w-full bg-transparent text-sm outline-none"
                />
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#244B3A] font-semibold text-white transition hover:bg-[#193B2B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Creating account...
                </>
              ) : (
                "Create Account"
              )}
            </button>
          </form>

          <div className="mt-7 border-t border-[#EEECE5] pt-5 text-center">
            <p className="text-sm text-[#858B84]">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => router.push("/login")}
                className="font-semibold text-[#244B3A] hover:underline"
              >
                Sign in
              </button>
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-[#92978F]">
          © 2026 BookNest. All rights reserved.
        </p>
      </div>
    </main>
  );
}

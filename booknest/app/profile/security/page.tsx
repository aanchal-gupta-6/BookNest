
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  LockKeyhole,
  Eye,
  EyeOff,
  Check,
  X,
  Monitor,
  Smartphone,
  LogOut,
  ChevronRight,
  AlertCircle,
  KeyRound,
} from "lucide-react";

export default function SecurityPage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const passwordRules = useMemo(
    () => [
      {
        label: "At least 8 characters",
        valid: newPassword.length >= 8,
      },
      {
        label: "One uppercase letter",
        valid: /[A-Z]/.test(newPassword),
      },
      {
        label: "One lowercase letter",
        valid: /[a-z]/.test(newPassword),
      },
      {
        label: "One number",
        valid: /[0-9]/.test(newPassword),
      },
      {
        label: "One special character",
        valid: /[^A-Za-z0-9]/.test(newPassword),
      },
    ],
    [newPassword]
  );

  const strength = passwordRules.filter((rule) => rule.valid).length;

  const strengthLabel =
    strength <= 2
      ? "Weak"
      : strength <= 4
      ? "Medium"
      : "Strong";

  const handleChangePassword = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setError("Please fill in all password fields.");
      return;
    }

    if (strength < 5) {
      setError("Please meet all password requirements.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    if (currentPassword === newPassword) {
      setError("New password must be different from current password.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/auth/change-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          currentPassword,
          newPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update password.");
      }

      setMessage(data.message || "Password updated successfully.");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });

      window.location.href = "/login";
    } catch {
      setError("Unable to sign out. Please try again.");
    }
  };

  const PasswordInput = ({
    label,
    value,
    onChange,
    visible,
    toggle,
    placeholder,
  }: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    visible: boolean;
    toggle: () => void;
    placeholder: string;
  }) => (
    <div>
      <label className="mb-2 block text-sm font-semibold text-[#35483D]">
        {label}
      </label>

      <div className="relative">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoComplete="new-password"
          className="w-full rounded-xl border border-[#E6E6DC] bg-[#FAF9F5] px-4 py-3 pr-12 text-sm text-[#263B30] outline-none transition placeholder:text-[#A4A79D] focus:border-[#315443] focus:ring-2 focus:ring-[#315443]/10"
        />

        <button
          type="button"
          onClick={toggle}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#899084]"
        >
          {visible ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-[#FAF9F5] pb-28 text-[#263B30]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">

        {/* Header */}
        <header className="sticky top-0 z-20 -mx-4 flex items-center gap-3 border-b border-[#EAE9E1] bg-[#FAF9F5]/95 px-4 py-4 backdrop-blur-xl sm:-mx-6 sm:px-6">
          <Link
            href="/profile/settings"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E7DF] bg-white text-[#315443]"
          >
            <ArrowLeft size={19} />
          </Link>

          <div>
            <h1 className="text-lg font-bold">Password & Security</h1>
            <p className="text-xs text-[#92968C]">
              Keep your account secure
            </p>
          </div>
        </header>

        <div className="pt-7">

          {/* Security Hero */}
          <div className="mb-7 overflow-hidden rounded-3xl bg-[#244B3A] p-6 text-white">
            <div className="flex items-start justify-between">
              <div>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10">
                  <ShieldCheck size={27} />
                </div>

                <h2 className="text-xl font-bold">
                  Your security matters
                </h2>

                <p className="mt-2 max-w-sm text-sm leading-6 text-white/70">
                  Protect your BookNest account with a strong password
                  and keep your sign-in information private.
                </p>
              </div>

              <LockKeyhole
                size={65}
                className="shrink-0 text-white/15"
              />
            </div>
          </div>

          {/* Change Password */}
          <section className="mb-7">
            <div className="mb-3">
              <h2 className="text-sm font-bold text-[#244B3A]">
                CHANGE PASSWORD
              </h2>
              <p className="mt-1 text-xs text-[#899084]">
                Update your account password
              </p>
            </div>

            <div className="rounded-2xl border border-[#E8E7DF] bg-white p-5 sm:p-6">
              <form onSubmit={handleChangePassword} className="space-y-5">

                <PasswordInput
                  label="Current Password"
                  value={currentPassword}
                  onChange={setCurrentPassword}
                  visible={showCurrent}
                  toggle={() => setShowCurrent(!showCurrent)}
                  placeholder="Enter current password"
                />

                <PasswordInput
                  label="New Password"
                  value={newPassword}
                  onChange={setNewPassword}
                  visible={showNew}
                  toggle={() => setShowNew(!showNew)}
                  placeholder="Enter new password"
                />

                {/* Password Strength */}
                {newPassword && (
                  <div className="rounded-xl bg-[#FAF9F5] p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#657267]">
                        Password strength
                      </span>

                      <span className={`text-xs font-bold ${
                        strength <= 2
                          ? "text-red-500"
                          : strength <= 4
                          ? "text-amber-600"
                          : "text-[#315443]"
                      }`}>
                        {strengthLabel}
                      </span>
                    </div>

                    <div className="mb-4 flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((item) => (
                        <div
                          key={item}
                          className={`h-1.5 flex-1 rounded-full ${
                            strength >= item
                              ? strength <= 2
                                ? "bg-red-400"
                                : strength <= 4
                                ? "bg-amber-400"
                                : "bg-[#315443]"
                              : "bg-[#E5E6DE]"
                          }`}
                        />
                      ))}
                    </div>

                    <div className="space-y-2">
                      {passwordRules.map((rule) => (
                        <div
                          key={rule.label}
                          className="flex items-center gap-2 text-xs"
                        >
                          {rule.valid ? (
                            <Check size={14} className="text-[#315443]" />
                          ) : (
                            <X size={14} className="text-[#A4A79D]" />
                          )}

                          <span className={
                            rule.valid
                              ? "text-[#315443]"
                              : "text-[#92968C]"
                          }>
                            {rule.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <PasswordInput
                  label="Confirm New Password"
                  value={confirmPassword}
                  onChange={setConfirmPassword}
                  visible={showConfirm}
                  toggle={() => setShowConfirm(!showConfirm)}
                  placeholder="Re-enter new password"
                />

                {confirmPassword && (
                  <p className={`flex items-center gap-2 text-xs ${
                    confirmPassword === newPassword
                      ? "text-[#315443]"
                      : "text-red-500"
                  }`}>
                    {confirmPassword === newPassword ? (
                      <Check size={14} />
                    ) : (
                      <AlertCircle size={14} />
                    )}
                    {confirmPassword === newPassword
                      ? "Passwords match"
                      : "Passwords do not match"}
                  </p>
                )}

                {error && (
                  <div className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                    {error}
                  </div>
                )}

                {message && (
                  <div className="rounded-xl bg-green-50 p-3 text-sm text-green-700">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#315443] py-3.5 text-sm font-bold text-white transition hover:bg-[#244B3A] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <KeyRound size={17} />
                  {loading ? "Updating..." : "Update Password"}
                </button>
              </form>
            </div>
          </section>

          {/* Active Sessions */}
          <section className="mb-7">
            <div className="mb-3">
              <h2 className="text-sm font-bold text-[#244B3A]">
                ACTIVE SESSIONS
              </h2>
              <p className="mt-1 text-xs text-[#899084]">
                Devices signed into your account
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E8E7DF] bg-white">
              <div className="flex items-center gap-3 p-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2F4EF] text-[#315443]">
                  <Monitor size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">
                    Current Device
                  </p>
                  <p className="mt-1 text-xs text-[#92968C]">
                    This device · Current session
                  </p>
                </div>

                <span className="rounded-full bg-green-50 px-3 py-1 text-[10px] font-bold text-green-700">
                  Active
                </span>
              </div>

              <div className="border-t border-[#F0EFE9] p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2F4EF] text-[#315443]">
                    <Smartphone size={21} />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-semibold">
                      Other Devices
                    </p>
                    <p className="mt-1 text-xs text-[#92968C]">
                      Session management is not connected yet.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Security Tips */}
          <section className="mb-7 rounded-2xl border border-[#E8E7DF] bg-white p-5">
            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck size={19} className="text-[#315443]" />
              <h2 className="text-sm font-bold">Security Tips</h2>
            </div>

            <ul className="space-y-3 text-xs leading-5 text-[#788177]">
              <li className="flex gap-2">
                <Check size={15} className="mt-0.5 shrink-0 text-[#315443]" />
                Never share your password with anyone.
              </li>
              <li className="flex gap-2">
                <Check size={15} className="mt-0.5 shrink-0 text-[#315443]" />
                Use a unique password for BookNest.
              </li>
              <li className="flex gap-2">
                <Check size={15} className="mt-0.5 shrink-0 text-[#315443]" />
                Avoid signing in on untrusted devices.
              </li>
            </ul>
          </section>

          {/* Sign Out */}
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-100 bg-white py-4 text-sm font-bold text-red-600 transition hover:bg-red-50"
          >
            <LogOut size={18} />
            Sign Out From This Device
          </button>

          <p className="mt-7 text-center text-xs text-[#A0A398]">
            BookNest · Account Security
          </p>
        </div>
      </div>
    </main>
  );
}

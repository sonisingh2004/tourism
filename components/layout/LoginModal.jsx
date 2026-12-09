"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Lock, Mail, User, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import useBodyScrollLock from "@/components/ui/useBodyScrollLock";
import Button from "@/components/ui/Button";

export default function LoginModal({ isOpen, onClose }) {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("Traveler");
  const [submittedMessage, setSubmittedMessage] = useState("");
  const [error, setError] = useState("");

  useBodyScrollLock(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const resetForm = (nextMode) => {
    setMode(nextMode);
    setSubmittedMessage("");
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.trim().length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (mode === "register" && !fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }

    setSubmittedMessage(
      mode === "signin"
        ? `Signed in preview for ${email} (${role}). This is a frontend-only UI showcase with no backend session.`
        : `Account preview created for ${fullName} (${role}). No backend registration is performed in this frontend demo.`
    );
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Odisha Vacations Portal Login"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-surface-dark/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-sm border border-border-warm bg-background shadow-2xl"
          >
            <div className="flex items-start justify-between bg-brand-secondary px-6 py-5 text-background">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-ochre">
                  Visitor & Partner Portal
                </p>
                <h3 className="mt-1 font-serif text-2xl font-semibold">
                  {mode === "signin" ? "Welcome Back" : "Create Portal Profile"}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close login modal"
                className="rounded-sm p-1 text-white/80 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Tabs */}
            <div className="grid grid-cols-2 border-b border-border-warm bg-surface-warm">
              <button
                type="button"
                onClick={() => resetForm("signin")}
                className={`py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  mode === "signin"
                    ? "border-b-2 border-brand-primary bg-background text-brand-primary"
                    : "text-ink-muted hover:text-foreground"
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => resetForm("register")}
                className={`py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                  mode === "register"
                    ? "border-b-2 border-brand-primary bg-white text-brand-primary"
                    : "text-ink-muted hover:text-foreground"
                }`}
              >
                Register
              </button>
            </div>

            <div className="p-6">
              {submittedMessage ? (
                <div className="space-y-4 rounded-sm border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    <p className="leading-relaxed">{submittedMessage}</p>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={onClose}
                    className="w-full"
                  >
                    Continue Exploring
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {error ? (
                    <div className="rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                      {error}
                    </div>
                  ) : null}

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-muted">
                      Portal Account Type
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {["Traveler", "Tour Operator"].map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setRole(option)}
                          className={`rounded-sm border py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            role === option
                              ? "border-brand-secondary bg-brand-secondary/10 text-brand-secondary"
                              : "border-border-warm text-ink-muted hover:border-foreground/30"
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  {mode === "register" ? (
                    <div>
                      <label htmlFor="login-fullname" className="mb-1.5 block text-xs font-semibold text-foreground">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                        <input
                          id="login-fullname"
                          type="text"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full rounded-sm border border-border-warm py-2.5 pr-3 pl-9 text-sm focus:border-brand-primary focus:outline-none"
                        />
                      </div>
                    </div>
                  ) : null}

                  <div>
                    <label htmlFor="login-email" className="mb-1.5 block text-xs font-semibold text-foreground">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                      <input
                        id="login-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="traveler@example.com"
                        className="w-full rounded-sm border border-border-warm py-2.5 pr-3 pl-9 text-sm focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="login-password" className="mb-1.5 block text-xs font-semibold text-foreground">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                      <input
                        id="login-password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Minimum 6 characters"
                        className="w-full rounded-sm border border-border-warm py-2.5 pr-3 pl-9 text-sm focus:border-brand-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <Button type="submit" variant="primary" className="w-full">
                    {mode === "signin" ? "Sign In to Portal" : "Create Profile"}
                  </Button>

                  <p className="text-center text-[11px] text-ink-muted">
                    Frontend UI demonstration only — no personal credentials are stored or transmitted.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

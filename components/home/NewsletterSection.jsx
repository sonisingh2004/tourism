"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import { KonarkWheelWatermark } from "@/components/ui/CulturalMotifs";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [subscribedEmail, setSubscribedEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    setError("");
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubscribedEmail(trimmed);
    setEmail("");
  };

  return (
    <section
      aria-label="Newsletter Subscription"
      className="relative overflow-hidden border-t border-white/10 bg-brand-secondary py-14 text-white sm:py-16"
    >
      <KonarkWheelWatermark className="absolute -top-20 -right-16 h-72 w-72 text-brand-ochre opacity-[0.09]" />
      <div className="container-tourism relative z-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="space-y-2.5 lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-brand-ochre">
              <Mail className="h-4 w-4" />
              <span>Seasonal Dispatch</span>
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight sm:text-4xl">
              Receive Festival Dates, Eco Retreat Alerts & Travel Guides
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              Stay updated on upcoming cultural festivals, migratory bird arrivals,
              and new heritage trails across Odisha.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribedEmail ? (
              <div className="flex flex-col gap-3 rounded-sm border border-emerald-300/30 bg-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-ochre" />
                  <div className="text-sm">
                    <p className="font-semibold text-white">
                      Subscription preview confirmed for {subscribedEmail}
                    </p>
                    <p className="text-xs text-white/75">
                      Frontend-only demonstration — no external mailing list request was sent.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubscribedEmail("")}
                  className="shrink-0 text-xs font-bold uppercase tracking-wider text-brand-ochre hover:text-white cursor-pointer"
                >
                  Change Email
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2.5">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    className="h-12 flex-1 rounded-sm border border-white/25 bg-white px-4 text-sm text-foreground placeholder:text-ink-muted focus:border-brand-ochre focus:outline-none"
                  />
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="h-12 shrink-0"
                  >
                    <span>Subscribe</span>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                {error ? (
                  <p className="text-xs font-medium text-amber-300">{error}</p>
                ) : (
                  <p className="text-[11px] text-white/60">
                    Quarterly curated tourism updates. Zero spam.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

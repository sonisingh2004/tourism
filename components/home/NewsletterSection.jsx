"use client";

import { useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import { KonarkWheelWatermark } from "@/components/ui/CulturalMotifs";
import { SlideReveal } from "@/components/ui/MotionPrimitives";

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
      className="relative overflow-hidden border-t border-white/10 bg-brand-secondary py-16 text-background sm:py-20"
    >
      <KonarkWheelWatermark className="absolute -top-20 -right-16 h-72 w-72 text-brand-ochre opacity-[0.08]" />
      <div className="container-tourism relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <SlideReveal from="left" className="space-y-3 lg:col-span-6">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-ochre">
              <Mail className="h-4 w-4" />
              <span>Seasonal Dispatch</span>
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight text-background sm:text-4xl lg:text-[2.6rem]">
              Receive Festival Dates, Eco Retreat Alerts &amp; Travel Guides
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-background/75 sm:text-base">
              Stay updated on upcoming cultural festivals, migratory bird arrivals,
              and curated heritage trails across Odisha.
            </p>
          </SlideReveal>

          <SlideReveal from="right" delay={0.12} className="lg:col-span-6">
            {subscribedEmail ? (
              <div className="flex flex-col gap-3 rounded-sm border border-brand-ochre/35 bg-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-ochre" />
                  <div className="text-sm">
                    <p className="font-semibold text-background">
                      Subscription preview confirmed for {subscribedEmail}
                    </p>
                    <p className="text-xs text-background/75">
                      Frontend-only demonstration — no external mailing list request was sent.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubscribedEmail("")}
                  className="shrink-0 text-xs font-semibold uppercase tracking-[0.14em] text-brand-ochre hover:text-background cursor-pointer"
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
                    className="h-12 flex-1 rounded-sm border border-white/20 bg-background px-4 text-sm text-foreground placeholder:text-ink-muted focus:border-brand-ochre focus:outline-none"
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
                  <p className="text-xs font-medium text-brand-ochre">{error}</p>
                ) : (
                  <p className="text-[11px] text-background/65">
                    Quarterly curated tourism updates. Zero spam.
                  </p>
                )}
              </form>
            )}
          </SlideReveal>
        </div>
      </div>
    </section>
  );
}

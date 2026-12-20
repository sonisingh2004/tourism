"use client";

import { useState } from "react";
import Image from "next/image";
import { CheckCircle2, Mail, Send } from "lucide-react";
import Button from "@/components/ui/Button";
import Magnet from "@/components/ui/Magnet";
import LeafFall from "@/components/ui/LeafFall";
import {
  EditorialReveal,
  HeadingReveal,
} from "@/components/ui/MotionPrimitives";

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
      id="newsletter"
      aria-label="Newsletter subscription"
      className="relative isolate overflow-hidden bg-brand-secondary-dark py-20 text-white sm:py-24 lg:py-28"
    >
      {/* Cinematic background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <Image
          src="/images/coastal-beach-sunrise.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-85 saturate-[1.1]"
        />
      </div>
      <div
        aria-hidden="true"
        className="glow-orb animate-glow-pulse top-[6%] right-[16%] h-80 w-80 bg-[#F29E5C]/35 mix-blend-screen"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#04101A]/82 via-[#071B2A]/82 to-[#04101A]/92"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_18%,rgba(4,16,26,0.5)_100%)]"
      />

      <LeafFall count={10} className="z-[2]" />

      <div className="container-tourism relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <EditorialReveal>
            <p className="glass-pill inline-flex items-center justify-center gap-2.5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-brand-gold-bright">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="rb-shiny-text rb-shiny-gold">Begin Your Journey</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-brand-gold-bright to-brand-primary-bright shadow-[0_0_10px_rgba(242,196,120,0.9)]"
              />
            </p>
          </EditorialReveal>

          <HeadingReveal
            as="h2"
            text="Your Next Unforgettable Journey Starts Here."
            delay={0.05}
            className="mx-auto mt-5 max-w-4xl font-serif text-[clamp(2.4rem,1.8rem+3.1vw,4.35rem)] font-medium leading-[1.05] tracking-[-0.02em] text-white"
          />

          <EditorialReveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-white/82 sm:text-lg">
              Get inspired by Odisha&apos;s destinations, cultural celebrations
              and extraordinary travel experiences.
            </p>
          </EditorialReveal>

          <EditorialReveal delay={0.2} className="mx-auto mt-8 max-w-xl">
            {subscribedEmail ? (
              <div
                role="status"
                aria-live="polite"
                className="glass-dark-strong flex flex-col gap-4 rounded-3xl p-5 text-left sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-gold-bright" />
                  <div className="text-sm">
                    <p className="font-medium text-white">
                      Subscription preview confirmed for{" "}
                      <span className="text-brand-gold-bright">{subscribedEmail}</span>
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/68">
                      Frontend-only demonstration — no external mailing list
                      request was sent.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSubscribedEmail("")}
                  className="rb-star-border shrink-0 cursor-pointer self-start rounded-full border border-white/25 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-brand-gold-bright transition-colors hover:border-white/50 hover:text-white sm:self-center"
                >
                  Change Email
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="glass-dark-strong space-y-3 rounded-3xl p-4 sm:p-5"
              >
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
                    aria-invalid={error ? "true" : undefined}
                    aria-describedby={error ? "newsletter-error" : "newsletter-hint"}
                    className="h-[52px] flex-1 rounded-full border border-white/70 bg-white/95 px-5 text-sm text-foreground shadow-[inset_0_1px_2px_rgba(21,43,60,0.08)] placeholder:text-ink-muted/80 transition-colors focus:border-brand-primary-bright focus:outline-none"
                  />
                  <Magnet className="shrink-0" strength={0.16} maxOffset={6}>
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="h-[52px] w-full px-7 sm:w-auto"
                    >
                      <span>Subscribe</span>
                      <Send className="h-4 w-4" />
                    </Button>
                  </Magnet>
                </div>
                {error ? (
                  <p
                    id="newsletter-error"
                    role="alert"
                    className="px-2 text-left text-xs font-medium text-brand-gold-bright"
                  >
                    {error}
                  </p>
                ) : (
                  <p
                    id="newsletter-hint"
                    className="px-2 text-left text-[11px] text-white/60 sm:text-center"
                  >
                    Seasonal dispatches on festivals, eco retreats and curated
                    travel guides. No spam.
                  </p>
                )}
              </form>
            )}
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import { ChevronDown, HelpCircle, RotateCcw, Search } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import PageHero from "@/components/ui/PageHero";
import { FAQ_CATEGORIES, FAQS } from "@/data/faqs";
import Button from "@/components/ui/Button";

export default function FaqTemplate() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [openId, setOpenId] = useState(FAQS[0].id);

  const filteredFaqs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return FAQS.filter((faq) => {
      const matchCat =
        selectedCategory === "all" || faq.category === selectedCategory;
      const matchQuery =
        !q ||
        faq.question.toLowerCase().includes(q) ||
        faq.answer.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [search, selectedCategory]);

  return (
    <div>
      <PageHero
        eyebrow="Visitor Support"
        title="Frequently Asked Questions"
        subtitle="Quick answers on seasonal timing, airport & rail connectivity, wildlife permits, Eco Retreats, and temple etiquette."
        image="/images/temple-city-heritage.jpg"
        breadcrumbs={[
          { label: "About", href: "/about" },
          { label: "FAQs" },
        ]}
      />

      <section className="section-padding bg-background">
        <div className="container-tourism max-w-4xl space-y-8">
          {/* Search & Category Controls */}
          <div className="space-y-4 rounded-sm border border-border-warm bg-surface-warm p-5">
            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search questions (e.g., permits, airport, Eco Retreat, dress code)..."
                  className="h-11 w-full rounded-sm border border-border-warm bg-background pr-4 pl-10 text-sm text-foreground placeholder:text-ink-muted focus:border-brand-primary focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedCategory("all");
                }}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-border-warm bg-background px-4 text-xs font-semibold uppercase tracking-[0.12em] text-foreground hover:border-brand-primary hover:text-brand-primary cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>

            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {FAQ_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`shrink-0 rounded-sm px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                      active
                        ? "bg-brand-primary text-white"
                        : "border border-border-warm bg-background text-foreground hover:border-brand-primary"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accordion List */}
          {filteredFaqs.length === 0 ? (
            <div className="rounded-sm border border-border-warm bg-surface-warm px-6 py-12 text-center">
              <p className="font-serif text-2xl font-semibold text-foreground">
                No questions matched your search
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Reset filters or reach out to our travel support desk directly.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border-warm rounded-sm border border-border-warm bg-surface-card">
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-warm/55 cursor-pointer sm:px-6 sm:py-5"
                    >
                      <span className="flex items-start gap-3">
                        <HelpCircle className="mt-1 h-4 w-4 shrink-0 text-brand-primary" />
                        <span className="font-serif text-lg font-semibold text-foreground sm:text-xl">
                          {faq.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-ink-muted transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-brand-primary" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-border-warm/60 bg-surface-warm/45 px-5 py-4 pl-12 text-sm leading-relaxed text-ink-muted sm:px-6 sm:pl-13 sm:text-base">
                            {faq.answer}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}

          {/* Still Have Questions CTA */}
          <div className="flex flex-col items-start justify-between gap-4 rounded-sm bg-brand-secondary p-6 text-background sm:flex-row sm:items-center sm:p-8">
            <div className="space-y-1">
              <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
                Still Planning Your Trip?
              </h2>
              <p className="text-sm text-background/80">
                Contact our Bhubaneswar offices or browse our travel essential guides.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button href="/contact" variant="gold">
                Contact Us
              </Button>
              <Button href="/travel-guides/best-time-to-visit" variant="outlineLight">
                Travel Essentials
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

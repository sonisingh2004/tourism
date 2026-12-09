"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Itinerary & Travel Info");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please include a brief message (at least 10 characters).");
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <div className="rounded-sm border border-emerald-200 bg-emerald-50 p-6 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
          <div className="space-y-1">
            <h3 className="font-serif text-xl font-bold text-emerald-950">
              Inquiry Preview Submitted
            </h3>
            <p className="text-sm text-emerald-900">
              Thank you, {name}. Your message regarding <strong>{topic}</strong>{" "}
              was validated in this frontend showcase (no backend email was sent).
            </p>
          </div>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setSent(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error ? (
        <div className="rounded-sm border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-foreground"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="h-11 w-full rounded-sm border border-border-warm bg-background px-3.5 text-sm focus:border-brand-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-foreground"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="h-11 w-full rounded-sm border border-border-warm bg-background px-3.5 text-sm focus:border-brand-primary focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-foreground"
        >
          Inquiry Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="h-11 w-full rounded-sm border border-border-warm bg-background px-3.5 text-sm font-medium focus:border-brand-primary focus:outline-none"
        >
          <option>Itinerary & Travel Info</option>
          <option>Accommodation & Eco Retreats</option>
          <option>Wildlife & Sanctuary Permits</option>
          <option>Tour Operator / Media Inquiry</option>
          <option>Feedback & Visitor Assistance</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-foreground"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your travel dates, circuit interests, or question..."
          className="w-full rounded-sm border border-border-warm bg-background p-3.5 text-sm focus:border-brand-primary focus:outline-none"
        />
      </div>

      <Button type="submit" variant="primary" size="lg">
        <span>Submit Inquiry</span>
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Mail, MessageCircle, MapPin, Phone } from "lucide-react";
import { CONTACT, COURSE_OPTIONS } from "@/lib/site";
import { useEnquiry } from "@/components/EnquiryContext";
import Reveal from "@/components/Reveal";

export default function WhatsappCta() {
  const { selectedCourse, setSelectedCourse } = useEnquiry();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [target, setTarget] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const lines = [
      "New Enquiry — Kanchan IAS Academy",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Interested Course: ${selectedCourse}`,
      `Class / Target Exam: ${target.trim()}`,
      message.trim() ? `Message: ${message.trim()}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n"),
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const inputClass =
    "w-full rounded-xl border border-black/[0.08] bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20";

  return (
    <section id="enquire" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-royal px-7 py-12 sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-40 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(245,150,96,0.55), transparent 70%)",
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full opacity-30 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(212,175,55,0.65), transparent 70%)",
              }}
            />

            <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white">
                  <span className="h-2 w-2 rounded-full bg-terracotta" aria-hidden />
                  Instant WhatsApp Enquiry
                </div>
                <h2 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] leading-[1.06] text-white sm:text-5xl">
                  Book a free counselling session.
                </h2>
                <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-white/85">
                  Share your class or target exam and our team will reply on
                  WhatsApp with batch timings and admission details.
                </p>

                <div className="mt-9 space-y-4 text-sm text-white/90">
                  <a
                    href={`https://wa.me/${CONTACT.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 transition-opacity apple-transition hover:opacity-80"
                  >
                    <MessageCircle className="h-4 w-4 text-terracotta" aria-hidden />
                    {CONTACT.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center gap-3 transition-opacity apple-transition hover:opacity-80"
                  >
                    <Mail className="h-4 w-4 text-terracotta" aria-hidden />
                    {CONTACT.email}
                  </a>
                  <a
                    href={CONTACT.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 transition-opacity apple-transition hover:opacity-80"
                  >
                    <MapPin className="h-4 w-4 text-terracotta" aria-hidden />
                    Gandhidham, Gujarat
                  </a>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-gold/40 bg-white p-6 ambient-card-shadow sm:p-8"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="mb-1.5 block text-xs font-bold text-ink"
                    >
                      Student / Parent Name *
                    </label>
                    <input
                      id="enquiry-name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="mb-1.5 block text-xs font-bold text-ink"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      pattern="[0-9+\s\-]{8,16}"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="enquiry-course"
                    className="mb-1.5 block text-xs font-bold text-ink"
                  >
                    Interested Course *
                  </label>
                  <select
                    id="enquiry-course"
                    required
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className={inputClass}
                  >
                    {COURSE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="enquiry-target"
                    className="mb-1.5 block text-xs font-bold text-ink"
                  >
                    Class / Target Exam *
                  </label>
                  <input
                    id="enquiry-target"
                    required
                    value={target}
                    onChange={(e) => setTarget(e.target.value)}
                    placeholder="e.g. Class 10 CBSE, GPSC, SSC CGL"
                    className={inputClass}
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="enquiry-message"
                    className="mb-1.5 block text-xs font-bold text-ink"
                  >
                    Message <span className="font-medium text-ink-muted">(optional)</span>
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your preparation goals or preferred batch timing"
                    className={inputClass}
                  />
                </div>

                <button
                  type="submit"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-royal px-6 py-3.5 text-sm font-semibold text-white transition-all apple-transition hover:bg-[#12439a]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Send Enquiry on WhatsApp
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>

                {submitted && (
                  <p
                    role="status"
                    className="mt-3 text-center text-xs font-semibold text-royal"
                  >
                    WhatsApp opened with your enquiry. If it did not open, call{" "}
                    <Phone className="inline h-3 w-3" aria-hidden />{" "}
                    {CONTACT.phoneDisplay}.
                  </p>
                )}

                <div className="mt-5 text-center">
                  <a
                    href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                      "Kanchan IAS Academy — Enquiry",
                    )}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted underline decoration-gold/60 underline-offset-4 transition-colors apple-transition hover:text-royal"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden />
                    Prefer email? Write to us
                  </a>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

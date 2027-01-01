"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, Mail, MessageCircle, MapPin, Phone } from "lucide-react";
import { CONTACT, COURSE_OPTIONS } from "@/lib/site";
import { useEnquiry } from "@/components/EnquiryContext";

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
    "w-full rounded-lg border border-ink/20 bg-white px-4 py-3 text-base text-[#141413] placeholder:text-[#575753] focus:border-royal focus:outline-none focus:ring-2 focus:ring-royal/20";

  return (
    <section id="enquire" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <h2 className="text-4xl md:text-6xl font-normal tracking-[-0.02em] leading-[1.08] text-[#141413]">
                Book a free counselling session
              </h2>
              <p className="mt-5 max-w-[48ch] text-base md:text-lg leading-relaxed text-[#2E2E2C]">
                Share your class or target exam and our team will reply on
                WhatsApp with batch timings and admission details.
              </p>

              <div className="mt-9 space-y-4 text-base text-[#2E2E2C]">
                <a
                  href={`https://wa.me/${CONTACT.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors apple-transition hover:text-royal"
                >
                  <MessageCircle className="h-4 w-4 text-royal" aria-hidden />
                  {CONTACT.phoneDisplay}
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 transition-colors apple-transition hover:text-royal"
                >
                  <Mail className="h-4 w-4 text-royal" aria-hidden />
                  {CONTACT.email}
                </a>
                <a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors apple-transition hover:text-royal"
                >
                  <MapPin className="h-4 w-4 text-royal" aria-hidden />
                  Gandhidham, Gujarat
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="rounded-[28px] bg-panel p-7 sm:p-9">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="mb-1.5 block text-sm font-medium text-[#141413]"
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
                    className="mb-1.5 block text-sm font-medium text-[#141413]"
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
                  className="mb-1.5 block text-sm font-medium text-[#141413]"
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
                  className="mb-1.5 block text-sm font-medium text-[#141413]"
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
                  className="mb-1.5 block text-sm font-medium text-[#141413]"
                >
                  Message <span className="font-normal text-[#575753]">(optional)</span>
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
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal px-6 py-3.5 text-sm font-semibold text-white transition-colors apple-transition hover:bg-[#12439a]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Send Enquiry on WhatsApp
                <ArrowRight className="h-4 w-4" aria-hidden />
              </button>

              {submitted && (
                <p
                  role="status"
                  className="mt-3 text-center text-sm font-medium text-royal"
                >
                  WhatsApp opened with your enquiry. If it did not open, call{" "}
                  <Phone className="inline h-3.5 w-3.5" aria-hidden />{" "}
                  {CONTACT.phoneDisplay}.
                </p>
              )}

              <div className="mt-5 text-center">
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(
                    "Kanchan IAS Academy — Enquiry",
                  )}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-royal transition-colors apple-transition hover:text-[#12439a]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden />
                  Prefer email? Write to us
                </a>
              </div>
            </form>
          </div>
      </div>
    </section>
  );
}

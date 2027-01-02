"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT, COURSE_OPTIONS } from "@/lib/site";
import { useEnquiry } from "@/components/EnquiryContext";

const PROGRAMS = [
  { label: "Classes 6 to 10 (CBSE/ICSE)", course: COURSE_OPTIONS[0] },
  { label: "Classes 11 & 12 Humanities", course: COURSE_OPTIONS[1] },
  { label: "UPSC & GPSC", course: COURSE_OPTIONS[3] },
  { label: "Banking (IBPS/SBI)", course: COURSE_OPTIONS[4] },
  { label: "SSC (CGL/CHSL)", course: COURSE_OPTIONS[5] },
  { label: "CTET & TET", course: COURSE_OPTIONS[6] },
  { label: "CUET & CLAT", course: COURSE_OPTIONS[2] },
] as const;

export default function WhatsappCta() {
  const { selectedCourse, setSelectedCourse } = useEnquiry();
  const [name, setName] = useState("");

  const selectedProgram =
    PROGRAMS.find((program) => program.course === selectedCourse) ??
    PROGRAMS[0];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const lines = [
      "Hello Kanchan IAS Academy,",
      `I would like to enquire about ${selectedProgram.label} batch timings and counselling in Gandhidham.`,
      trimmedName ? `Name: ${trimmedName}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n"),
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="enquire"
      className="mx-auto mb-20 w-full max-w-5xl px-6"
    >
      <span id="contact" className="sr-only" aria-hidden="true" />
      <div className="cta-panel rounded-3xl bg-[#1755bf] p-8 text-white md:p-14">
        <h2 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-white md:text-6xl">
          Begin your preparation with personal guidance.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
          Select a program below to message Kanchan IAS Academy directly on
          WhatsApp for offline batch timings and counselling in Gandhidham.
        </p>

        <div
          role="group"
          aria-label="Select a program"
          className="mt-9 flex flex-wrap gap-2.5"
        >
          {PROGRAMS.map((program) => {
            const active = selectedCourse === program.course;
            return (
              <button
                key={program.course}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCourse(program.course)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  active
                    ? "border-[#F4EDE4] bg-[#F4EDE4] font-semibold text-[#141413]"
                    : "border-white/25 bg-white/12 text-white hover:bg-white/20"
                }`}
              >
                {program.label}
              </button>
            );
          })}
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="enquiry-name" className="sr-only">
            Student or Parent Name (optional)
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Student or Parent Name (optional)"
            className="min-w-0 flex-1 rounded-full border border-white/25 bg-white/12 px-5 py-3.5 text-base text-white placeholder:text-white/60 transition-colors duration-200 focus:border-white focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#F4EDE4] px-7 py-3.5 text-sm font-semibold text-[#141413] transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Chat on WhatsApp
            <span aria-hidden="true">→</span>
          </button>
        </form>

        <div className="mt-10 flex flex-wrap gap-6 border-t border-white/15 pt-6 text-sm text-white/80">
          <a
            href={`tel:+${CONTACT.whatsappNumber}`}
            className="inline-flex items-center gap-2 rounded-sm transition-colors duration-200 hover:text-white"
          >
            <Phone className="h-4 w-4" aria-hidden />
            {CONTACT.phoneDisplay}
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="inline-flex items-center gap-2 rounded-sm transition-colors duration-200 hover:text-white"
          >
            <Mail className="h-4 w-4" aria-hidden />
            {CONTACT.email}
          </a>
          <a
            href={CONTACT.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm transition-colors duration-200 hover:text-white"
          >
            <MapPin className="h-4 w-4" aria-hidden />
            Gandhidham, Gujarat
          </a>
        </div>
      </div>
    </section>
  );
}

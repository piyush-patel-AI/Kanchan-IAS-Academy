"use client";

import { useState } from "react";
import { ArrowRight, BookOpenCheck, Landmark, Layers3 } from "lucide-react";
import { useEnquiry } from "@/components/EnquiryContext";
import Reveal from "@/components/Reveal";

type TabKey = "school" | "competitive";

interface CourseCard {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  course: string;
}

const TABS: Record<TabKey, { label: string; caption: string; cards: CourseCard[] }> = {
  school: {
    label: "School & Foundation (Classes 6th–12th)",
    caption: "Concept clarity, steady study habits, and confident board results.",
    cards: [
      {
        title: "School Education",
        subtitle: "Classes 6th–10th",
        description:
          "CBSE & ICSE concept-based academic focus with digital board explanations, weekly practice, and individual attention.",
        tags: ["CBSE", "ICSE", "Classes 6th–10th"],
        course: "School Education (Classes 6th–10th)",
      },
      {
        title: "Senior Secondary Humanities",
        subtitle: "Classes 11th & 12th",
        description:
          "Dedicated humanities coaching and board exam preparation with structured answer-writing and syllabus completion.",
        tags: ["Class 11th", "Class 12th", "Humanities"],
        course: "Senior Secondary Humanities (Classes 11th & 12th)",
      },
      {
        title: "Foundation & Entrance",
        subtitle: "Early preparation",
        description:
          "Early foundation building alongside focused CUET and CLAT preparation for students aiming at competitive pathways.",
        tags: ["CUET", "CLAT", "Foundation"],
        course: "Foundation & Entrance (CUET / CLAT)",
      },
    ],
  },
  competitive: {
    label: "Government & Competitive Exams",
    caption: "Disciplined classroom mentorship for 13 exam categories.",
    cards: [
      {
        title: "Civil Services",
        subtitle: "UPSC · State PCS · GPSC",
        description:
          "GS foundation, current affairs, and answer-writing practice built around Gujarat and national civil service patterns.",
        tags: ["UPSC", "GPSC", "State PCS"],
        course: "Civil Services (UPSC / GPSC / State PCS)",
      },
      {
        title: "Banking Examinations",
        subtitle: "IBPS · SBI",
        description:
          "PO and Clerk preparation covering quantitative aptitude, reasoning, English, and banking awareness with timed mocks.",
        tags: ["IBPS PO", "SBI PO", "Clerk"],
        course: "Banking Examinations (IBPS / SBI)",
      },
      {
        title: "SSC Examinations",
        subtitle: "CGL · CHSL",
        description:
          "Pattern-aware classroom drilling for SSC CGL and CHSL with speed-building exercises and previous-year analysis.",
        tags: ["SSC CGL", "SSC CHSL"],
        course: "SSC Examinations (CGL / CHSL)",
      },
      {
        title: "Teaching Examinations",
        subtitle: "CTET · TET · KVS · NVS",
        description:
          "Pedagogy, child development, and subject-specific preparation for CTET, State TET, KVS, and NVS teaching exams.",
        tags: ["CTET", "State TET", "KVS", "NVS"],
        course: "Teaching Examinations (CTET / TET / KVS / NVS)",
      },
    ],
  },
};

export default function CourseTabs() {
  const [active, setActive] = useState<TabKey>("school");
  const { scrollToEnquiry } = useEnquiry();
  const tab = TABS[active];

  return (
    <section id="courses" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal">
              Course Pathways
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-ink sm:text-5xl">
              Choose your path. Build your discipline.
            </h2>
            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-muted">
              Every batch is taught offline in Gandhidham with a clear syllabus
              plan, regular assessment, and personal guidance.
            </p>
          </div>
        </Reveal>

        <div
          role="tablist"
          aria-label="Course categories"
          className="mt-12 flex flex-wrap gap-2.5 rounded-2xl border border-black/[0.06] bg-white p-2 ambient-card-shadow"
        >
          {(Object.keys(TABS) as TabKey[]).map((key) => {
            const isActive = active === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                id={`tab-${key}`}
                aria-selected={isActive}
                aria-controls="course-panel"
                onClick={() => setActive(key)}
                className={`flex-1 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all apple-transition sm:text-base ${
                  isActive
                    ? "bg-royal text-white shadow-[0_10px_24px_-12px_rgba(23,85,191,0.7)]"
                    : "text-ink-muted hover:bg-canvas hover:text-royal"
                }`}
              >
                {TABS[key].label}
              </button>
            );
          })}
        </div>

        <div
          id="course-panel"
          role="tabpanel"
          aria-labelledby={`tab-${active}`}
          className="mt-8"
        >
          <p className="mb-6 text-sm font-medium text-ink-muted">{tab.caption}</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tab.cards.map((card, index) => {
              const Icon = index % 3 === 0 ? BookOpenCheck : index % 3 === 1 ? Layers3 : Landmark;
              return (
                <article
                  key={card.title}
                  className="group flex flex-col rounded-2xl border border-black/[0.06] bg-white p-7 ambient-card-shadow transition-transform apple-transition hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold/40 bg-canvas text-royal">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta-deep">
                      {card.subtitle}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-bold tracking-[-0.02em] text-ink">
                    {card.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">
                    {card.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-black/[0.06] bg-canvas px-2.5 py-1 text-[11px] font-semibold text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollToEnquiry(card.course)}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-royal transition-all apple-transition group-hover:gap-3"
                  >
                    Enquire for Batch
                    <ArrowRight className="h-4 w-4" aria-hidden />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

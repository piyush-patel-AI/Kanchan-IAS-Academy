"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useEnquiry } from "@/components/EnquiryContext";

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
    label: "School and Foundation (Classes 6 to 12)",
    caption: "Concept clarity, steady study habits, and confident board results.",
    cards: [
      {
        title: "School Education",
        subtitle: "Classes 6 to 10",
        description:
          "CBSE and ICSE concept-based academic focus with digital board explanations, weekly practice, and individual attention.",
        tags: ["CBSE", "ICSE", "Classes 6 to 10"],
        course: "School Education (Classes 6 to 10)",
      },
      {
        title: "Senior Secondary Humanities",
        subtitle: "Classes 11 and 12",
        description:
          "Dedicated humanities coaching and board exam preparation with structured answer-writing and syllabus completion.",
        tags: ["Classes 11 and 12", "Humanities"],
        course: "Senior Secondary Humanities (Classes 11 and 12)",
      },
      {
        title: "Foundation and Entrance",
        subtitle: "Early preparation",
        description:
          "Early foundation building alongside focused CUET and CLAT preparation for students aiming at competitive pathways.",
        tags: ["CUET", "CLAT", "Foundation"],
        course: "Foundation and Entrance (CUET / CLAT)",
      },
    ],
  },
  competitive: {
    label: "Government and Competitive Exams",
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
    <section id="courses" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl md:text-6xl font-normal tracking-[-0.02em] leading-[1.08] text-[#141413]">
            Build a strong foundation for Classes 6 to 12 and beyond
          </h2>
          <p className="mt-5 max-w-[60ch] text-base md:text-lg leading-relaxed text-[#2E2E2C]">
            Every batch is taught offline in Gandhidham with a clear syllabus
            plan, regular assessment, and personal guidance.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Course categories"
          className="mt-12 flex flex-wrap gap-3"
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
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors apple-transition sm:text-base ${
                  isActive
                    ? "border border-royal bg-royal text-white"
                    : "text-[#2E2E2C] hover:text-royal"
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
          <p className="mb-6 text-base text-[#2E2E2C]">{tab.caption}</p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tab.cards.map((card) => (
              <article
                key={card.title}
                className="group flex flex-col rounded-[24px] bg-panel p-7"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-[#2E2E2C]">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta-deep"
                    aria-hidden
                  />
                  {card.subtitle}
                </div>

                <h3 className="mt-5 text-xl md:text-2xl font-semibold tracking-tight text-[#141413]">
                  {card.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-[#2E2E2C]">
                  {card.description}
                </p>

                <p className="mt-5 text-sm text-[#2E2E2C]">{card.tags.join(" · ")}</p>

                <button
                  type="button"
                  onClick={() => scrollToEnquiry(card.course)}
                  className="mt-7 inline-flex items-center gap-2 self-start text-sm font-semibold text-royal transition-all apple-transition group-hover:gap-3"
                >
                  Enquire for Batch
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

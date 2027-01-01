"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useEnquiry } from "@/components/EnquiryContext";

type TabKey = "school" | "competitive";

interface CourseRow {
  index: string;
  title: string;
  description: string;
  scope: string;
  course: string;
}

const TABS: Record<
  TabKey,
  { label: string; rows: CourseRow[] }
> = {
  school: {
    label: "School and Foundation (Classes 6 to 12)",
    rows: [
      {
        index: "01",
        title: "School Education (Classes 6 to 10)",
        description:
          "CBSE and ICSE concept-based academic focus with digital board explanations, weekly practice, and individual attention.",
        scope: "CBSE · ICSE · Classes 6 to 10",
        course: "School Education (Classes 6 to 10)",
      },
      {
        index: "02",
        title: "Senior Secondary Humanities (Classes 11 and 12)",
        description:
          "Dedicated humanities coaching and board exam preparation with structured answer-writing practice and syllabus completion.",
        scope: "Humanities · Classes 11 and 12",
        course: "Senior Secondary Humanities (Classes 11 and 12)",
      },
      {
        index: "03",
        title: "Foundation and Entrance (CUET & CLAT)",
        description:
          "Early foundation building alongside focused CUET and CLAT preparation for students aiming at competitive undergraduate pathways.",
        scope: "CUET · CLAT · Foundation",
        course: "Foundation and Entrance (CUET / CLAT)",
      },
    ],
  },
  competitive: {
    label: "Government and Competitive Exams",
    rows: [
      {
        index: "01",
        title: "Civil Services (UPSC, GPSC & State PCS)",
        description:
          "Comprehensive prelims, mains, and current affairs mentorship built around disciplined offline study.",
        scope: "UPSC · GPSC · State PCS",
        course: "Civil Services (UPSC / GPSC / State PCS)",
      },
      {
        index: "02",
        title: "Banking Examinations (IBPS & SBI)",
        description:
          "Speed, accuracy, and quantitative/reasoning mastery for PO and Clerk aspirants.",
        scope: "IBPS PO · SBI PO · Clerk",
        course: "Banking Examinations (IBPS / SBI)",
      },
      {
        index: "03",
        title: "SSC Examinations (CGL & CHSL)",
        description:
          "Complete tier-wise syllabus coverage with regular offline mock tests and personal analysis.",
        scope: "SSC CGL · SSC CHSL",
        course: "SSC Examinations (CGL / CHSL)",
      },
      {
        index: "04",
        title: "Teaching Examinations (CTET, State TET, KVS & NVS)",
        description:
          "Pedagogy, child development, and subject preparation led by a C.TET-qualified educator.",
        scope: "CTET · State TET · KVS · NVS",
        course: "Teaching Examinations (CTET / TET / KVS / NVS)",
      },
    ],
  },
};

export default function CourseTabs() {
  const [active, setActive] = useState<TabKey>("school");
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollToEnquiry } = useEnquiry();
  const tab = TABS[active];

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const panel = root.querySelector<HTMLElement>("#course-panel");
      if (!panel) return;
      const rules = gsap.utils.toArray<HTMLElement>(".course-rule", panel);
      if (!rules.length) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          rules,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: "left center",
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: panel,
              start: "top 82%",
              toggleActions: "play none none none",
              once: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [active] },
  );

  return (
    <section
      id="courses"
      ref={sectionRef}
      className="mx-auto max-w-5xl px-6 pb-28 pt-32 md:pt-40"
    >
      <div className="max-w-3xl">
        <h2 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-[#141413] md:text-6xl">
          Build a strong foundation for Classes 6 to 12 and beyond
        </h2>
        <p className="mt-4 max-w-xl text-base text-[#2E2E2C] md:text-lg">
          Every batch is taught offline in Gandhidham with a clear syllabus plan,
          regular assessment, and personal guidance.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Course categories"
        className="mb-12 mt-10 flex flex-wrap gap-3"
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
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:text-base ${
                isActive
                  ? "bg-royal text-white"
                  : "bg-transparent text-[#141413] hover:bg-black/[0.04]"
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
      >
        <ol className="course-index list-none">
          {tab.rows.map((row) => (
            <li
              key={row.course}
              className="course-row group relative transition-opacity duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              <span
                aria-hidden="true"
                className="course-rule block origin-left border-t border-black/15"
              />
              <div className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 gap-y-5 py-8 md:grid-cols-[3.5rem_minmax(0,1fr)_auto] md:gap-x-8 md:py-10">
                <span className="col-start-1 row-start-1 pt-1 font-sans text-sm font-medium tracking-widest text-[#C86D3B] md:pt-1.5 md:text-base">
                  {row.index}
                </span>

                <div className="col-start-2 row-start-1 min-w-0">
                  <h3 className="course-title font-serif text-2xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#141413] transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:text-4xl">
                    {row.title}
                  </h3>
                  <p className="mt-4 max-w-lg font-sans text-base leading-relaxed text-[#2E2E2C]">
                    {row.description}
                  </p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#57534E]">
                    {row.scope}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => scrollToEnquiry(row.course)}
                  className="col-start-2 row-start-2 inline-flex items-center justify-self-start gap-1.5 font-sans text-sm font-medium text-[#1755bf] transition-colors duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[#12439a] md:col-start-3 md:row-start-1 md:justify-self-end md:self-start md:pt-2"
                >
                  Enquire for Batch
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  >
                    →
                  </span>
                </button>
              </div>
            </li>
          ))}
        </ol>
        <div
          aria-hidden="true"
          className="course-rule origin-left border-t border-black/15"
        />
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "@/components/Reveal";

const FAQS = [
  {
    question: "Does Kanchan IAS Academy offer online classes?",
    answer:
      "No. Kanchan IAS Academy is dedicated to offline classroom teaching in Gandhidham, Gujarat. Being physically present in class keeps students focused, allows immediate doubt resolution, and builds consistent study discipline.",
  },
  {
    question: "Which classes and competitive exams do you cover?",
    answer:
      "We teach Classes 6th–10th (CBSE & ICSE), Classes 11th & 12th Humanities, and competitive preparation for UPSC, GPSC, State PCS, IBPS/SBI Banking, SSC CGL/CHSL, CTET/TET, KVS, NVS, CUET & CLAT.",
  },
  {
    question: "How can I enquire about batch timings and admissions?",
    answer:
      "Use the instant WhatsApp enquiry form below, or call/WhatsApp us directly at +91 93587 92904. We will share current batch timings, fee details, and the right starting point for your class or target exam.",
  },
  {
    question: "What makes your classroom teaching approach different?",
    answer:
      "20+ years of experience, digital board teaching for visual concept clarity, small focused offline batches, regular testing, and personalized guidance from the founder — all aimed at steady academic confidence rather than rote learning.",
  },
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal">
              Frequently Asked
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-ink sm:text-5xl">
              Clear answers, before you visit.
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 space-y-3">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={item.question} delay={index * 0.05}>
                <div className="rounded-2xl border border-black/[0.06] bg-white ambient-card-shadow">
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[15px] font-bold text-ink sm:px-7 sm:text-base"
                    >
                      {item.question}
                      <Plus
                        className={`h-5 w-5 shrink-0 text-royal transition-transform apple-transition ${
                          isOpen ? "rotate-45" : "rotate-0"
                        }`}
                        aria-hidden
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-answer-${index}`}
                    className={`grid transition-[grid-template-rows,opacity] apple-transition ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm leading-relaxed text-ink-muted sm:px-7 sm:text-[15px]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

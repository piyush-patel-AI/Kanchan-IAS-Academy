"use client";

import { useState } from "react";
import { Plus } from "lucide-react";

const FAQS = [
  {
    question: "Does Kanchan IAS Academy offer online classes?",
    answer:
      "No. Kanchan IAS Academy is dedicated to offline classroom teaching in Gandhidham, Gujarat. Being physically present in class keeps students focused, allows immediate doubt resolution, and builds consistent study discipline.",
  },
  {
    question: "Which classes and competitive exams do you cover?",
    answer:
      "We teach Classes 6 to 10 (CBSE and ICSE), Classes 11 and 12 Humanities, and competitive preparation for UPSC, GPSC, State PCS, IBPS/SBI Banking, SSC CGL/CHSL, CTET/TET, KVS, NVS, CUET and CLAT.",
  },
  {
    question: "How can I enquire about batch timings and admissions?",
    answer:
      "Use the instant WhatsApp enquiry form below, or call or WhatsApp us directly at +91 93587 92904. We will share current batch timings, fee details, and the right starting point for your class or target exam.",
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
    <section id="faq" className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl md:text-6xl font-normal tracking-[-0.02em] leading-[1.08] text-[#141413]">
            Get clear answers before you visit
          </h2>
        </div>

        <div className="mt-14 space-y-8">
          {FAQS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="flex w-full items-center justify-between gap-4 text-left text-lg font-semibold tracking-tight text-[#141413] sm:text-xl"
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
                    <p className="max-w-[65ch] pt-3 text-base leading-relaxed text-[#2E2E2C]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

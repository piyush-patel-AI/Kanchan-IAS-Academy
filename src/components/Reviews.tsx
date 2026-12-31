import { Quote, ShieldCheck, Users } from "lucide-react";
import Reveal from "@/components/Reveal";

// Editable placeholder testimonials — replace with verified student/parent quotes.
const TESTIMONIALS = [
  {
    quote:
      "My daughter's CBSE fundamentals became genuinely clear after joining the Class 9 batch. The digital board made difficult chapters easy to follow, and her confidence in maths and science improved steadily.",
    author: "Parent of a Class 9 student",
    context: "CBSE · Gandhidham",
  },
  {
    quote:
      "The GPSC classroom gave me a study rhythm I could actually sustain. Regular tests, current-affairs discussions, and personal feedback kept me accountable every week.",
    author: "GPSC aspirant",
    context: "Competitive Exams · Gandhidham",
  },
  {
    quote:
      "Concepts are explained patiently rather than rushed through. Offline batches mean I can ask questions immediately, and the small classroom helps everyone stay focused.",
    author: "Class 11 Humanities student",
    context: "Senior Secondary · Gandhidham",
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal">
                Student &amp; Parent Voices
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-ink sm:text-5xl">
                Trust built one classroom at a time.
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-gold/50 bg-white px-4 py-2.5 text-xs font-semibold text-ink">
                <ShieldCheck className="h-4 w-4 text-royal" aria-hidden />
                100% Pass Result
              </div>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-black/[0.06] bg-white px-4 py-2.5 text-xs font-semibold text-ink">
                <Users className="h-4 w-4 text-terracotta-deep" aria-hidden />
                Offline Focused Batches
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, index) => (
            <Reveal key={item.author} delay={index * 0.08} className="h-full">
              <figure className="flex h-full flex-col rounded-2xl border border-black/[0.06] bg-white p-7 ambient-card-shadow">
                <Quote
                  className="h-6 w-6 text-terracotta-deep"
                  aria-hidden
                />
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-ink sm:text-[15px]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-7 border-t border-black/[0.06] pt-5">
                  <p className="text-sm font-bold text-ink">{item.author}</p>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    {item.context}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-8 grid gap-4 rounded-2xl border border-gold/50 bg-white px-8 py-8 sm:grid-cols-2 sm:gap-8">
            <div>
              <p className="text-3xl font-extrabold tracking-[-0.03em] text-royal sm:text-4xl">
                100%
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                Student Pass Result
              </p>
            </div>
            <div>
              <p className="text-3xl font-extrabold tracking-[-0.03em] text-royal sm:text-4xl">
                Offline
              </p>
              <p className="mt-1 text-sm font-semibold text-ink">
                Focused Classroom Batches in Gandhidham
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

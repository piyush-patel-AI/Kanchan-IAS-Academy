import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { CONTACT } from "@/lib/site";
import Reveal from "@/components/Reveal";

export default function FounderCard() {
  return (
    <section id="founder" className="py-24 lg:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-white ambient-card-shadow">
            <div className="grid items-center gap-10 p-7 sm:p-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 lg:p-14">
              <div className="rounded-2xl border border-gold/70 bg-canvas p-3">
                <div className="overflow-hidden rounded-xl">
                  <Image
                    src={CONTACT.founderPhoto}
                    alt="Kanchan Sariyala, Founder & Educator at Kanchan IAS Academy"
                    width={420}
                    height={500}
                    className="h-[360px] w-full object-cover object-top sm:h-[440px]"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-royal">
                  Founder Spotlight
                </p>
                <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] leading-[1.08] text-ink sm:text-5xl">
                  Kanchan Sariyala
                </h2>
                <p className="mt-2 text-sm font-semibold text-terracotta-deep">
                  Founder &amp; Educator
                </p>

                <div className="mt-6 inline-flex flex-wrap items-center gap-2 rounded-xl border border-gold/50 bg-canvas px-4 py-3 text-sm font-semibold text-ink">
                  <GraduationCap className="h-4 w-4 text-royal" aria-hidden />
                  B.Sc. &middot; B.Ed. &middot; M.A. Sociology &middot; C.TET
                </div>

                <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-ink-muted">
                  Kanchan Sariyala built Kanchan IAS Academy around a simple
                  conviction: when concepts are clear and study habits are
                  consistent, students stop memorising under pressure and start
                  thinking with confidence.
                </p>
                <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink-muted">
                  With over 20 years of classroom experience in Gandhidham, she
                  mentors students through disciplined offline teaching, digital
                  board clarity, and individual attention across school boards
                  and competitive exams.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

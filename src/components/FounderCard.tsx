import Image from "next/image";
import { CONTACT } from "@/lib/site";

export default function FounderCard() {
  return (
    <section id="founder" className="py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <div className="overflow-hidden rounded-[24px] bg-panel">
            <Image
              src={CONTACT.founderPhoto}
              alt="Kanchan Sariyala, Founder and Educator at Kanchan IAS Academy"
              width={420}
              height={500}
              className="h-[380px] w-full object-cover object-top sm:h-[460px]"
            />
          </div>

          <div>
            <h2 className="text-4xl md:text-6xl font-normal tracking-[-0.02em] leading-[1.08] text-[#141413]">
              Learn from Kanchan Sariyala&apos;s 20+ years of teaching
            </h2>
            <p className="mt-4 text-base font-medium text-[#2E2E2C]">
              Founder and Educator &middot; B.Sc. &middot; B.Ed. &middot; M.A.
              Sociology &middot; C.TET
            </p>

            <p className="mt-7 max-w-[62ch] text-base md:text-lg leading-relaxed text-[#2E2E2C]">
              Kanchan Sariyala built Kanchan IAS Academy around a simple
              conviction: when concepts are clear and study habits are
              consistent, students stop memorising under pressure and start
              thinking with confidence.
            </p>
            <p className="mt-4 max-w-[62ch] text-base md:text-lg leading-relaxed text-[#2E2E2C]">
              With over 20 years of classroom experience in Gandhidham, she
              mentors students through disciplined offline teaching, digital
              board clarity, and individual attention across school boards and
              competitive exams.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

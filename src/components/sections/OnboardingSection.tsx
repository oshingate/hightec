import { GsapReveal } from "@/components/animations/GsapReveal";
import { GsapStagger } from "@/components/animations/GsapStagger";

const onboardingSteps = [
  "Initial call & requirement gathering",
  "Site details & feasibility inputs",
  "DPR + scheme/loan alignment",
  "Submission + follow-ups",
] as const;

export function OnboardingSection() {
  return (
    <section id="onboarding" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div className="rounded-3xl bg-[var(--primary)] px-8 py-10 text-white shadow-sm sm:px-10">
        <GsapReveal>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight">Client Onboarding</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-white/90">
              We keep onboarding simple and transparent—so you know what happens next
              and what documents are needed.
            </p>
          </div>
        </GsapReveal>

        <GsapStagger className="mt-8" y={16}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {onboardingSteps.map((step, idx) => (
              <div
                key={step}
                data-gsap-item
                className="rounded-2xl bg-white/10 p-5 transition-all hover:-translate-y-1 hover:bg-white/15"
              >
                <p className="text-xs font-semibold tracking-widest text-white/70">
                  STEP {String(idx + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-sm font-semibold leading-6">{step}</p>
              </div>
            ))}
          </div>
        </GsapStagger>
      </div>
    </section>
  );
}

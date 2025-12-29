import { GsapReveal } from "@/components/animations/GsapReveal";
import { GsapStagger } from "@/components/animations/GsapStagger";

const schemeSupport = [
  "Subsidy advisory",
  "Documentation support",
  "Application filing",
  "Inspection readiness",
  "Loan coordination",
  "Post-sanction support",
] as const;

export function SchemesSection() {
  return (
    <section id="schemes" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm dark:bg-slate-950 sm:p-10">
        <GsapReveal>
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--primary)]">
              Schemes
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700 dark:text-slate-200">
              We help you identify the right government and private schemes for your
              project, and assist with documentation, compliance, and end-to-end
              coordination.
            </p>
          </div>
        </GsapReveal>

        <GsapStagger className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {schemeSupport.map((item) => (
              <div
                key={item}
                data-gsap-item
                className="rounded-2xl border border-black/5 bg-[color:var(--muted)]/40 p-5 text-sm font-medium text-slate-700 shadow-sm transition-all hover:-translate-y-1 hover:bg-[color:var(--muted)]/60 hover:shadow-md dark:border-white/10 dark:text-slate-100"
              >
                {item}
              </div>
            ))}
          </div>
        </GsapStagger>
      </div>
    </section>
  );
}

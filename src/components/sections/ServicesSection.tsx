import { GsapReveal } from "@/components/animations/GsapReveal";
import { GsapStagger } from "@/components/animations/GsapStagger";

const services = [
  "Customized Detailed Project Reports",
  "Bank Loan Consultancy",
  "Availing Subsidy",
  "Personalised Guidance",
  "Tech Support",
  "Buy Back Support",
] as const;

export function ServicesSection() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <GsapReveal>
        <div className="flex items-start justify-between gap-8">
          <div>
            <p className="text-xs font-semibold tracking-widest text-slate-500">
              Shingate &amp; Co.
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[var(--primary)]">
              Our Services
            </h2>
          </div>
          <div className="hidden h-2 w-28 rounded bg-[var(--accent)] sm:block" />
        </div>
      </GsapReveal>

      <GsapStagger className="mt-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((title) => (
            <div
              key={title}
              data-gsap-item
              className="relative overflow-hidden rounded-2xl bg-[var(--primary)] p-7 text-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="absolute right-0 top-0 h-14 w-14 bg-[color:var(--accent)]/90" />
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 hover:opacity-100" />
              <h3 className="text-lg font-semibold leading-7">{title}</h3>
            </div>
          ))}
        </div>
      </GsapStagger>
    </section>
  );
}

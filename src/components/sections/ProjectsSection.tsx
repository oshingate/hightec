import { GsapReveal } from "@/components/animations/GsapReveal";
import { GsapStagger } from "@/components/animations/GsapStagger";

const projects = [
  "Polyhouse project",
  "Shed net project",
  "Warehouse project",
  "Cold storage project",
] as const;

export function ProjectsSection() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <GsapReveal>
        <div className="flex items-start justify-between gap-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-[var(--primary)]">
              Projects
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700 dark:text-slate-200">
              Common project types we support—from planning to execution.
            </p>
          </div>
          <div className="hidden h-2 w-28 rounded bg-[var(--accent)] sm:block" />
        </div>
      </GsapReveal>

      <GsapStagger className="mt-10">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p) => (
            <div
              key={p}
              data-gsap-item
              className="rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-slate-950"
            >
              <div className="h-10 w-10 rounded-xl bg-[color:var(--accent)]/25" />
              <p className="mt-4 font-semibold text-slate-900 dark:text-white">
                {p}
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-200">
                Feasibility, DPR, subsidy/loan support and technical planning.
              </p>
            </div>
          ))}
        </div>
      </GsapStagger>
    </section>
  );
}

import { GsapReveal } from "@/components/animations/GsapReveal";

export function MissionSection() {
  return (
    <section id="mission" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm dark:bg-slate-950 sm:p-10">
        <GsapReveal>
          <div className="flex items-start justify-between gap-8">
            <div>
              <h2 className="text-4xl font-extrabold tracking-tight text-[var(--primary)]">
                Mission &amp; Vision
              </h2>
            </div>
            <div className="hidden h-2 w-28 rounded bg-[var(--accent)] sm:block" />
          </div>
        </GsapReveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <GsapReveal delay={0.06}>
              <div>
                <h3 className="text-2xl font-extrabold text-[var(--primary)]">
                  Mission
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-700 dark:text-slate-200">
                  Driven by the mission to help farmers increase productivity and
                  income. We provide innovative solutions and expert guidance
                  tailored to unique client needs, creating positive impact across
                  the agricultural community.
                </p>

                <h3 className="mt-10 text-2xl font-extrabold text-[var(--primary)]">
                  Vision
                </h3>
                <p className="mt-4 text-base leading-7 text-slate-700 dark:text-slate-200">
                  To revolutionize agriculture by empowering farmers with innovative
                  solutions, advanced technologies and expert consultancy—ensuring
                  sustainable growth and prosperity.
                </p>
              </div>
            </GsapReveal>
          </div>

          <div className="lg:col-span-7">
            <GsapReveal delay={0.12}>
              <img
                src="/mission-placeholder.svg"
                alt="Mission and Vision"
                className="h-auto w-full rounded-2xl"
              />
            </GsapReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

import { GsapReveal } from "@/components/animations/GsapReveal";

export function AboutSection() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <GsapReveal>
            <div className="flex items-start gap-4">
              <div className="h-1 w-14 rounded bg-[var(--accent)]" />
              <div>
                <p className="text-xs font-semibold tracking-widest text-slate-500">
                  Shingate &amp; Co.
                </p>
                <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[var(--primary)]">
                  About Us
                </h2>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <img
                src="/avatar-placeholder.svg"
                alt="Profile"
                className="h-16 w-16 rounded-full"
              />
              <div>
                <p className="text-sm font-semibold">Tushar Shingate</p>
                <p className="text-sm text-slate-600">Founder</p>
              </div>
            </div>
          </GsapReveal>
        </div>

        <div className="lg:col-span-8">
          <GsapReveal delay={0.06}>
            <div className="rounded-2xl bg-white p-8 shadow-sm dark:bg-slate-950">
              <p className="text-base leading-7 text-slate-700 dark:text-slate-200">
                Hi-Tech Agro Consultancy is an agriculture-based consulting firm.
                With more than <b>23+ years</b> of industry experience, we support farmers and
                agribusinesses with modern agriculture practices, innovative
                solutions, and expert guidance to improve productivity,
                profitability and long-term sustainability.
              </p>

              <div className="mt-8 overflow-hidden rounded-2xl">
                <div className="h-56 w-full bg-[linear-gradient(135deg,rgba(10,47,115,.18),rgba(98,192,223,.25))]" />
              </div>
            </div>
          </GsapReveal>
        </div>
      </div>
    </section>
  );
}

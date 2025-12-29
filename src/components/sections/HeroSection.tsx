import { GsapReveal } from "@/components/animations/GsapReveal";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/hero-greenhouse.jpg"
          alt="Hi-Tech Agro Consultancy"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      <div className="relative">
        <div className="mx-auto grid min-h-[520px] max-w-6xl items-center px-4 py-14 sm:px-6 lg:py-20">
          <div className="max-w-3xl">
            <GsapReveal triggerOnScroll={false} y={22} duration={0.9}>
              <div className="rounded-2xl bg-[color:var(--primary)]/85 p-8 text-white shadow-lg backdrop-blur sm:p-10">
                <p className="text-sm font-semibold tracking-wide text-white/80">
                  Presented by Shingate &amp; Co
                </p>
                <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  HI-TECH AGRO AND BUSINESS CONSULTANCY
                </h1>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/90 sm:text-lg">
                  Agriculture-based consulting services for farmers and agribusinesses —
                  detailed project reports, subsidy support, technical guidance and bank
                  loan consultancy.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-[var(--primary)] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white/90 hover:shadow-md"
                  >
                    Explore services
                  </a>
                  <a
                    href="#projects"
                    className="inline-flex items-center justify-center rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/10 hover:shadow-md"
                  >
                    View projects
                  </a>
                </div>
              </div>
            </GsapReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

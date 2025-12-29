import { ContactForm } from "@/components/ContactForm";

import { GsapReveal } from "@/components/animations/GsapReveal";

export function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <div className="rounded-3xl bg-white p-8 shadow-sm dark:bg-slate-950 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <GsapReveal>
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-[var(--primary)]">
                  Contact Us
                </h2>
                <p className="mt-3 text-base leading-7 text-slate-700 dark:text-slate-200">
                  Share your project requirements and location details. We’ll guide you
                  on feasibility, applicable schemes, documentation, and next steps.
                </p>
                <div className="mt-8 space-y-3 text-sm">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Shingate &amp; Co.
                  </p>
                  <p className="text-slate-600 dark:text-slate-200">
                    Email: shingate.tushaar@gmail.com
                  </p>
                  <p className="text-slate-600 dark:text-slate-200">
                    Phone: +91-9130120632
                  </p>
                </div>
              </div>
            </GsapReveal>
          </div>

          <div className="lg:col-span-7">
            <GsapReveal delay={0.08}>
              <ContactForm />
            </GsapReveal>
          </div>
        </div>
      </div>
    </section>
  );
}

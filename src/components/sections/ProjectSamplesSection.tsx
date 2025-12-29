import { GsapReveal } from "@/components/animations/GsapReveal";
import { GsapStagger } from "@/components/animations/GsapStagger";

type SampleProject = {
  title: string;
  tag?: string;
  costing: string[];
  revenue: string[];
  other: string[];
};

const sampleProjects: SampleProject[] = [
  {
    title: "Sample-1:- Polyhouse Project",
    tag: "COLOUR\nCAPSICUM",
    costing: [
      "Total project cost = 70Lakh",
      "Bank loan = 56Lakh",
      "propitors margin = 14 lakh",
      "Subsidy = 35 Lakh",
      "Most efficient = 2.5 acre",
    ],
    revenue: [
      "Total production per year = 30 Tons",
      "Avg market rate = 100rs/kg",
      "Revenue generated = 30Lakh rs",
      "Total revenue = 2.5 * 30 = 75 Lakh",
    ],
    other: [
      "Production starts 90 days after plantation",
      "harvesting period upto 8 months",
      "best time for plantation is NOVEMBER",
    ],
  },
  {
    title: "Sample-2:- Shed-net Project",
    tag: "CAPSICUM",
    costing: [
      "Total project cost = 56Lakh",
      "Bank loan = 40Lakh",
      "propitors margin = 16lakh",
      "Subsidy = 26Lakh",
      "most efficient = 4acre",
    ],
    revenue: [
      "Total production per year = 40 Tons",
      "Avg market rate = 35rs/kg",
      "Revenue generated = 14Lakh rs",
      "Total revenue = 4 * 14 = 56 Lakh",
    ],
    other: [
      "Production starts 60 days after plantation",
      "harvesting period upto 8 months",
      "best time for plantation is NOVEMBER",
    ],
  },
  {
    title: "Sample-3:- Warehouse Project",
    costing: [
      "Total project cost = 300Lakh",
      "Bank loan = 240Lakh",
      "propitors margin = 60 lakh",
      "Subsidy = 100Lakh",
    ],
    revenue: ["Rent = 12rs per sq feet", "Total revenue = 40 Lakh"],
    other: [
      "Subsidy of 33% from NABARD.",
      "3% intrest rate subvention from AIF.",
    ],
  },
];

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm leading-6 text-slate-700 dark:text-slate-200">
      {items.map((t) => (
        <li key={t} className="flex gap-2">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function FlowHeaderRow() {
  return (
    <div className="hidden items-center justify-between gap-6 md:flex">
      <div className="flex flex-1 items-center justify-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-extrabold tracking-widest text-white shadow-sm">
          COSTING
        </div>
      </div>
      <div className="h-3 w-24 rounded-full bg-[var(--accent)]" />
      <div className="flex flex-1 items-center justify-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-extrabold tracking-widest text-white shadow-sm">
          REVENUE
        </div>
      </div>
      <div className="h-3 w-24 rounded-full bg-[var(--accent)]" />
      <div className="flex flex-1 items-center justify-center">
        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-extrabold tracking-widest text-white shadow-sm">
          OTHER
        </div>
      </div>
    </div>
  );
}

function FlowMobileStack({ project }: { project: SampleProject }) {
  return (
    <div className="grid gap-10 md:hidden">
      <div className="grid gap-4 grid-cols-[140px_1fr] items-start">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-extrabold tracking-widest text-white">
            COSTING
          </div>
          <div className="h-14 w-3 rounded-full bg-[var(--accent)]" />
        </div>
        <BulletList items={project.costing} />
      </div>

      <div className="grid gap-4 grid-cols-[140px_1fr] items-start">
        <div className="flex flex-col items-center gap-4">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-extrabold tracking-widest text-white">
            REVENUE
          </div>
          <div className="h-14 w-3 rounded-full bg-[var(--accent)]" />
        </div>
        <BulletList items={project.revenue} />
      </div>

      <div className="grid gap-4 grid-cols-[140px_1fr] items-start">
        <div className="flex flex-col items-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-extrabold tracking-widest text-white">
            OTHER
          </div>
        </div>
        <BulletList items={project.other} />
      </div>
    </div>
  );
}

function SampleCard({ project }: { project: SampleProject }) {
  return (
    <article
      data-gsap-item
      className="rounded-3xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:bg-slate-950 sm:p-10"
    >
      <div className="flex items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-4">
            <div className="h-1 w-24 rounded bg-[var(--accent)]" />
          </div>
          <h3 className="mt-6 text-4xl font-extrabold leading-[1.05] tracking-tight text-[var(--primary)] sm:text-5xl">
            {project.title}
          </h3>
        </div>
        {project.tag ? (
          <div className="mt-10 hidden whitespace-pre-line text-sm font-extrabold tracking-widest text-slate-800 sm:block dark:text-slate-100">
            {project.tag}
          </div>
        ) : null}
      </div>

      {project.tag ? (
        <div className="mt-3 whitespace-pre-line text-xs font-extrabold tracking-widest text-slate-800 sm:hidden dark:text-slate-100">
          {project.tag}
        </div>
      ) : null}

      <div className="mt-10">
        <FlowHeaderRow />

        <div className="mt-8 hidden gap-10 md:grid md:grid-cols-3">
          <BulletList items={project.costing} />
          <BulletList items={project.revenue} />
          <BulletList items={project.other} />
        </div>

        <FlowMobileStack project={project} />
      </div>
    </article>
  );
}

export function ProjectSamplesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
      <GsapReveal>
        <div className="flex items-start justify-between gap-8">
          <div>
            <p className="text-xs font-semibold tracking-widest text-slate-500">
              Shingate &amp; Co.
            </p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[var(--primary)]">
              Project Samples
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700 dark:text-slate-200">
              Reference samples (Costing → Revenue → Other) as per the proposal.
            </p>
          </div>
          <div className="hidden h-2 w-28 rounded bg-[var(--accent)] sm:block" />
        </div>
      </GsapReveal>

      <GsapStagger className="mt-10" y={20}>
        <div className="grid gap-8">
          {sampleProjects.map((p) => (
            <SampleCard key={p.title} project={p} />
          ))}
        </div>
      </GsapStagger>
    </section>
  );
}

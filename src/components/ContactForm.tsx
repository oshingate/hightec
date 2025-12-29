"use client";

export function ContactForm() {
  return (
    <form
      className="grid gap-4 rounded-2xl border border-black/5 bg-[color:var(--muted)]/25 p-6 dark:border-white/10"
      onSubmit={(e) => e.preventDefault()}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Name
          <input
            className="h-11 rounded-xl border border-black/10 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-[color:var(--accent)]/60 dark:border-white/10 dark:bg-slate-950"
            placeholder="Your name"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Phone
          <input
            className="h-11 rounded-xl border border-black/10 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-[color:var(--accent)]/60 dark:border-white/10 dark:bg-slate-950"
            placeholder="+91..."
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        Email
        <input
          className="h-11 rounded-xl border border-black/10 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-[color:var(--accent)]/60 dark:border-white/10 dark:bg-slate-950"
          placeholder="you@example.com"
          type="email"
        />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Message
        <textarea
          className="min-h-28 rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-[color:var(--accent)]/60 dark:border-white/10 dark:bg-slate-950"
          placeholder="Tell us about your project..."
        />
      </label>
      <button
        type="submit"
        className="mt-2 inline-flex h-11 items-center justify-center rounded-xl bg-[var(--primary)] px-5 text-sm font-semibold text-white"
      >
        Send enquiry
      </button>
    </form>
  );
}

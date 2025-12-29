export function SiteFooter() {
  return (
    <footer className="border-t border-black/5 py-10 text-center text-sm text-slate-600 dark:border-white/10 dark:text-slate-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <p>© {new Date().getFullYear()} Shingate &amp; Co. All rights reserved.</p>
      </div>
    </footer>
  );
}

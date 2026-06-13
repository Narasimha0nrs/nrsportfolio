export function Footer() {
  return (
    <footer className="relative border-t border-border py-10 mt-12">
      <div className="mx-auto max-w-7xl px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-mono text-xs text-muted-foreground">
          © 2026 Thanneru Sri Lakshmi Narasimha. Built with passion and silicon logic.
        </div>
        <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-wider text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
            All systems nominal
          </span>
        </div>
      </div>
    </footer>
  );
}

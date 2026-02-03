import Link from "next/link";

export function TopNav() {
  return (
    <header className="sticky top-0 z-20 backdrop-blur-md bg-ink/60 border-b border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-4 flex items-center justify-between">
        <Link href="/" className="tracking-[0.22em] text-xs text-white/80">
          LrrK
        </Link>

        <nav className="flex items-center gap-6 text-sm text-white/70">
          <Link className="hover:text-white" href="/solutions">
            Solutions
          </Link>
          <Link className="hover:text-white" href="/product-services">
            Product Services
          </Link>
          <Link className="hover:text-white" href="/investor-relations">
            Investor Relations
          </Link>
        </nav>
      </div>
    </header>
  );
}

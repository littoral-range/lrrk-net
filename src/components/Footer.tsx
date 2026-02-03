import Link from "next/link";
import { NewsletterSignup } from "./NewsletterSignup";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="text-xs tracking-[0.18em] text-white/60">
            LrrK — Spatial Design & Development
            <div className="mt-2 text-[11px] tracking-normal text-white/45">
              Calm systems. Live surfaces. Precise outcomes.
            </div>
          </div>

          <div className="w-full md:w-[420px]">
            <NewsletterSignup variant="footer" />
          </div>
        </div>

        <div className="mt-8 hr-dark" />

        <div className="mt-6 flex gap-6 text-sm text-white/55">
          <Link className="hover:text-white" href="/privacy">
            Privacy Policy
          </Link>
          <Link className="hover:text-white" href="/terms">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}

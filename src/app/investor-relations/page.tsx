import { Breathable } from "@/components/Breathable";

export default function InvestorRelationsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <Breathable className="rounded-xl2 border border-white/10 bg-graphite-1/70 p-8 md:p-12">
        <h1 className="text-3xl text-white/90">Investor Relations</h1>
        <p className="mt-4 max-w-2xl text-white/65">
          Strategic updates on LrrK’s spatial platform, market positioning, and product roadmap.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-black/25 p-5">
            <div className="text-xs tracking-[0.2em] text-white/55">CAPITAL OUTLOOK</div>
            <p className="mt-3 text-sm text-white/60">
              Pre-launch communications are available upon request. Current focus: building durable
              spatial systems with measurable performance and compliance.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-black/25 p-5">
            <div className="text-xs tracking-[0.2em] text-white/55">CONTACT</div>
            <p className="mt-3 text-sm text-white/60">
              For investor updates and briefings, email updates@lrrk.example.
            </p>
          </div>
        </div>
      </Breathable>
    </div>
  );
}

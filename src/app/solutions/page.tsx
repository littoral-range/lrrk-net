import { Breathable } from "@/components/Breathable";

export default function SolutionsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <Breathable className="rounded-xl2 border border-white/10 bg-graphite-1/70 p-8 md:p-12">
        <h1 className="text-3xl text-white/90">Solutions</h1>
        <p className="mt-4 max-w-2xl text-white/65">
          Modular engagements that convert spatial ambiguity into deployable systems.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-cmyk-c/25 bg-black/25 p-5">
            <div className="text-xs tracking-[0.2em] text-cmyk-c">SPATIAL INTELLIGENCE</div>
            <p className="mt-3 text-sm text-white/60">
              Collection design, telemetry pipelines, and spatial analytics that stay privacy-aware
              by default.
            </p>
          </div>
          <div className="rounded-xl border border-cmyk-m/25 bg-black/25 p-5">
            <div className="text-xs tracking-[0.2em] text-cmyk-m">EXPERIENCE INFRASTRUCTURE</div>
            <p className="mt-3 text-sm text-white/60">
              Interfaces, digital twins, and interaction surfaces engineered for calm operations.
            </p>
          </div>
          <div className="rounded-xl border border-cmyk-y/25 bg-black/25 p-5">
            <div className="text-xs tracking-[0.2em] text-cmyk-y">AGENTIC WORKFLOWS</div>
            <p className="mt-3 text-sm text-white/60">
              Human-in-the-loop automation that turns spatial events into decisions—without
              drowning teams in noise.
            </p>
          </div>
        </div>
      </Breathable>
    </div>
  );
}

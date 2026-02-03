import { Breathable } from "@/components/Breathable";

export default function ProductServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <Breathable className="rounded-xl2 border border-white/10 bg-graphite-1/70 p-8 md:p-12">
        <h1 className="text-3xl text-white/90">Product Services</h1>
        <p className="mt-4 max-w-2xl text-white/65">
          Pre-launch services that align spatial discovery with deployable product surfaces.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-cmyk-c/25 bg-black/25 p-5">
            <div className="text-xs tracking-[0.2em] text-cmyk-c">SPATIAL PROTOTYPING</div>
            <p className="mt-3 text-sm text-white/60">
              Rapid system modeling, interface studies, and proof-of-capability artifacts that
              de-risk delivery.
            </p>
          </div>
          <div className="rounded-xl border border-cmyk-m/25 bg-black/25 p-5">
            <div className="text-xs tracking-[0.2em] text-cmyk-m">OPERATIONS DESIGN</div>
            <p className="mt-3 text-sm text-white/60">
              Workflow design, decision routing, and agentic orchestration tuned for calm, reliable
              outcomes.
            </p>
          </div>
          <div className="rounded-xl border border-cmyk-y/25 bg-black/25 p-5">
            <div className="text-xs tracking-[0.2em] text-cmyk-y">DEPLOYMENT TOOLING</div>
            <p className="mt-3 text-sm text-white/60">
              Pipelines, UI surfaces, and telemetry schemas that move from prototype to production
              with integrity.
            </p>
          </div>
        </div>
      </Breathable>
    </div>
  );
}

import { Breathable } from "@/components/Breathable";
import { WhitepaperBanner } from "@/components/WhitepaperBanner";
import { IntegrationWindow } from "@/components/IntegrationWindow";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-5">
      <section className="py-16 md:py-24">
        <Breathable amp={0.9} className="rounded-xl2 border border-white/10 bg-graphite-1/70 p-8 md:p-12">
          <div className="text-[11px] tracking-[0.28em] text-white/55">
            SPATIAL DESIGN • DEVELOPMENT • OPERATIONS
          </div>

          <h1 className="mt-4 text-3xl md:text-5xl leading-tight text-white/90">
            We build spatial systems that feel physical—architecturally rigorous, philosophically
            coherent, and operationally real.
          </h1>

          <p className="mt-5 max-w-2xl text-white/65">
            LrrK is a spatial design & development firm. We turn bespoke collection methods into
            productized deliverables: environments, interfaces, and agentic workflows that map
            cleanly to customer outcomes.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#whitepaper"
              className="rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10"
            >
              Agentic Spatiality (White Paper)
            </a>
            <a
              href="/solutions"
              className="rounded-xl border border-cmyk-c/30 px-4 py-2 text-sm text-cmyk-c hover:shadow-glowC"
            >
              Explore Solutions
            </a>
          </div>
        </Breathable>
      </section>

      <section className="pb-10">
        <div className="grid gap-4 md:grid-cols-3">
          <Breathable amp={0.7} className="rounded-xl2 border border-white/10 bg-graphite-2/60 p-6">
            <div className="text-xs tracking-[0.2em] text-cmyk-c">MODEL</div>
            <h3 className="mt-3 text-lg text-white/85">Discovery → Fabrication → Deployment</h3>
            <p className="mt-3 text-sm text-white/60">
              Rapid spatial discovery sprints, computational prototyping, then deployment-grade
              builds with measurable telemetry and feedback loops.
            </p>
          </Breathable>

          <Breathable amp={0.7} className="rounded-xl2 border border-white/10 bg-graphite-2/60 p-6">
            <div className="text-xs tracking-[0.2em] text-cmyk-m">PHILOSOPHY</div>
            <h3 className="mt-3 text-lg text-white/85">Spatial is the interface</h3>
            <p className="mt-3 text-sm text-white/60">
              We treat space as a first-class product surface—where experience, structure, and agency
              converge.
            </p>
          </Breathable>

          <Breathable amp={0.7} className="rounded-xl2 border border-white/10 bg-graphite-2/60 p-6">
            <div className="text-xs tracking-[0.2em] text-cmyk-y">DELIVERABLES</div>
            <h3 className="mt-3 text-lg text-white/85">Bespoke collection → product output</h3>
            <p className="mt-3 text-sm text-white/60">
              We design collection methods (human, sensor, software) and ship outcomes: maps,
              interfaces, systems, and operational playbooks.
            </p>
          </Breathable>
        </div>
      </section>

      <section id="whitepaper" className="py-10">
        <WhitepaperBanner />
      </section>

      <section className="py-10 pb-24">
        <IntegrationWindow />
      </section>
    </div>
  );
}

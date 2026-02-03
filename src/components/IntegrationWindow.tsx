import { Breathable } from "./Breathable";

const sample = [
  {
    ts: "T+00:12",
    node: "EDGE-A1",
    event: "RID_DETECT",
    id: "UAS-8F2C…",
    rssi: -61,
    accent: "c"
  },
  {
    ts: "T+00:19",
    node: "EDGE-B3",
    event: "MESH_FORWARD",
    id: "UAS-8F2C…",
    rssi: -67,
    accent: "m"
  },
  {
    ts: "T+00:31",
    node: "MAP-CORE",
    event: "PLOT_UPDATE",
    id: "UAS-8F2C…",
    rssi: -64,
    accent: "y"
  }
] as const;

function accentClass(a: "c" | "m" | "y") {
  if (a === "c") return "border-cmyk-c/30 text-cmyk-c";
  if (a === "m") return "border-cmyk-m/30 text-cmyk-m";
  return "border-cmyk-y/30 text-cmyk-y";
}

export function IntegrationWindow() {
  return (
    <Breathable amp={0.75} className="rounded-xl2 border border-white/10 bg-graphite-2/55 p-7 md:p-10">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="text-xs tracking-[0.2em] text-white/55">INTEGRATION WINDOW</div>
          <h3 className="mt-2 text-xl text-white/85">
            Drone‑mesh‑detect → spatial telemetry ingestion
          </h3>
          <p className="mt-2 max-w-2xl text-sm text-white/60">
            A preview of how LrrK treats edge detections as spatial events: normalize → enrich → map
            → operationalize. (This module is a UI concept layer; wire it to your actual event
            stream when ready.)
          </p>
        </div>

        <div className="text-xs text-white/45">Source: Colonel Panic mesh-detect ecosystem.</div>
      </div>

      <div className="mt-6 rounded-xl border border-white/10 bg-black/35 p-4">
        <div className="flex items-center justify-between text-[11px] tracking-[0.18em] text-white/45">
          <span>EVENT BUS</span>
          <span className="text-white/35">LIVE / NON-REPEATING DRIFT</span>
        </div>

        <div className="mt-3 space-y-2">
          {sample.map((row) => (
            <div
              key={`${row.ts}-${row.event}`}
              className={`rounded-lg border bg-white/0 px-3 py-2 text-xs ${accentClass(
                row.accent
              )}`}
            >
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-white/55">{row.ts}</span>
                <span className="text-white/80">{row.node}</span>
                <span className="font-mono">{row.event}</span>
                <span className="text-white/55">id:</span>
                <span className="font-mono">{row.id}</span>
                <span className="text-white/55">rssi:</span>
                <span className="font-mono">{row.rssi}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 hr-dark" />

        <div className="mt-3 text-xs text-white/45">
          Wiring target: map/telemetry API layer (serial/ZMQ/web) → LrrK spatial pipeline (schema +
          policy + UX).
        </div>
      </div>
    </Breathable>
  );
}

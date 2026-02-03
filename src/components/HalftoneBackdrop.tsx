export function HalftoneBackdrop() {
  return (
    <div className="fixed inset-0 z-0">
      <div className="absolute inset-0 bg-[radial-gradient(1000px_600px_at_20%_10%,rgba(255,255,255,0.06),transparent_55%),radial-gradient(900px_600px_at_85%_25%,rgba(255,255,255,0.04),transparent_60%)]" />
      <div className="halftone-layer halftone-c" />
      <div className="halftone-layer halftone-m" />
      <div className="halftone-layer halftone-y" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.75)_100%)]" />
    </div>
  );
}

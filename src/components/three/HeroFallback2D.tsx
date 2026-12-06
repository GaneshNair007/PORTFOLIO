export default function HeroFallback2D() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-cyan-500/18 blur-[120px]" />
      <div className="absolute top-[30%] left-[-12%] h-[460px] w-[460px] rounded-full bg-violet-600/18 blur-[130px]" />
      <div className="absolute bottom-[-15%] right-[20%] h-[420px] w-[420px] rounded-full bg-emerald-500/14 blur-[120px]" />
      <div className="bg-telemetry-grid absolute inset-0 opacity-70" />
    </div>
  );
}

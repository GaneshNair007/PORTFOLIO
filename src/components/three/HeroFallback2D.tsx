export default function HeroFallback2D({ isLightTheme = false }: { isLightTheme?: boolean }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-0 overflow-hidden ${
        isLightTheme ? 'lando-topo-paper' : 'lando-topo-dark'
      }`}
      aria-hidden="true"
    >
      <div
        className={`absolute -right-24 top-20 h-[480px] w-[480px] rounded-full blur-3xl ${
          isLightTheme ? 'opacity-[0.14]' : 'opacity-[0.09]'
        }`}
        style={{ background: 'radial-gradient(circle, #d1ff00 0%, transparent 70%)' }}
      />
    </div>
  );
}

export default function HeroFallback2D() {
  return (
    <div className="route-fallback pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="route-fallback__contours absolute inset-0" />
      <svg className="route-fallback__map absolute inset-0 h-full w-full" viewBox="0 0 900 900" preserveAspectRatio="xMidYMid slice">
        <path d="M535 -60 C470 38 293 28 279 140 C265 251 388 275 481 237 C598 190 724 263 687 379 C652 490 496 502 391 472 C274 438 136 488 155 600 C173 707 307 732 418 701 C536 669 655 736 697 864" fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round" />
        <path d="M535 -60 C470 38 293 28 279 140 C265 251 388 275 481 237 C598 190 724 263 687 379 C652 490 496 502 391 472 C274 438 136 488 155 600 C173 707 307 732 418 701 C536 669 655 736 697 864" fill="none" stroke="var(--bg)" strokeWidth="17" strokeLinecap="round" />
        <path d="M535 -60 C470 38 293 28 279 140 C265 251 388 275 481 237 C598 190 724 263 687 379 C652 490 496 502 391 472 C274 438 136 488 155 600 C173 707 307 732 418 701 C536 669 655 736 697 864" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="1 9" strokeLinecap="round" />
        <circle cx="279" cy="140" r="6" fill="var(--accent)" />
        <circle cx="687" cy="379" r="6" fill="var(--accent)" />
        <circle cx="155" cy="600" r="6" fill="var(--accent)" />
      </svg>
    </div>
  );
}

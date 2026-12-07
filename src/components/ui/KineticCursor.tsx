import { useEffect, useRef, useState } from 'react';

export default function KineticCursor({ enabled }: { enabled: boolean }) {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const labelRef = useRef('');
  const visibleRef = useRef(false);

  useEffect(() => {
    if (!enabled) {
      setVisible(false);
      setLabel('');
      visibleRef.current = false;
      labelRef.current = '';
      return;
    }
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const updateLabelFromEl = (el: Element | null) => {
      const next = el?.closest('[data-cursor]')?.getAttribute('data-cursor') || '';
      if (next !== labelRef.current) {
        labelRef.current = next;
        setLabel(next);
      }
    };

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      updateLabelFromEl(e.target as Element | null);
    };

    const onScroll = () => {
      if (!visibleRef.current || mouseX < 0 || mouseY < 0) return;
      updateLabelFromEl(document.elementFromPoint(mouseX, mouseY));
    };

    const onLeave = () => {
      visibleRef.current = false;
      labelRef.current = '';
      setVisible(false);
      setLabel('');
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  const isLens = label === 'LENS';

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden lg:block" aria-hidden="true">
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#d1ff00] ring-1 ring-[#0e0e10]/50 ${
          isLens ? 'opacity-60' : ''
        }`}
      />
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color] duration-150 ${
          isLens
            ? '-ml-7 -mt-7 h-14 w-14 border-[#d1ff00] bg-transparent'
            : label
              ? '-ml-10 -mt-10 h-20 w-20 border-[#0e0e10]/30 bg-[#d1ff00] text-[#0e0e10] shadow-[0_0_24px_rgba(209,255,0,0.35)]'
              : '-ml-4 -mt-4 h-8 w-8 border-[#d1ff00] ring-1 ring-[#0e0e10]/30 bg-transparent'
        }`}
      >
        {isLens ? (
          <span className="absolute -top-5 rounded-sm bg-[#0e0e10] px-1.5 py-0.5 font-mono-tech text-[9px] font-bold tracking-widest text-[#d1ff00] uppercase">
            LENS
          </span>
        ) : (
          label && (
            <span className="font-mono-tech text-[10px] font-bold tracking-widest uppercase">
              {label}
            </span>
          )
        )}
      </div>
    </div>
  );
}

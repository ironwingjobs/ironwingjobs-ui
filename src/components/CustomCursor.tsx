import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!cursor || !dot || !ring || !window.matchMedia('(pointer: fine)').matches) return;

    let frameId: number | null = null;
    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let initialized = false;

    const position = (element: HTMLDivElement, x: number, y: number) => {
      element.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const animateRing = () => {
      frameId = null;
      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;
      position(ring, ringX, ringY);

      if (Math.abs(targetX - ringX) > 0.1 || Math.abs(targetY - ringY) > 0.1) {
        frameId = requestAnimationFrame(animateRing);
      }
    };

    const handleMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursor.dataset.visible = 'true';
      position(dot, targetX, targetY);

      if (!initialized) {
        ringX = targetX;
        ringY = targetY;
        position(ring, ringX, ringY);
        initialized = true;
      }

      const target = event.target instanceof Element ? event.target : null;
      const interactive = target?.closest('a, button, [role="button"], [data-cursor]');
      const label = interactive?.getAttribute('data-cursor')?.trim() ?? '';
      ring.dataset.hover = interactive ? 'true' : 'false';
      ring.dataset.pill = label ? 'true' : 'false';
      ring.dataset.label = label;

      if (frameId === null) frameId = requestAnimationFrame(animateRing);
    };

    const hideCursor = () => {
      cursor.dataset.visible = 'false';
      ring.dataset.hover = 'false';
      ring.dataset.pill = 'false';
      if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
      }
      initialized = false;
    };

    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseleave', hideCursor);
    window.addEventListener('blur', hideCursor);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseleave', hideCursor);
      window.removeEventListener('blur', hideCursor);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor" data-visible="false" aria-hidden="true">
      <div ref={ringRef} className="custom-cursor-ring" data-hover="false" data-pill="false" />
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}

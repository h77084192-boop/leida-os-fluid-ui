import { useEffect, useRef, useState } from 'react';

/**
 * Keeps an overlay mounted during its exit animation so closing transitions
 * feel as fluid as opening transitions.
 */
export function usePresence(open: boolean, exitDurationMs = 240) {
  const [rendered, setRendered] = useState(open);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (open) {
      setRendered(true);
      setExiting(false);
      return;
    }
    if (!rendered) return;
    setExiting(true);
    const id = window.setTimeout(() => {
      setRendered(false);
      setExiting(false);
    }, exitDurationMs);
    return () => window.clearTimeout(id);
  }, [open, rendered, exitDurationMs]);

  return { rendered, exiting };
}

/**
 * Provides elastic rubber-banding overscroll resistance for scrollable lists
 * when pulling past the top or bottom scroll boundaries, or wheel overscroll.
 */
export function useRubberBandScroll<T extends HTMLElement = HTMLDivElement>() {
  const scrollRef = useRef<T | null>(null);
  const [pullY, setPullY] = useState(0);
  const [releasing, setReleasing] = useState(false);
  const dragStartY = useRef<number | null>(null);
  const wheelTimeout = useRef<number | null>(null);

  const dampen = (delta: number, max = 56) => {
    const sign = delta < 0 ? -1 : 1;
    const abs = Math.abs(delta);
    return sign * (max * (1 - Math.exp(-abs / 120)));
  };

  const onPointerDown = (e: React.PointerEvent<T>) => {
    // Only initiate touch/drag overscroll on primary pointer if not interacting with inputs
    if ((e.target as HTMLElement).closest('input, textarea, select')) return;
    dragStartY.current = e.clientY;
    setReleasing(false);
  };

  const onPointerMove = (e: React.PointerEvent<T>) => {
    const el = scrollRef.current;
    if (dragStartY.current === null || !el) return;
    const dy = e.clientY - dragStartY.current;
    const atTop = el.scrollTop <= 0;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;

    if ((atTop && dy > 4) || (atBottom && dy < -4)) {
      setPullY(dampen(dy * 0.55));
    } else if (pullY !== 0) {
      setPullY(0);
    }
  };

  const releasePull = () => {
    dragStartY.current = null;
    if (pullY !== 0) {
      setReleasing(true);
      setPullY(0);
    }
  };

  const onWheel = (e: React.WheelEvent<T>) => {
    const el = scrollRef.current;
    if (!el) return;
    const atTop = el.scrollTop <= 0;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    if ((atTop && e.deltaY < 0) || (atBottom && e.deltaY > 0)) {
      setReleasing(false);
      setPullY((prev) => dampen(prev - e.deltaY * 0.35, 36));
      if (wheelTimeout.current) window.clearTimeout(wheelTimeout.current);
      wheelTimeout.current = window.setTimeout(() => {
        setReleasing(true);
        setPullY(0);
      }, 120);
    }
  };

  const rubberStyle: React.CSSProperties = {
    transform: `translate3d(0, ${pullY}px, 0)`,
    transition: releasing ? 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
    willChange: 'transform',
  };

  const bindScrollProps = {
    ref: scrollRef,
    onPointerDown,
    onPointerMove,
    onPointerUp: releasePull,
    onPointerCancel: releasePull,
    onWheel,
  };

  return { bindScrollProps, rubberStyle };
}

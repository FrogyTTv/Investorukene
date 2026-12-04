import { useEffect, useRef } from 'react';
import { animate, useInView } from 'motion/react';

/** Counts from 0 to `to` the first time it scrolls into view. */
export function CountUp({ to, suffix = '' }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, to, {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = Math.round(v).toLocaleString('nb-NO') + suffix),
    });
    return () => controls.stop();
  }, [inView, to, suffix]);

  return <span ref={ref}>{to.toLocaleString('nb-NO') + suffix}</span>;
}

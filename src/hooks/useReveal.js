import { useEffect, useRef, useState } from 'react';

/**
 * useReveal — Intersection Observer hook for scroll-triggered fade-in animations.
 * @param {number} threshold - how much of the element must be visible (0–1)
 * @returns {{ ref, visible }}
 */
export default function useReveal(threshold = 0.15) {
  const ref     = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el); // Only animate once
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

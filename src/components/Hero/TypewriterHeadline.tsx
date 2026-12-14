import React, { useEffect, useMemo, useRef, useState } from 'react';
import { getHighlightedHeadlineSegments, HERO_HEADLINES } from '../../data/heroHeadlines';
import { advanceTypewriterState, getStepDelayMs, TypewriterState } from '../../utils/typewriter';

interface TypewriterHeadlineProps {
  className?: string;
}

function getInitialReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function TypewriterHeadline({ className = '' }: TypewriterHeadlineProps) {
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => getInitialReducedMotion());
  const [state, setState] = useState<TypewriterState>({
    headlineIndex: 0,
    charCount: 1,
    phase: 'typing',
  });
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReducedMotion(mq.matches);
    setReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    const delay = getStepDelayMs(state, Math.random());
    timerRef.current = window.setTimeout(() => {
      setState((prev) => advanceTypewriterState(prev, HERO_HEADLINES));
    }, delay);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [state, reducedMotion]);

  const currentHeadline = HERO_HEADLINES[state.headlineIndex] ?? HERO_HEADLINES[0];
  const effectiveLength = reducedMotion ? currentHeadline.length : state.charCount;

  const segments = useMemo(
    () => getHighlightedHeadlineSegments(currentHeadline, effectiveLength),
    [currentHeadline, effectiveLength]
  );

  return (
    <div className="min-h-[112px] sm:min-h-[126px] lg:min-h-[138px] flex items-center">
      <h1
        data-testid="hero-typewriter-headline"
        data-headline-index={state.headlineIndex}
        data-phase={reducedMotion ? 'static' : state.phase}
        aria-label={currentHeadline}
        className={`font-display font-extrabold text-3xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight text-white ${className}`}
      >
        <span aria-hidden="true">
          {segments.map((seg, idx) =>
            seg.highlight ? (
              <span
                key={idx}
                className="text-[#F43F7A] underline decoration-[#950740] decoration-2 underline-offset-4"
              >
                {seg.text}
              </span>
            ) : (
              <span key={idx}>{seg.text}</span>
            )
          )}
        </span>
        {!reducedMotion && (
          <span
            aria-hidden="true"
            className="inline-block w-[3px] h-[0.88em] bg-[#950740] ring-1 ring-[#F43F7A]/60 align-baseline ml-1.5 translate-y-[0.06em] typewriter-cursor"
          />
        )}
      </h1>
    </div>
  );
}

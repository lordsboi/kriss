import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

export function PageTransitionBar() {
  const { pathname, search } = useLocation();
  const routeKey = `${pathname}${search}`;
  const isFirstRender = useRef(true);
  const [phase, setPhase] = useState<'idle' | 'loading' | 'finishing'>('idle');

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    setPhase('loading');
    const finishTimer = window.setTimeout(() => {
      setPhase('finishing');
    }, 180);
    const resetTimer = window.setTimeout(() => {
      setPhase('idle');
    }, 380);

    return () => {
      window.clearTimeout(finishTimer);
      window.clearTimeout(resetTimer);
    };
  }, [routeKey]);

  if (phase === 'idle') return null;

  return (
    <div
      aria-hidden="true"
      data-testid="page-transition-bar"
      className="fixed top-0 left-0 right-0 z-[100] h-[3px] pointer-events-none bg-transparent"
    >
      <div
        className={`h-full bg-gradient-to-r from-[#950740] via-[#F43F7A] to-[#6F0530] transition-all duration-200 ease-out ${
          phase === 'loading' ? 'w-[78%] opacity-100' : 'w-full opacity-0'
        }`}
      />
    </div>
  );
}

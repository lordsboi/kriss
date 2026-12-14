import { HERO_HEADLINES } from '../data/heroHeadlines';

export type TypewriterPhase = 'typing' | 'pausing' | 'deleting';

export interface TypewriterState {
  headlineIndex: number;
  charCount: number;
  phase: TypewriterPhase;
}

export const TYPEWRITER_TIMING = {
  typeMinMs: 65,
  typeMaxMs: 90,
  pauseMs: 1800,
  deleteMinMs: 35,
  deleteMaxMs: 45,
} as const;

export function getStepDelayMs(state: TypewriterState, randomSeed = 0.5): number {
  const clamped = Math.max(0, Math.min(1, randomSeed));
  if (state.phase === 'pausing') {
    return TYPEWRITER_TIMING.pauseMs;
  }
  if (state.phase === 'deleting') {
    return Math.round(
      TYPEWRITER_TIMING.deleteMinMs +
        clamped * (TYPEWRITER_TIMING.deleteMaxMs - TYPEWRITER_TIMING.deleteMinMs)
    );
  }
  return Math.round(
    TYPEWRITER_TIMING.typeMinMs +
      clamped * (TYPEWRITER_TIMING.typeMaxMs - TYPEWRITER_TIMING.typeMinMs)
  );
}

export function advanceTypewriterState(
  state: TypewriterState,
  headlines: readonly string[] = HERO_HEADLINES
): TypewriterState {
  const total = headlines.length;
  if (total === 0) return state;

  const safeIndex = ((state.headlineIndex % total) + total) % total;
  const target = headlines[safeIndex];

  if (state.phase === 'typing') {
    if (state.charCount < target.length) {
      return {
        headlineIndex: safeIndex,
        charCount: state.charCount + 1,
        phase: state.charCount + 1 >= target.length ? 'pausing' : 'typing',
      };
    }
    return {
      headlineIndex: safeIndex,
      charCount: target.length,
      phase: 'pausing',
    };
  }

  if (state.phase === 'pausing') {
    return {
      headlineIndex: safeIndex,
      charCount: target.length,
      phase: 'deleting',
    };
  }

  // deleting
  if (state.charCount > 1) {
    return {
      headlineIndex: safeIndex,
      charCount: state.charCount - 1,
      phase: 'deleting',
    };
  }

  // Deletion completes -> immediately start typing next headline
  const nextIndex = (safeIndex + 1) % total;
  return {
    headlineIndex: nextIndex,
    charCount: 1,
    phase: headlines[nextIndex].length <= 1 ? 'pausing' : 'typing',
  };
}

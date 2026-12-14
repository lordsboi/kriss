import test from 'node:test';
import assert from 'node:assert/strict';
import { getHighlightedHeadlineSegments, HERO_HEADLINES } from '../data/heroHeadlines';
import {
  advanceTypewriterState,
  getStepDelayMs,
  TYPEWRITER_TIMING,
  TypewriterState,
} from './typewriter';

test('HERO_HEADLINES contains all 50 exact headlines in order', () => {
  assert.equal(HERO_HEADLINES.length, 50);
  assert.equal(HERO_HEADLINES[0], 'POWER EVERY JOURNEY');
  assert.equal(HERO_HEADLINES[25], "MORE THAN PARTS. IT'S PERFORMANCE.");
  assert.equal(HERO_HEADLINES[49], "YOUR FORD'S NEXT CHAPTER STARTS HERE");
  const unique = new Set(HERO_HEADLINES);
  assert.equal(unique.size, 50);
});

test('advanceTypewriterState types, pauses for ~1.8s, deletes, and wraps after headline 50', () => {
  let state: TypewriterState = { headlineIndex: 0, charCount: 1, phase: 'typing' };
  const target = HERO_HEADLINES[0];

  while (state.phase === 'typing') {
    state = advanceTypewriterState(state, HERO_HEADLINES);
  }
  assert.equal(state.phase, 'pausing');
  assert.equal(state.charCount, target.length);
  assert.equal(getStepDelayMs(state), TYPEWRITER_TIMING.pauseMs);

  state = advanceTypewriterState(state, HERO_HEADLINES);
  assert.equal(state.phase, 'deleting');

  while (state.phase === 'deleting') {
    state = advanceTypewriterState(state, HERO_HEADLINES);
  }
  assert.equal(state.phase, 'typing');
  assert.equal(state.headlineIndex, 1);
  assert.equal(state.charCount, 1);

  // Wrapping from 50th headline (index 49) back to 1st headline (index 0)
  let wrapState: TypewriterState = { headlineIndex: 49, charCount: 1, phase: 'deleting' };
  wrapState = advanceTypewriterState(wrapState, HERO_HEADLINES);
  assert.equal(wrapState.headlineIndex, 0);
  assert.equal(wrapState.phase, 'typing');
  assert.equal(wrapState.charCount, 1);
});

test('getHighlightedHeadlineSegments highlights crimson keywords cleanly', () => {
  const full = 'POWER EVERY JOURNEY';
  const segs = getHighlightedHeadlineSegments(full, full.length);
  const highlightedText = segs.filter((s) => s.highlight).map((s) => s.text).join(' ');
  assert.ok(highlightedText.includes('POWER'));
  assert.ok(highlightedText.includes('JOURNEY'));
});

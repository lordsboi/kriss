export const HERO_HEADLINES: readonly string[] = [
  'POWER EVERY JOURNEY',
  'KEEP YOUR FORD MOVING',
  'THE RIGHT PART. THE RIGHT DRIVE.',
  'PERFORMANCE STARTS WITH THE RIGHT PARTS',
  'DRIVE STRONGER. GO FURTHER.',
  'QUALITY PARTS. CONFIDENT DRIVES.',
  'YOUR FORD DESERVES THE BEST',
  'KEEP THE ENGINE OF YOUR JOURNEY RUNNING',
  'WHERE QUALITY MEETS PERFORMANCE',
  'EVERY PART HAS A PURPOSE',
  'PARTS THAT KEEP YOU MOVING',
  'TRUSTED PARTS FOR EVERY MILE',
  'KEEP YOUR DRIVE ALIVE',
  'THE POWER BEHIND EVERY JOURNEY',
  'YOUR JOURNEY. OUR PARTS.',
  'ENGINEERED FOR EVERY ROAD',
  'FIND THE PART. FEEL THE DIFFERENCE.',
  'DRIVE WITH CONFIDENCE',
  'THE RIGHT FIT FOR YOUR FORD',
  'PERFORMANCE YOU CAN COUNT ON',
  'YOUR VEHICLE. OUR PRIORITY.',
  'KEEP EVERY MILE MEANINGFUL',
  'QUALITY THAT GOES THE DISTANCE',
  'EVERYTHING YOUR FORD NEEDS',
  'THE HEART OF EVERY GREAT DRIVE',
  "MORE THAN PARTS. IT'S PERFORMANCE.",
  'YOUR TRUSTED SOURCE FOR FORD PARTS',
  'RESTORE THE POWER. RECLAIM THE ROAD.',
  'EVERY JOURNEY STARTS UNDER THE HOOD',
  'MADE FOR THE MILES AHEAD',
  'KEEP YOUR FORD IN ITS ELEMENT',
  'THE PARTS BEHIND THE PERFORMANCE',
  'READY FOR EVERY ROAD',
  'BUILT ON QUALITY. DRIVEN BY TRUST.',
  'YOUR FORD. OUR EXPERTISE.',
  'THE ROAD CALLS. WE KEEP YOU READY.',
  'POWERING YOUR DRIVE, ONE PART AT A TIME',
  'QUALITY PARTS. ZERO COMPROMISE.',
  'FIND WHAT KEEPS YOU MOVING',
  'WHEN YOUR FORD NEEDS THE RIGHT HANDS',
  'KEEP YOUR PERFORMANCE IN MOTION',
  'THE RIGHT PARTS MAKE ALL THE DIFFERENCE',
  'YOUR NEXT JOURNEY STARTS HERE',
  'KEEP THE POWER WHERE IT BELONGS',
  'DRIVE FURTHER WITH CONFIDENCE',
  'PRECISION PARTS. POWERFUL PERFORMANCE.',
  'EVERYTHING FOR THE DRIVE AHEAD',
  'KEEP YOUR FORD RUNNING STRONG',
  'WHERE EVERY PART COUNTS',
  "YOUR FORD'S NEXT CHAPTER STARTS HERE",
] as const;

export const HERO_HIGHLIGHT_KEYWORDS: readonly string[] = [
  'ZERO COMPROMISE',
  'UNDER THE HOOD',
  'NEXT CHAPTER',
  'RUNNING STRONG',
  'RIGHT HANDS',
  'RIGHT PARTS',
  'RIGHT DRIVE',
  'RIGHT PART',
  'RIGHT FIT',
  'CONFIDENT',
  'CONFIDENCE',
  'PERFORMANCE',
  'POWERING',
  'POWERFUL',
  'POWER',
  'FORD',
  'QUALITY',
  'TRUSTED',
  'TRUST',
  'ENGINEERED',
  'ENGINE',
  'PRECISION',
  'JOURNEY',
  'STRONGER',
  'FURTHER',
  'MOVING',
  'PRIORITY',
  'EXPERTISE',
  'DIFFERENCE',
  'MEANINGFUL',
  'DISTANCE',
  'RESTORE',
  'RECLAIM',
  'ELEMENT',
  'PURPOSE',
  'HEART',
  'MOTION',
  'READY',
  'ALIVE',
  'COUNTS',
  'BEST',
];

export interface HeadlineSegment {
  text: string;
  highlight: boolean;
}

/**
 * Splits a (potentially partially typed) headline string into plain and crimson-highlighted
 * segments based on the complete target headline so keywords highlight cleanly even while typing.
 */
export function getHighlightedHeadlineSegments(
  fullHeadline: string,
  visibleLength: number
): HeadlineSegment[] {
  const clipped = fullHeadline.slice(0, Math.max(0, visibleLength));
  if (!clipped) return [];

  const upperFull = fullHeadline.toUpperCase();
  const highlightMask = new Array<boolean>(fullHeadline.length).fill(false);

  // Highlight up to 2 primary keywords per headline so the emphasis stays refined
  let highlightedCount = 0;
  for (const keyword of HERO_HIGHLIGHT_KEYWORDS) {
    if (highlightedCount >= 2) break;
    let searchFrom = 0;
    while (searchFrom < upperFull.length) {
      const idx = upperFull.indexOf(keyword, searchFrom);
      if (idx === -1) break;

      const beforeChar = idx > 0 ? upperFull[idx - 1] : ' ';
      const afterIdx = idx + keyword.length;
      const afterChar = afterIdx < upperFull.length ? upperFull[afterIdx] : ' ';
      const isBoundary = !/[A-Z0-9]/.test(beforeChar) && !/[A-Z0-9]/.test(afterChar);

      const overlapsExisting = highlightMask
        .slice(idx, afterIdx)
        .some((already) => already);

      if (isBoundary && !overlapsExisting) {
        for (let i = idx; i < afterIdx; i++) {
          highlightMask[i] = true;
        }
        highlightedCount += 1;
        break;
      }
      searchFrom = idx + keyword.length;
    }
  }

  const segments: HeadlineSegment[] = [];
  for (let i = 0; i < clipped.length; i++) {
    const ch = clipped[i];
    const isHi = highlightMask[i];
    const prev = segments[segments.length - 1];
    if (prev && prev.highlight === isHi) {
      prev.text += ch;
    } else {
      segments.push({ text: ch, highlight: isHi });
    }
  }
  return segments;
}

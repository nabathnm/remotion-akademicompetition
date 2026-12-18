/**
 * Computes staggered start frame for sequential list/grid reveals.
 */
export const staggerStart = (
  baseStartFrame: number,
  index: number,
  stepFrames = 8,
): number => baseStartFrame + index * stepFrames;

export const staggerRange = (
  baseStartFrame: number,
  index: number,
  stepFrames = 8,
  durationInFrames = 16,
): [number, number] => {
  const start = staggerStart(baseStartFrame, index, stepFrames);
  return [start, start + durationInFrames];
};

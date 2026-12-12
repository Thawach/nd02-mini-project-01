// New application logic. No device protocol implementation here.
export function hasCapability(mask: number | null, bit: number): boolean {
  return mask !== null && (mask & bit) !== 0;
}
export function shakeStep(armed: boolean, magnitude: number, threshold: number): { armed: boolean; triggered: boolean } {
  if (!Number.isFinite(magnitude) || !Number.isFinite(threshold) || threshold <= 0 || magnitude < 0) return { armed, triggered: false };
  if (magnitude < 0.7 * threshold) return { armed: true, triggered: false };
  if (armed && magnitude >= threshold) return { armed: false, triggered: true };
  return { armed, triggered: false };
}
export function commandAllowed(ready: boolean, busy: boolean, model: string | null): boolean {
  return ready && !busy && model?.toLowerCase() === 'ws28p';
}

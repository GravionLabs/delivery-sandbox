export function formatDuration(ms) {
  if (!Number.isFinite(ms) || ms < 0) {
    throw new RangeError(`formatDuration needs a finite, non-negative number of milliseconds, got ${String(ms)}`);
  }
  const total = Math.floor(ms / 1000);
  const units = [
    [Math.floor(total / 3600), 'h'],
    [Math.floor(total / 60) % 60, 'm'],
    [total % 60, 's'],
  ];
  const parts = units.filter(([value]) => value > 0).map(([value, unit]) => `${value}${unit}`);
  return parts.join(' ') || '0s';
}

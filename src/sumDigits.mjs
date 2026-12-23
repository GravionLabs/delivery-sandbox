export function sumDigits(n) {
  if (!Number.isInteger(n) || n < 0) {
    throw new RangeError('n must be a non-negative integer');
  }
  // BigInt keeps large numbers out of exponential notation.
  return [...BigInt(n).toString()].reduce((sum, digit) => sum + Number(digit), 0);
}

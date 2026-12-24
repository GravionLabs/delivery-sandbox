export function initials(name) {
  if (typeof name !== 'string') {
    throw new TypeError(`initials needs a string, got ${typeof name}`);
  }
  const words = name.split(/\s+/).filter(Boolean);
  // Destructuring takes a whole code point, so a surrogate pair is not cut in half.
  return words.map(([first]) => first.toUpperCase()).join('');
}

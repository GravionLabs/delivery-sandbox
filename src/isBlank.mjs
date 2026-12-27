export function isBlank(text) {
  if (typeof text !== 'string') {
    throw new TypeError(`isBlank needs a string, got ${typeof text}`);
  }
  return text.trim() === '';
}

export function isPalindrome(text) {
  if (typeof text !== 'string') {
    throw new TypeError(`isPalindrome needs a string, got ${typeof text}`);
  }
  // NFC keeps an accented letter one code point, however the input spells it.
  const kept = text.normalize('NFC').match(/[\p{L}\p{Nd}]/gu) ?? [];
  // Upper case, because lower case has two forms of the Greek sigma.
  const characters = [...kept.join('').toUpperCase()];
  return characters.join('') === characters.toReversed().join('');
}

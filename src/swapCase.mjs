export function swapCase(text) {
  if (typeof text !== 'string') throw new TypeError('text must be a string');
  return Array.from(text, (character) => {
    const upper = character.toUpperCase();
    return character === upper ? character.toLowerCase() : upper;
  }).join('');
}

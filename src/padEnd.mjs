// A character is what a person sees: a grapheme cluster, so an emoji or a letter with a combining accent counts once.
const graphemes = (text) => [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(text)];

// Fills the end of `text` with `fill` until it is `width` characters long; a longer text comes back unchanged.
export const padEnd = (text, width, fill = ' ') => {
  const fillCharacters = graphemes(fill);
  if (fillCharacters.length !== 1) {
    throw new RangeError('fill must be exactly one character');
  }
  const missing = width - graphemes(text).length;
  return missing > 0 ? text + fill.repeat(missing) : text;
};

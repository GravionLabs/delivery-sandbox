const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// A non-string second argument (e.g. the index passed by Array.prototype.map) keeps the dash.
export const slug = (text, separator = '-') => {
  const joiner = typeof separator === 'string' ? separator : '-';
  const sep = escapeRegExp(joiner);
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{Nd}]+/gu, () => joiner)
    .replace(new RegExp(`^(?:${sep})+|(?:${sep})+$`, 'g'), '');
};

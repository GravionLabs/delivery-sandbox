const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1);

export const camelCase = (text) =>
  (text.toLowerCase().match(/[\p{L}\p{Nd}]+/gu) ?? [])
    .map((word, index) => (index === 0 ? word : capitalize(word)))
    .join('');

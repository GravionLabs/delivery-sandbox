export const initials = (fullName) =>
  fullName
    .trim()
    .split(/\s+/)
    .filter((word) => word !== '')
    .map((word) => `${Array.from(word)[0]}.`)
    .join('');

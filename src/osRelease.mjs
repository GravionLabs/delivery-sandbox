export function parseOsRelease(text) {
  const entries = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    const separator = line.indexOf('=');
    if (line.startsWith('#') || separator < 1) {
      continue;
    }
    const value = line.slice(separator + 1).replace(/^(["'])(.*)\1$/, '$2');
    entries.push([line.slice(0, separator), value]);
  }
  return Object.fromEntries(entries);
}

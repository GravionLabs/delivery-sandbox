const FIELDS = new Map([
  ['ProductName', 'productName'],
  ['ProductVersion', 'productVersion'],
  ['BuildVersion', 'buildVersion'],
]);

export function parseSwVers(text) {
  const result = {};
  for (const line of text.split('\n')) {
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const field = FIELDS.get(line.slice(0, colon));
    if (field) result[field] = line.slice(colon + 1).trim();
  }
  return result;
}

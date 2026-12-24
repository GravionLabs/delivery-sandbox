export function parseProcStatus(text) {
  const status = {};
  for (const line of text.split('\n')) {
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    status[line.slice(0, colon)] = line.slice(colon + 1).trim();
  }
  return status;
}

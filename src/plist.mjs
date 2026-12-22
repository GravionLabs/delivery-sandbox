export function plistString(value) {
  if (typeof value !== 'string') throw new TypeError('value must be a string');
  const escaped = value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">',
    '<plist version="1.0">',
    `<string>${escaped}</string>`,
    '</plist>',
    '',
  ].join('\n');
}

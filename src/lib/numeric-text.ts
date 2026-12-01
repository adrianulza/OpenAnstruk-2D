/**
 * Flips the sign of a number field's raw text.
 *
 * Works on the text, not the parsed number, so it also works on an empty field
 * ("" → "-") and the digits can be typed after the sign. Phone number pads
 * (the iOS decimal pad, several Android keyboards) have no minus key; this is
 * the only way to enter a negative value there.
 */
export function toggleSign(text: string): string {
  const t = text.trim()
  if (t.startsWith('-')) return t.slice(1)
  if (t.startsWith('+')) return '-' + t.slice(1)
  return '-' + t
}

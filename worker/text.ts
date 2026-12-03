// Cleaning and describing text typed by an anonymous visitor (spec 3.3 "Text cleaning", AC46, AC47).

/** Removed from notes: every control character except the line break, plus format, line and paragraph separators. */
const REMOVED_CHARACTERS = /(?!\n)[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu;

/** Blanked in single-line text: all of the above including the line break. */
const SINGLE_LINE_CHARACTERS = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu;

/** Invisible characters, which defanging removes so they cannot split a web address in two. */
const INVISIBLE_CHARACTERS = /[\p{Cf}\p{Zl}\p{Zp}]/gu;

/** Full stops that look like dots: ideographic full stop (U+3002), fullwidth full stop (U+FF0E), halfwidth ideographic full stop (U+FF61). */
const LOOKALIKE_DOTS = new RegExp(`[${String.fromCodePoint(0x3002, 0xff0e, 0xff61)}]`, 'g');

/** How many code points the text has once normalised: one emoji counts as one, a letter plus accent as one. */
export function countCodePoints(text: string): number {
  return [...text.normalize('NFC')].length;
}

/** NFC-normalise, make every line break a single "\n", and remove control, format and separator characters. */
export function cleanText(text: string): string {
  return text.normalize('NFC').replace(/\r\n?/g, '\n').replace(REMOVED_CHARACTERS, '');
}

/** Removes every control character, including line breaks (for text that must stay on one line, such as a title). */
export function toSingleLine(text: string): string {
  return text.normalize('NFC').replace(SINGLE_LINE_CHARACTERS, ' ').trim();
}

/**
 * Makes links that the visitor typed unclickable in the email: "http" becomes "hxxp", "ftp" becomes "fxp", and the
 * dots in anything that looks like a web address or a bare IPv4 address become "[.]". Invisible characters are removed
 * and lookalike full stops are treated as dots first, so they cannot be used to dodge the rules. Links are not checked,
 * only defanged.
 */
export function defangLinks(text: string): string {
  return text
    .replace(INVISIBLE_CHARACTERS, '')
    .replace(LOOKALIKE_DOTS, '.')
    .replace(/\bhttp(s?):\/\//gi, (_match, secure: string) => `hxxp${secure.toLowerCase()}://`)
    .replace(/\bftp(s?):\/\//gi, (_match, secure: string) => `fxp${secure.toLowerCase()}://`)
    .replace(/(?<![\w.-])(?:[a-z0-9-]+\.)+[a-z]{2,}(?![\w-])/gi, (address) => address.replaceAll('.', '[.]'))
    .replace(/(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?!\d)/g, (address) => address.replaceAll('.', '[.]'));
}

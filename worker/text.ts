// Cleaning and describing text typed by an anonymous visitor (spec 3.3 "Text cleaning", AC46, AC47).

/** The zero-width joiner holds emoji sequences (a family, a flag) together, so cleaning keeps it. */
const ZERO_WIDTH_JOINER = String.fromCodePoint(0x200d);

/** Removed from notes: every control character except the line break, plus format, line and paragraph separators (not the joiner). */
const REMOVED_CHARACTERS = new RegExp(`(?![\\n${ZERO_WIDTH_JOINER}])[\\p{Cc}\\p{Cf}\\p{Zl}\\p{Zp}]`, 'gu');

/** Blanked in single-line text: all of the above including the line break. */
const SINGLE_LINE_CHARACTERS = /[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu;

/** Invisible characters, which defanging removes so they cannot split a web address in two. */
const INVISIBLE_CHARACTERS = new RegExp(`(?!${ZERO_WIDTH_JOINER})[\\p{Cf}\\p{Zl}\\p{Zp}]`, 'gu');

/** A joiner touching a letter, digit, dot or hyphen is hiding inside an address; one between emoji is left alone. */
const JOINER_NEXT_TO_ADDRESS_CHARACTER = new RegExp(`(?<=[\\p{L}\\p{N}.-])${ZERO_WIDTH_JOINER}|${ZERO_WIDTH_JOINER}(?=[\\p{L}\\p{N}.-])`, 'gu');

/**
 * Full stops that look like dots: one dot leader (U+2024), small full stop (U+FE52), ideographic full stop (U+3002),
 * fullwidth full stop (U+FF0E), halfwidth ideographic full stop (U+FF61).
 */
const LOOKALIKE_DOTS = new RegExp(`[${String.fromCodePoint(0x2024, 0xfe52, 0x3002, 0xff0e, 0xff61)}]`, 'g');

/** A web address: dotted labels of letters (any script), digits and hyphens, ending in a label that contains a letter (so "1.2.3" and dates are left alone). */
const WEB_ADDRESS = /(?<![\p{L}\p{N}_.-])(?:[\p{L}\p{N}-]+\.)+(?=[\p{L}\p{N}-]*\p{L})[\p{L}\p{N}-]{2,}(?![\p{L}\p{N}_-])/giu;

/** How many code points the text has once normalised: one emoji counts as one, a letter plus accent as one. */
export function countCodePoints(text: string): number {
  return [...text.normalize('NFC')].length;
}

/** NFC-normalise, make every line break a single "\n", and remove control, format and separator characters. */
export function cleanText(text: string): string {
  return text.normalize('NFC').replace(/\r\n?/g, '\n').replace(/\t/g, ' ').replace(REMOVED_CHARACTERS, '');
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
  // NFKC folds fullwidth and other compatibility lookalikes (letters, digits, dots, slashes) to plain characters.
  return text
    .normalize('NFKC')
    .replace(INVISIBLE_CHARACTERS, '')
    .replace(JOINER_NEXT_TO_ADDRESS_CHARACTER, '')
    .replace(LOOKALIKE_DOTS, '.')
    .replace(/\bhttp(s?):\/\//gi, (_match, secure: string) => `hxxp${secure.toLowerCase()}://`)
    .replace(/\bftp(s?):\/\//gi, (_match, secure: string) => `fxp${secure.toLowerCase()}://`)
    .replace(WEB_ADDRESS, (address) => address.replaceAll('.', '[.]'))
    .replace(/(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?!\d)/g, (address) => address.replaceAll('.', '[.]'));
}

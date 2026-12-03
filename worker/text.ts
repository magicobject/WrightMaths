// Cleaning and describing text typed by an anonymous visitor (spec 3.3 "Text cleaning", AC46, AC47).

/** Characters that are removed: C0 and C1 controls except the line break, and the bidirectional-text controls. */
const REMOVED_CHARACTERS = /[\u0000-\u0009\u000B-\u001F\u007F-\u009F؜‎‏‪-‮⁦-⁩]/gu;

/** How many code points the text has once normalised: one emoji counts as one, a letter plus accent as one. */
export function countCodePoints(text: string): number {
  return [...text.normalize('NFC')].length;
}

/** NFC-normalise, make every line break a single "\n", and remove control and bidirectional characters. */
export function cleanText(text: string): string {
  return text.normalize('NFC').replace(/\r\n?/g, '\n').replace(REMOVED_CHARACTERS, '');
}

/** Removes every control character, including line breaks (for text that must stay on one line, such as a title). */
export function toSingleLine(text: string): string {
  return text.normalize('NFC').replace(/[\u0000-\u001F\u007F-\u009F؜‎‏‪-‮⁦-⁩]/gu, ' ').trim();
}

/**
 * Makes links that the visitor typed unclickable in the email: "http" becomes "hxxp" and the dots in anything that
 * looks like a web address become "[.]". Links are not checked, only defanged.
 */
export function defangLinks(text: string): string {
  return text
    .replace(/\bhttp(s?):\/\//gi, (_match, secure: string) => `hxxp${secure}://`)
    .replace(/(?<![\w.-])(?:[a-z0-9-]+\.)+[a-z]{2,}(?![\w-])/gi, (address) => address.replaceAll('.', '[.]'));
}

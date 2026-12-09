/**
 * Which accent / ñ letters of the accepted answer the learner left out
 * (INP-001). Lets the feedback point at „Berlín“ instead of a vague hint.
 */

const MARKED_LETTER = /[áéíóúüñ]/iu;
const WORD = /\p{L}+/gu;

export interface MarkSegment {
  text: string;
  /** A letter with accent or ñ that the submission did not have. */
  missing: boolean;
}

export interface MissingMarks {
  segments: MarkSegment[];
  /** Words of the accepted answer that need an accent or ñ, in order. */
  words: string[];
}

function lower(value: string): string {
  return value.normalize("NFC").toLocaleLowerCase("es");
}

export function missingMarks(submitted: string, accepted: string): MissingMarks {
  const typed = new Set(lower(submitted).match(WORD) ?? []);
  const text = accepted.normalize("NFC");
  const segments: MarkSegment[] = [];
  const words: string[] = [];
  let plain = "";
  let last = 0;

  for (const match of text.matchAll(WORD)) {
    const word = match[0];
    if (!MARKED_LETTER.test(word) || typed.has(lower(word))) continue;
    words.push(word);
    plain += text.slice(last, match.index);
    for (const letter of word) {
      if (MARKED_LETTER.test(letter)) {
        if (plain) segments.push({ text: plain, missing: false });
        segments.push({ text: letter, missing: true });
        plain = "";
      } else {
        plain += letter;
      }
    }
    last = match.index + word.length;
  }
  plain += text.slice(last);
  if (plain) segments.push({ text: plain, missing: false });
  return { segments, words };
}

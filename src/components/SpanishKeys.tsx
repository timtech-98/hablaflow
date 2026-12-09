"use client";

import type { RefObject } from "react";

/** Characters a German keyboard lacks or hides behind dead keys (INP-001). */
export const SPANISH_KEYS = ["á", "é", "í", "ó", "ú", "ñ", "¿", "¡"] as const;

interface SpanishKeysProps {
  inputRef: RefObject<HTMLInputElement | null>;
  /** Receives the new input value with the character inserted at the cursor. */
  onChange: (value: string) => void;
}

/**
 * Key row under a Spanish text input. A key inserts its character at the
 * cursor (replacing a selection) and keeps the focus in the input.
 */
export default function SpanishKeys({ inputRef, onChange }: SpanishKeysProps) {
  function insert(char: string) {
    const input = inputRef.current;
    if (input == null) return;
    const start = input.selectionStart ?? input.value.length;
    const end = input.selectionEnd ?? start;
    onChange(input.value.slice(0, start) + char + input.value.slice(end));
    const caret = start + char.length;
    requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(caret, caret);
    });
  }

  return (
    <div role="group" aria-label="Spanische Zeichen" className="mt-2 flex flex-wrap gap-1.5">
      {SPANISH_KEYS.map((char) => (
        <button
          key={char}
          type="button"
          lang="es"
          aria-label={`${char} einfügen`}
          // Keep the focus (and cursor) in the input on mouse and touch.
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => insert(char)}
          className="min-h-11 min-w-11 border-2 border-stone-300 bg-white px-2 text-lg font-semibold text-ink transition-colors hover:border-ink"
        >
          {char}
        </button>
      ))}
    </div>
  );
}

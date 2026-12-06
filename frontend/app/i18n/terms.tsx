import { Fragment, type ReactNode } from "react";

// Translations name official German terms in brackets, because relatives meet them in letters
// from their insurance: "care level ({de:Pflegegrad})". rich() shows the term with lang="de",
// so screen readers pronounce it in German (WCAG 3.1.2); plain() is for titles and attributes.
// dir="ltr" isolates the term, so in Arabic text it stays one unit with its punctuation.

const term = /\{de:([^}]+)\}/g;

/**
 * "care level ({de:Pflegegrad})" → <span>care level (<span lang="de">Pflegegrad</span>)</span>.
 * One wrapping span, so that in flex and grid containers (check lists, cards) the text stays
 * one item and wraps as a whole instead of splitting into columns around the term.
 */
export function rich(text: string): ReactNode {
  if (!text.includes("{de:")) {
    return text;
  }
  return (
    <span>
      {text.split(term).map((part, index) =>
        index % 2 === 0 ? part : (
          <span key={index} lang="de" dir="ltr">
            {part}
          </span>
        ),
      )}
    </span>
  );
}

/** "care level ({de:Pflegegrad})" → "care level (Pflegegrad)", for <title>, alt and aria-label. */
export function plain(text: string): string {
  return text.replace(term, "$1");
}

/** Renders a dictionary text with its German terms; for JSX where a component is handier. */
export function Rich({ text }: { text: string }) {
  return <Fragment>{rich(text)}</Fragment>;
}

import { Fragment, type ReactNode } from "react";

const placeholder = /\{(\w+)\}/g;

/** Fills "{name}" placeholders in a dictionary text. Unknown placeholders stay visible. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(placeholder, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}

/**
 * Like fill(), but the values may be elements such as links, so that a translation can put
 * them where its grammar needs them: "{home} oder {call}." becomes text with two links.
 * `wrapText` wraps the template's own text, e.g. to hide "anrufen" visually after a number.
 */
export function fillNodes(
  template: string,
  values: Record<string, ReactNode>,
  wrapText?: (text: string) => ReactNode,
): ReactNode {
  const parts = template.split(placeholder);
  // split() with a capture group alternates text and placeholder names.
  return parts.map((part, index) => {
    if (index % 2 === 0) {
      if (!part.trim() || !wrapText) {
        return part;
      }
      // Spaces stay outside the wrapper, where they separate the words for every reader.
      const [, before = "", text = "", after = ""] = /^(\s*)([\s\S]*?)(\s*)$/.exec(part) ?? [];
      return (
        <Fragment key={index}>
          {before}
          {wrapText(text)}
          {after}
        </Fragment>
      );
    }
    return <Fragment key={index}>{part in values ? values[part] : `{${part}}`}</Fragment>;
  });
}

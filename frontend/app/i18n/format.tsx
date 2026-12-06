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
 */
export function fillNodes(template: string, values: Record<string, ReactNode>): ReactNode {
  const parts = template.split(placeholder);
  // split() with a capture group alternates text and placeholder names.
  return parts.map((part, index) => {
    if (index % 2 === 0) {
      return part;
    }
    return <Fragment key={index}>{part in values ? values[part] : `{${part}}`}</Fragment>;
  });
}

import type { ContactMessages } from "./messages";

export type FieldErrors = Partial<Record<string, string>>;

export type SubmissionErrors = {
  fields: FieldErrors;
  /** Error that belongs to the whole form, not to a single field. */
  form?: string;
};

type ValidationProblem = {
  errors?: Record<string, string[] | undefined>;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

type FormTexts = Pick<ContactMessages, "failed" | "tooManyRequests"> & Partial<Record<string, string>>;

/**
 * Maps an RTK Query error (ProblemDetails from the API) to field and form errors. The API sends
 * error codes (backend FormErrors.cs) such as "nameRequired"; `texts` is the form's message
 * dictionary in the page's language and form of address. An unknown code gets the general
 * message, so a visitor never sees a code.
 */
export function toSubmissionErrors(error: unknown, texts: FormTexts): SubmissionErrors {
  if (!isRecord(error)) {
    return { fields: {}, form: texts.failed };
  }

  if (error.status === 429) {
    return { fields: {}, form: texts.tooManyRequests };
  }

  if (error.status === 400 && isRecord(error.data)) {
    const { errors = {} } = error.data as ValidationProblem;
    const fields: FieldErrors = {};
    let form: string | undefined;
    for (const [key, codes] of Object.entries(errors)) {
      const code = codes?.[0];
      if (!code) {
        continue;
      }
      const message = texts[code];
      if (key === "form" || !message) {
        form = message ?? texts.failed;
      } else {
        fields[key] = message;
      }
    }
    if (Object.keys(fields).length > 0 || form) {
      return { fields, form };
    }
  }

  return { fields: {}, form: texts.failed };
}

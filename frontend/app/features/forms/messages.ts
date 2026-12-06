import type { Dictionary } from "../../i18n/dictionary";

// The messages themselves are in the dictionary (app/i18n/<locale>/forms.ts).
export type ContactMessages = Dictionary["forms"]["contact"]["messages"];
export type ApplicationMessages = Dictionary["forms"]["application"]["messages"];

export const PHONE_PATTERN = /^\+?[0-9 ()/-]{6,30}$/;
// Deliberately simple; the backend has the final say.
export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const RESUME_MAX_BYTES = 10 * 1024 * 1024;
export const RESUME_ACCEPT = ".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png";

/** Comfort check only; the API verifies the real type from the file content. */
export function resumeError(file: File | null, messages: ApplicationMessages): string | undefined {
  if (!file) {
    return undefined;
  }
  if (file.size > RESUME_MAX_BYTES) {
    return messages.resumeTooLarge;
  }
  const knownType = ["application/pdf", "image/jpeg", "image/png"].includes(file.type);
  const knownExtension = /\.(pdf|jpe?g|png)$/i.test(file.name);
  return knownType || knownExtension ? undefined : messages.resumeType;
}

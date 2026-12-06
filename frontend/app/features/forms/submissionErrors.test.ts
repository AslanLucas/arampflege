import { describe, expect, it } from "vitest";
import { de } from "../../i18n/de";
import { toSubmissionErrors } from "./submissionErrors";

const { messages } = de.forms.contact;

describe("toSubmissionErrors", () => {
  it("translates the first error code of each field and keeps form errors apart", () => {
    expect(
      toSubmissionErrors(
        {
          status: 400,
          data: { errors: { phone: ["phoneInvalid", "phoneOrEmailRequired"], form: ["formExpired"] } },
        },
        messages,
      ),
    ).toEqual({ fields: { phone: messages.phoneInvalid }, form: messages.formExpired });
  });

  it("shows the general message for codes it does not know, never the code", () => {
    expect(
      toSubmissionErrors({ status: 400, data: { errors: { language: ["languageInvalid"] } } }, messages),
    ).toEqual({ fields: {}, form: messages.failed });
  });

  it("explains rate limiting", () => {
    expect(toSubmissionErrors({ status: 429, data: {} }, messages)).toEqual({ fields: {}, form: messages.tooManyRequests });
  });

  it("falls back to the phone number for network and server errors", () => {
    expect(toSubmissionErrors({ status: "FETCH_ERROR", error: "offline" }, messages).form).toBe(messages.failed);
    expect(toSubmissionErrors({ status: 500, data: null }, messages).form).toBe(messages.failed);
    expect(toSubmissionErrors({ status: 400, data: { errors: {} } }, messages).form).toBe(messages.failed);
  });
});

// @vitest-environment node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { ar } from "../../i18n/ar";
import { de } from "../../i18n/de";
import { en } from "../../i18n/en";
import { nl } from "../../i18n/nl";
import { ru } from "../../i18n/ru";
import { tr } from "../../i18n/tr";

// The API sends error codes (backend FormErrors.cs); every language needs a text for each code
// a form can receive. "languageInvalid" only answers tampered requests and gets the general message.
const source = readFileSync(
  resolve(import.meta.dirname, "../../../../backend/src/Pflege.Api/Features/Forms/FormErrors.cs"),
  "utf8",
);
const codes = [...source.matchAll(/public const string \w+ = "(\w+)";/g)].map((match) => match[1] ?? "");

const contactCodes = [
  "nameRequired",
  "nameTooLong",
  "phoneInvalid",
  "phoneOrEmailRequired",
  "emailInvalid",
  "topicInvalid",
  "messageRequired",
  "messageTooLong",
  "consentRequired",
  "formExpired",
];
const applicationCodes = [
  "positionRequired",
  "nameRequired",
  "nameTooLong",
  "phoneRequired",
  "phoneInvalid",
  "emailInvalid",
  "qualificationRequired",
  "messageTooLong",
  "resumeTooLarge",
  "resumeType",
  "consentRequired",
  "formExpired",
];

describe("error codes from the API", () => {
  it("are all known to the forms", () => {
    expect(codes.length).toBeGreaterThan(10);
    const known = new Set([...contactCodes, ...applicationCodes, "languageInvalid"]);
    expect(codes.filter((code) => !known.has(code))).toEqual([]);
  });

  it.each([
    ["de", de],
    ["en", en],
    ["nl", nl],
    ["tr", tr],
    ["ru", ru],
    ["ar", ar],
  ])("have a text in every form of the %s dictionary", (_, dictionary) => {
    const contact: Record<string, string> = dictionary.forms.contact.messages;
    const application: Record<string, string> = dictionary.forms.application.messages;
    expect(contactCodes.filter((code) => !contact[code])).toEqual([]);
    expect(applicationCodes.filter((code) => !application[code])).toEqual([]);
  });
});

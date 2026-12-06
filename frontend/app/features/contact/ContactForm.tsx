import { useRef } from "react";
import { Checkbox } from "../../components/Form/Checkbox";
import { ErrorSummary, type SummaryEntry } from "../../components/Form/ErrorSummary";
import { plain } from "../../i18n/terms";
import styles from "../../components/Form/Form.module.css";
import { Honeypot } from "../../components/Form/Honeypot";
import { Select } from "../../components/Form/Select";
import { SubmitButton } from "../../components/Form/SubmitButton";
import { TextArea } from "../../components/Form/TextArea";
import { TextField } from "../../components/Form/TextField";
import type { Service } from "../../content/services";
import { site } from "../../content/site";
import { useHydrated } from "../../hooks/useHydrated";
import { fillNodes } from "../../i18n/format";
import { useDictionary, useLocale } from "../../i18n/useDictionary";
import { useGetFormTokenQuery } from "../forms/formApi";
import { CONSENT_LABEL, NoScriptNotice, PrivacyNotice } from "../forms/FormNotices";
import { EMAIL_PATTERN, PHONE_PATTERN, type ContactMessages } from "../forms/messages";
import { toSubmissionErrors, type FieldErrors } from "../forms/submissionErrors";
import { useForm } from "../forms/useForm";
import { useCreateContactRequestMutation } from "./contactApi";

const fieldIds = {
  name: "kontakt-name",
  phone: "kontakt-telefon",
  email: "kontakt-email",
  topic: "kontakt-thema",
  message: "kontakt-nachricht",
  consent: "kontakt-einwilligung",
} as const;

type Field = keyof typeof fieldIds;

const REACH_HINT_ID = "kontakt-erreichbarkeit-hinweis";

/** Values match the allowed topics in the backend's CreateContactRequest. */
export function topicOptions(services: Service[], otherLabel: string) {
  return [
    ...services.map((service) => ({ value: service.slug, label: plain(service.name) })),
    { value: "sonstiges", label: otherLabel },
  ];
}

const initialValues = {
  name: "",
  phone: "",
  email: "",
  topic: "",
  message: "",
  consent: false,
  website: "",
};

type Values = typeof initialValues;

function validate(values: Values, messages: ContactMessages): FieldErrors {
  const errors: FieldErrors = {};
  const name = values.name.trim();
  const phone = values.phone.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  if (!name) errors.name = messages.nameRequired;
  else if (name.length > 100) errors.name = messages.nameTooLong;
  if (!phone && !email) errors.phone = messages.phoneOrEmailRequired;
  if (phone && !PHONE_PATTERN.test(phone)) errors.phone = messages.phoneInvalid;
  if (email && !EMAIL_PATTERN.test(email)) errors.email = messages.emailInvalid;
  if (!message) errors.message = messages.messageRequired;
  else if (message.length > 2000) errors.message = messages.messageTooLong;
  if (!values.consent) errors.consent = messages.consentRequired;

  return errors;
}

export function ContactForm() {
  const hydrated = useHydrated();
  const { forms, services, ui } = useDictionary();
  const locale = useLocale();
  const text = forms.contact;
  const { messages } = text;
  const {
    values,
    setValue,
    fieldErrors,
    formError,
    showErrors,
    clearErrors,
    submitted,
    markSubmitted,
    summaryRef,
    confirmationRef,
  } = useForm(initialValues);
  const { data: token, refetch: refetchToken } = useGetFormTokenQuery(undefined);
  const [createContactRequest, { isLoading }] = useCreateContactRequestMutation();
  const inFlight = useRef(false);

  async function submit() {
    if (inFlight.current) {
      return;
    }
    const errors = validate(values, messages);
    if (Object.keys(errors).length > 0) {
      showErrors(errors);
      return;
    }
    if (!token) {
      showErrors({}, messages.notReady);
      void refetchToken();
      return;
    }

    inFlight.current = true;
    clearErrors();
    try {
      await createContactRequest({
        name: values.name.trim(),
        phone: values.phone.trim(),
        email: values.email.trim(),
        topic: values.topic,
        message: values.message.trim(),
        consent: values.consent,
        language: locale,
        website: values.website,
        formToken: token.token,
      }).unwrap();
      markSubmitted();
    } catch (error) {
      const { fields, form: formMessage } = toSubmissionErrors(error, messages);
      showErrors(fields, formMessage);
      void refetchToken();
    } finally {
      inFlight.current = false;
    }
  }

  if (submitted) {
    return (
      <div className={styles.confirmation}>
        <h2 ref={confirmationRef} tabIndex={-1}>
          {text.thanks}
        </h2>
        <p>{text.replyBy}</p>
        <p>{fillNodes(text.urgent, { phone: <a href={site.phone.href}>{site.phone.display}</a> })}</p>
      </div>
    );
  }

  const summary: SummaryEntry[] = [
    ...(formError ? [{ message: formError }] : []),
    ...(Object.keys(fieldIds) as Field[]).flatMap((field) => {
      const message = fieldErrors[field];
      return message ? [{ fieldId: fieldIds[field], message }] : [];
    }),
  ];

  return (
    <form
      method="post"
      noValidate
      className={styles.form}
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
    >
      <NoScriptNotice />
      <ErrorSummary entries={summary} ref={summaryRef} />

      <TextField
        id={fieldIds.name}
        name="name"
        label={text.name}
        requirement="required"
        autoComplete="name"
        maxLength={100}
        value={values.name}
        error={fieldErrors.name}
        onChange={(value) => {
          setValue("name", value);
        }}
      />
      <fieldset className={styles.fieldset}>
        <legend className={styles.label}>{text.reachLegend}</legend>
        <p id={REACH_HINT_ID} className={styles.hint}>
          {text.reachHint}
        </p>
        <div className={styles.row}>
          <TextField
            id={fieldIds.phone}
            name="phone"
            label={text.phone}
            requirement="none"
            describedBy={REACH_HINT_ID}
            type="tel"
            autoComplete="tel"
            maxLength={30}
            value={values.phone}
            error={fieldErrors.phone}
            onChange={(value) => {
              setValue("phone", value);
            }}
          />
          <TextField
            id={fieldIds.email}
            name="email"
            label={text.email}
            requirement="none"
            describedBy={REACH_HINT_ID}
            type="email"
            autoComplete="email"
            maxLength={254}
            value={values.email}
            error={fieldErrors.email}
            onChange={(value) => {
              setValue("email", value);
            }}
          />
        </div>
      </fieldset>
      <Select
        id={fieldIds.topic}
        name="topic"
        label={text.topic}
        requirement="optional"
        placeholder={text.topicPlaceholder}
        options={topicOptions(services, text.topicOther)}
        value={values.topic}
        error={fieldErrors.topic}
        onChange={(value) => {
          setValue("topic", value);
        }}
      />
      <TextArea
        id={fieldIds.message}
        name="message"
        label={text.message}
        requirement="required"
        hint={text.messageHint}
        maxLength={2000}
        value={values.message}
        error={fieldErrors.message}
        onChange={(value) => {
          setValue("message", value);
        }}
      />
      <Checkbox
        id={fieldIds.consent}
        name="consent"
        checked={values.consent}
        error={fieldErrors.consent}
        onChange={(checked) => {
          setValue("consent", checked);
        }}
      >
        {CONSENT_LABEL} ({ui.form.required})
      </Checkbox>
      <Honeypot
        value={values.website}
        onChange={(value) => {
          setValue("website", value);
        }}
      />

      <PrivacyNotice />
      <SubmitButton label={text.submit} busy={isLoading} ready={hydrated} />
    </form>
  );
}

import { useRef } from "react";
import { formatFileSize } from "../../utils/formatDate";
import { FieldShell, type Requirement } from "./FieldShell";
import { localeInfo } from "../../i18n/locales";
import { useLocaleData } from "../../i18n/useDictionary";
import { fillNodes } from "../../i18n/format";
import styles from "./Form.module.css";

type FileFieldProps = {
  id: string;
  name: string;
  label: string;
  requirement: Requirement;
  accept: string;
  hint: string;
  file: File | null;
  onChange: (file: File | null) => void;
  error?: string;
};

export function FileField({ id, name, label, requirement, accept, hint, file, onChange, error }: FileFieldProps) {
  const input = useRef<HTMLInputElement>(null);
  const { locale, dictionary } = useLocaleData();
  const text = dictionary.ui.form;

  return (
    <FieldShell id={id} label={label} requirement={requirement} hint={hint} error={error}>
      {(control) => (
        <>
          <input
            {...control}
            ref={input}
            className={styles.file}
            type="file"
            name={name}
            accept={accept}
            onChange={(event) => {
              onChange(event.target.files?.[0] ?? null);
            }}
          />
          <div className={styles.selectedFile} aria-live="polite">
            {file && (
              <>
                <span>
                  {fillNodes(text.selectedFile, {
                    name: <strong>{file.name}</strong>,
                    size: formatFileSize(file.size, localeInfo[locale].intl),
                  })}
                </span>
                <button
                  type="button"
                  className={styles.textButton}
                  onClick={() => {
                    if (input.current) {
                      input.current.value = "";
                      input.current.focus();
                    }
                    onChange(null);
                  }}
                >
                  {text.removeFile}
                </button>
              </>
            )}
          </div>
        </>
      )}
    </FieldShell>
  );
}

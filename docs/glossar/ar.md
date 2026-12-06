# Glossar Arabisch

Stand: 2026-12-06. **Entwurf**, von Eulah IT mit KI-Unterstützung erstellt. Muss muttersprachlich und pflegefachlich geprüft werden (`docs/OFFENE-PUNKTE.md`). Bis dahin ist Arabisch nur mit `I18N_DRAFTS=1` gebaut und auf `noindex` gesetzt.

## Regeln

- **Hocharabisch (Fusha)**, keine Dialektformen.
- **Anrede im Plural** („أنتم“) auf allen Seiten, auch auf den Karriereseiten und in beiden Formularen. Der Plural ist im Arabischen höflich und schließt alle Geschlechter ein; eine Entsprechung für „du“ gegenüber Fremden gibt es nicht. Berufe nennen beide Formen: „ممرض أو ممرضة“.
- **Ziffern lateinisch** (0–9), wie in Deutschland üblich und wie auf Bescheiden (`intl: "ar-u-nu-latn"`).
- Deutsche Fachbegriffe in Klammern, im Code `{de:Begriff}` (Regeln wie in `en.md`). Die Seite gibt sie mit `lang="de" dir="ltr"` aus, damit sie im arabischen Text eine geschlossene Einheit bleiben.
- **Gesetze bleiben deutsch und stehen ebenfalls in `{de:…}`**, auch als Quelle und Rechtsgrundlage: `{de:§ 37 Abs. 3 SGB XI}`. Sonst würde „§ 36 SGB XI“ im Rechts-nach-links-Text verdreht.
- Stellentitel tragen „(ذكر/أنثى/متنوع)“ (männlich/weiblich/divers) statt „(m/w/d)“.
- Ortsnamen im Fließtext arabisch („غروناو“, „إيبه“), in Adressen und Listen lateinisch. Adressen, Telefonnummer und E-Mail laufen immer von links nach rechts.
- Arabisches Komma „،“ (auch zwischen Stellentitel und Untertitel, `common.listSeparator`), Anführungszeichen « ».
- Leitsatz: „رعاية نابعة من القلب.“
- Schrift: Noto Sans Arabic (`frontend/app/styles/fonts.css`), ohne Laufweite und mit mehr Zeilenhöhe (`tokens.css`, `:root:lang(ar)`).
- Platzhalter für fehlende Inhalte bleiben deutsch.

## Begriffe

| Deutsch | Arabisch | Hinweis |
|---------|----------|---------|
| Pflegegrad | درجة الرعاية | |
| Pflegekasse | صندوق تأمين الرعاية | |
| Krankenkasse | صندوق التأمين الصحي | |
| Medizinischer Dienst | الخدمة الطبية | |
| Pflegesachleistung | خدمة الرعاية العينية | |
| Pflegegeld | إعانة الرعاية | |
| Entlastungsbetrag | مبلغ التخفيف | § 45b SGB XI |
| Verhinderungspflege | الرعاية البديلة | |
| Kurzzeitpflege | الرعاية قصيرة الأمد | |
| Grundpflege | الرعاية الأساسية | |
| Behandlungspflege | الرعاية الطبية | ärztlich verordnet, SGB V |
| häusliche Krankenpflege | التمريض المنزلي | |
| Hauswirtschaftliche Versorgung | المساعدة المنزلية | |
| Betreuung und Entlastung | المرافقة وتخفيف العبء | |
| Pflegeberatung | استشارات الرعاية | |
| Beratungsbesuch, Beratungseinsatz | الزيارة الاستشارية | nach § 37 Abs. 3 SGB XI |
| Hilfsmittel | الوسائل المساعدة | |
| Zuzahlung | مساهمة قانونية في التكاليف | |
| Widerspruch | اعتراض | |
| Sozialamt | مكتب الشؤون الاجتماعية | |
| Hilfe zur Pflege | مساعدة الرعاية | |
| Pflegedienstleitung | إدارة خدمة الرعاية | |
| Pflegefachkraft | ممرض أو ممرضة | |
| Pflegehilfskraft | مساعد أو مساعدة تمريض | |
| Betreuungskraft | مرافق رعاية | |
| Minijob | وظيفة صغيرة | |
| Tarif | الاتفاقية الجماعية | |

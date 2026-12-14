# Offene Punkte (vom Kunden zu liefern)

Agenten tragen hier jeden `[[INHALT FEHLT: …]]`-Platzhalter ein. Erledigte Punkte werden abgehakt, nicht gelöscht.

Format: `- [ ] Bereich – Beschreibung – Datei/Seite`

## Stammdaten
- [x] Allgemein – Name des Pflegedienstes und Logo als Bilddatei; im Logo „Aram Pflege“, in Seitentiteln „Aram Pflege GmbH“ (Kunde, 2026-11-30) – global
- [x] Allgemein – Firmenname und Rechtsform: Aram Pflege GmbH – global
- [ ] Allgemein – Logo als Vektordatei (SVG), dazu eine Variante nur mit Bildzeichen; Slogan im Logo mit kleinem „a“ („Ihr ambulanter Pflegedienst“) – global, Favicon
- [x] Allgemein – Geschäftsanschrift (Ochtruper Straße 83, 48599 Gronau (Westfalen)) und E-Mail (info@arampflege.de) – `frontend/app/content/site.ts`
- [x] Allgemein – Bürozeiten (Mo–Fr 8–16 Uhr, bestätigt 2026-10-22); keine Rufbereitschaft rund um die Uhr, nur die Bürozeiten nennen (Kunde, 2026-11-30) – `frontend/app/content/site.ts`
- [x] Allgemein – Telefonnummer 02562 8162218 – `frontend/app/content/site.ts`
- [ ] Allgemein – Bürozeiten an Feiertagen (derzeit nicht genannt) – `site.officeHoursByDay`
- [x] Allgemein – Einsatzgebiet grob: Gronau (Westfalen) und Umgebung – global
- [x] Allgemein – Einsatzgebiet genau: Gronau, Gronau-Epe, Ochtrup, Heek, Ahaus u. a. (bestätigt 2026-10-22; Postleitzahlen ergänzt) – `site.places`
- [ ] Allgemein – Aus dem Logo abgeleitete Markenfarben (Himbeerrot #AA1A4B, Weinrot) und die gewählten Schriften bestätigen – `tokens.css`, `docs/DESIGN.md`

## Rechtliches
- [x] Recht – Impressum: Firma, Anschrift, E-Mail, Registereintrag (Amtsgericht Coesfeld, HRB 24086) – `/impressum`
- [x] Recht – Impressum ergänzt: Geschäftsführer Stephan Gabriel, Telefon, Aufsichtsbehörde Kreis Borken (WTG-Behörde); keine USt-IdNr. (umsatzsteuerfreie Pflegeleistungen) – `/impressum`
- [ ] Recht – Impressum rechtlich prüfen lassen (IK 462560774 am 2026-11-30 vom Kunden geliefert und ergänzt) – `/impressum`
- [ ] Recht – **Blockiert den Livegang:** Datenschutzerklärung liegt als Entwurf vor (2026-10-23, nach dem tatsächlichen Verhalten der Seite geschrieben); von Anwalt bzw. Datenschutzbeauftragtem prüfen und freigeben lassen – `/datenschutz`
- [ ] Recht – **Blockiert den Livegang:** Name und Kontakt des externen Datenschutzbeauftragten – `/datenschutz`
- [ ] Betrieb – **Blockiert den Livegang:** Hosting-Anbieter für Webseite und Backend mit Sitz und Rechenzentrum in der EU (Vercel abgelehnt, 2026-10-23), Auftragsverarbeitungsvertrag, Speicherdauer der Server-Logs – `/datenschutz`
- [ ] Recht – **Blockiert den Livegang:** Wo liegen die Formulardaten? (Kundenfeedback 2026-11-30, A2) Eulah IT liefert: Hoster und Serverstandort der Datenbank, wer Zugriff auf Anfragen und Bewerbungen hat, Auftragsverarbeiter mit AVV; dazu den AVV zwischen Aram Pflege GmbH und Eulah IT abschließen. Technisch beschrieben sind schon HTTPS, die verschlüsselte Ablage der Lebensläufe und der Löschlauf alle sechs Stunden. Formulierungen rechtlich prüfen lassen – `/datenschutz` (Abschnitte Kontaktformular, Bewerbungen, Empfänger)
- [ ] Betrieb – E-Mail-Anbieter für info@arampflege.de (Sitz in der EU, Auftragsverarbeitungsvertrag) – `/datenschutz`
- [ ] Recht – Erklärung zur Barrierefreiheit liegt als Entwurf vor (Selbstbewertung 2026-10-23, „teilweise vereinbar“); vor dem Livegang rechtlich prüfen lassen. Seit 2026-11-30 ohne Mitarbeiterzahl und ohne Berufung auf die Ausnahme für Kleinstunternehmen, weil das Team wächst (Wunsch des Kunden); die Seite nennt die Umsetzung jetzt ohne „freiwillig“. Die Barrieren „Platzhalter“ und „Formulare brauchen JavaScript“ wurden am 2026-10-23 auf Wunsch des Kunden aus der Liste genommen, obwohl sie noch bestehen; vor dem Livegang Platzhalter ersetzen – `/barrierefreiheit`
- [ ] Recht – Gelten die BFSG-Pflichten für die Aram Pflege GmbH (Kleinstunternehmen-Ausnahme nach § 3 Abs. 3 BFSG fällt mit dem wachsenden Team weg)? Die Erklärung beruft sich seit 2026-11-30 nicht mehr darauf; rechtlich klären – `/barrierefreiheit`
- [ ] Barrierefreiheit – Erklärung bei jeder größeren Änderung aktualisieren (bekannte Barrieren, Prüfdatum); Test mit Screenreader-Nutzerinnen und -Nutzern oder externe Prüfung wäre sinnvoll – `/barrierefreiheit`
- [ ] Recht – Einwilligungen für Teamfotos – Über uns
- [ ] Recht – **Blockiert den Livegang:** Quelle und Lizenz des Fotos auf `/karriere` (Handschlag im Bewerbungsgespräch) nachweisen; besser durch ein eigenes Foto des Teams ersetzen – `frontend/public/images/karriere/LICENSES.txt`
- [ ] Recht – **Vor dem Livegang:** Quelle und Lizenz der zwei Lottie-Animationen („Helping the needy“, „Helping Doctor to aged people“) nachweisen; kommerzielle Nutzung und Umfärben müssen erlaubt sein – `frontend/public/animations/LICENSES.txt`
- [ ] Recht – **Blockiert den Livegang:** Einwilligungstext für das Kontaktformular (Gesundheitsdaten, Art. 9 DSGVO), freigegeben vom Datenschutzbeauftragten; danach Versionskennung in `Consent.CurrentVersion` setzen (derzeit „entwurf“) – `frontend/app/features/forms/FormNotices.tsx`, `backend/src/Pflege.Api/Features/Forms/Consent.cs`
- [x] Recht – Löschfrist für Kontaktanfragen: 90 Tage (bestätigt 2026-10-23) – `Retention:RequestRetentionDays`, Datenschutzhinweis an den Formularen
- [x] Recht – Löschfrist für Bewerbungen und Lebensläufe: 180 Tage ab Eingang (bestätigt 2026-10-23) – `Retention:ApplicationRetentionDays`

## Inhalte
- [x] Leistungen – Angebot bestätigt (2026-10-22): Grundpflege, Behandlungspflege, Hauswirtschaftliche Versorgung, Betreuung und Entlastung, Verhinderungspflege, Pflegeberatung inkl. Beratungsbesuche – `frontend/app/content/services.ts`
- [ ] Leistungen – Alle Leistungstexte fachlich prüfen (Für wen, Was wir übernehmen, Wer die Kosten trägt, So beantragen Sie die Leistung) und Prüfdatum freigeben. Der sichtbare Entwurfshinweis wurde am 2026-10-23 auf Wunsch des Kunden entfernt; die Prüfung steht noch aus – `frontend/app/content/services.ts`
- [ ] Leistungen – „Wer zahlt was?“ und „Noch kein Pflegegrad?“ fachlich prüfen (Entwurfshinweis am 2026-10-23 auf Wunsch des Kunden entfernt) – `/leistungen`
- [ ] Leistungen – Rechnet Aram den Entlastungsbetrag und die Verhinderungspflege direkt mit der Pflegekasse ab? – `frontend/app/content/services.ts`
- [ ] Leistungen – Wer bezahlt die Pflegeberatung über den Beratungsbesuch hinaus? Auf der Seite ohne das Wort „kostenlos“ beantworten (Kunde, 2026-12-14) – Pflegeberatung
- [ ] Leistungen – Verhinderungspflege: ab wie vielen Stunden und zu welchen Zeiten? – Verhinderungspflege
- [x] Leistungen – Was der Dienst nicht anbietet (z. B. Palliativpflege, 24-Stunden-Betreuung) – entfallen: Abschnitt am 2026-10-23 auf Wunsch des Kunden entfernt
- [ ] Leistungen – Rechtliche Angaben vor dem Livegang gegen den aktuellen Gesetzesstand prüfen, besonders Verhinderungspflege (gemeinsamer Jahresbetrag seit Juli 2025, bis zu acht Wochen) und die Häufigkeit der Beratungsbesuche – `frontend/app/content/services.ts`
- [ ] Start – Ablauf der Versorgung: Entwurf mit vier Schritten bestätigen oder korrigieren – `frontend/app/content/home.ts`
- [x] Über uns – Text, Leitsatz und Start ab Januar 2027 (geliefert 2026-10-22) – `frontend/app/content/about.ts`
- [ ] Team – Namen, Funktionen und Fotos der Pflegedienstleitung und Ansprechpartner (sichtbarer Platzhalter am 2026-10-23 auf Wunsch des Kunden entfernt) – Über uns, Start
- [ ] Team – Name und Foto der Pflegedienstleitung für die Startseite (Text zum Team liegt vor) – `frontend/app/content/home.ts`
- [x] Karriere – Hinweis auf offene Stellen für die Startseite – `frontend/app/content/home.ts`
- [x] Karriere – Einleitung der Karriereseite – `frontend/app/content/careers.ts`
- [x] Karriere – Drei Stellen mit Titel und Umfang (bestätigt 2026-10-22) – `frontend/app/content/jobs.ts`
- [x] Karriere – Aufgaben, Voraussetzungen (Führerschein, Qualifikationen) und Angebot je Stelle; Einleitungstexte; Pflegefachkraft auch als stellvertretende Pflegedienstleitung; kein Veröffentlichungsdatum (Kunde, 2026-11-30) – `frontend/app/content/jobs.ts`
- [ ] Karriere – Qualifikationsoptionen im Bewerbungsformular bestätigen (Pflegefachkraft, Pflegehilfskraft oder Pflegeassistenz, Hauswirtschafts- oder Betreuungskraft, in Ausbildung, andere) – `frontend/app/content/careers.ts`
- [x] Karriere – Frist für die Rückmeldung auf Bewerbungen: spätestens am nächsten Werktag (Kunde, 2026-11-30; vorher 48 Stunden) – Bestätigung im Bewerbungsformular
- [x] Karriere – Dienstwagen, Diensthandy und Tablet (Kunde, 2026-11-30) – „Was dich bei uns erwartet“ (`frontend/app/content/careers.ts`)
- [x] Karriere – Zuschläge, Einarbeitung, bezahlte Fortbildungen (Kunde, 2026-11-30); weitere Zusagen nur nach Bestätigung – `frontend/app/content/careers.ts`, `jobs.ts`
- [x] Kontakt – Zusage, in welcher Frist Rückrufe erfolgen – entfallen: Rückruf wurde am 2026-10-23 auf Wunsch des Kunden entfernt
- [x] Kontakt – Zusage, in welcher Frist auf Nachrichten geantwortet wird: spätestens am nächsten Werktag (Kunde, 2026-11-30; vorher 48 Stunden) – `site.replyBy`: Kontakt-Karten (E-Mail), `/kontakt`, Bestätigung im Kontaktformular, Barrierefreiheitserklärung
- [x] Kontakt – Rufbereitschaft rund um die Uhr – entfallen: am 2026-11-30 auf Wunsch des Kunden überall entfernt, nur noch Bürozeiten
- [x] Kontakt – Das Erstgespräch ist kostenlos (bestätigt 2026-10-22); überall „Kostenloses Erstgespräch“ (Kunde, 2026-11-30) – Startseite oben, Kopfzeile, mobile Leiste
- [x] Kontakt – Der Kunde will „Beratungsgespräch“ statt „Kostenloses Erstgespräch“ und das Wort „kostenlos“ nirgends auf der Seite (2026-12-14, umgesetzt in allen sechs Sprachen). Die Übersetzungen der neuen Beschriftung sind Entwürfe wie die übrigen – Kopfzeile, Startbild, mobile Leiste, Meta-Beschreibungen von Startseite und Kontakt
- [ ] Kontakt – Optional: Hinweise zu Parkplätzen und barrierefreiem Zugang zum Büro – Kontakt-Karten (Adresse)
- [ ] Kontakt – Welcher Messenger für Angehörige? Vorher mit dem Datenschutzbeauftragten klären, ob er für Gesundheitsdaten zulässig ist – seit 2026-12-11 als WhatsApp vorbereitet, siehe Betrieb – WhatsApp-Kontakt
- [x] Einsatzgebiet – Startseiten-Abschnitt „Kommen wir auch zu Ihnen?“ nennt Gronau (Westfalen) und Umgebung – `frontend/app/content/home.ts`
- [ ] Alle Seiten – Kurzbeschreibung für Suchergebnisse (Meta-Description, max. 160 Zeichen) je Seite – `frontend/app/routes/*.tsx`
- [ ] Inhalte – Häufige Fragen (Kundenidee 2026-11-30, umgesetzt 2026-12-11 auf der Startseite und auf `/leistungen`): neun Fragen, darunter die zwei des Kunden; die übrigen sind typische Fragen anderer Pflegedienste, beschränkt auf Arams Leistungen, beantwortet nur mit Aussagen, die schon auf den Leistungsseiten stehen. Der Kunde muss alle Antworten fachlich prüfen und freigeben, besonders den Betrag 796 Euro (Pflegesachleistung bei Pflegegrad 2, Quelle Bundesgesundheitsministerium, Stand 14.09.2026) und „Wir rechnen diesen Betrag direkt mit der Pflegekasse ab“. Offen: Wie schnell kann Aram nach dem Erstgespräch mit der Pflege beginnen? (Platzhalter in der Antwort) – `frontend/app/i18n/de/faq.ts`
- [ ] Fotos – Team, Fahrzeuge, Büro, Einsatzgebiet; zuerst: Pflegedienstleitung im Büro, Querformat 5 : 4 (Startseite) – global
- [ ] Fotos – Eigene Fotos je Leistung und vom Team (Büro, Team, Fahrzeug; Querformat 3 : 2, Personen nur mit schriftlicher Einwilligung); ersetzen die lizenzfreien Pexels-Fotos mit Personen (seit 2026-12-06, Kundenfeedback A13) – `frontend/public/images/leistungen/`
- [ ] Fotos – Pflegeberatung: Soll das neue Foto (Beratung am Esstisch) auch oben auf der Seite die Lottie-Szene „Beratungsgespräch“ ersetzen? Bis zur Entscheidung von Eulah IT bleibt die Szene, das Foto erscheint nur in Karten und Übersicht – `frontend/app/routes/leistung.tsx`
- [ ] Fotos – Die Pflegekräfte auf den Leistungsfotos tragen Alltagskleidung, keine Dienstkleidung in Aram-Farben (frei lizenzierte Fotos mit Dienstkleidung ohne Kittel oder fremde Logos waren nicht zu finden). Mit eigenen Fotos lösen – `frontend/public/images/leistungen/`
- [ ] Videos – Eigene kurze Clips für den oberen Bereich (3–4 Clips à 6–10 Sekunden, Querformat, ruhige Alltagsszenen; Personen nur mit schriftlicher Einwilligung); ersetzen die lizenzfreien Übergangsvideos – `frontend/public/videos/`

## Betrieb
- [ ] Betrieb – **Blockiert den Livegang:** Wie liest der Pflegedienst eingegangene Anfragen, Bewerbungen und Lebensläufe? Lebensläufe liegen verschlüsselt auf dem Server und dürfen nicht unverschlüsselt per Mail verschickt werden. Die Benachrichtigungs-Mail enthält bewusst nur die Vorgangsnummer. Optionen: verschlüsselter Mailversand (S/MIME oder PGP) mit Inhalt oder ein geschützter Lesezugang – mit Kunde abstimmen. Empfehlung und Plan für den Lesezugang (2026-12-11, wartet auf Freigabe): `docs/PLAN-LESEZUGANG.md` – Backend
- [ ] Betrieb – Empfangspostfach für Benachrichtigungen und SMTP-Zugang eines EU-Anbieters – `Smtp:*` als Umgebungsvariablen
- [ ] Betrieb – Link-Vorschau (Open Graph) und canonical-Links zeigen auf `https://arampflege.de` (`site.url`). Dort läuft noch die Squarespace-Seite „Demnächst verfügbar“, deshalb erscheint das Vorschaubild erst nach dem Umzug der Domain. Facebook- und Instagram-Anzeigen erst danach auf arampflege.de verlinken und die Vorschau mit dem Facebook Sharing Debugger prüfen – `frontend/app/meta.ts`
- [ ] Betrieb – Nach dem nächsten Deploy prüfen: `curl -I https://arampflege-467q.vercel.app/` zeigt `X-Robots-Tag: noindex, nofollow`; `/robots.txt` und `/sitemap.xml` liefern 200 (werden beim Build erzeugt, `frontend/scripts/seo-files.mjs`) – `vercel.json`
- [ ] Betrieb – Nach dem Umzug auf arampflege.de die Vorschau-Adresse `arampflege-467q.vercel.app` auf arampflege.de umleiten (Domain bei Vercel verbinden, Weiterleitung einrichten) – Vercel
- [ ] Betrieb – `vercel.json`: `backend/Dockerfile.vercel` baut das Backend seit 2026-11-25 (Eulah IT). Damit es dort startet, braucht der Vercel-Dienst die Umgebungsvariablen `ConnectionStrings__Default` (PostgreSQL), `Smtp__*`, `Storage__ApplicationFilesPath` und `DataProtection__KeysPath` mit dauerhaftem Speicher; ohne sie bricht der Start ab (`ValidateOnStart`). Offen bleibt, ob das Backend überhaupt auf Vercel oder beim EU-Hoster laufen soll (Vercel für den Betrieb abgelehnt, 2026-10-23). Nach dem nächsten Deploy außerdem prüfen, ob unbekannte Adressen (z. B. `/gibt-es-nicht`) die 404-Seite mit Status 404 liefern; die Umleitung aller Adressen auf `/index.html` ist seit 2026-12-09 entfernt, Vercel liefert dafür `404.html` – `vercel.json`
- [ ] Betrieb – Prüfung hochgeladener Dateien auf Schadsoftware (z. B. ClamAV) gewünscht? Derzeit werden nur Typ (Magic Bytes) und Größe geprüft – Backend
- [ ] Betrieb – WhatsApp-Kontakt (Kundenidee 2026-11-30, vorbereitet 2026-12-11): WhatsApp Business einrichten und die Nummer in `frontend/app/content/site.ts` (`whatsapp`) eintragen. Bis dahin zeigt die WhatsApp-Karte in den Kontakt-Karten einen Platzhalter, der WhatsApp-Knopf der mobilen Kontaktleiste führt zu dieser Karte (`/kontakt#whatsapp`, Entscheidung 2026-12-12: auf Wunsch von Eulah IT schon vor der Nummer sichtbar). Nur ein normaler wa.me-Link, kein eingebettetes Widget. Vor dem Livegang: Abschnitt „Kontakt per WhatsApp“ der Datenschutzerklärung vom Datenschutzbeauftragten prüfen lassen (Übermittlung in die USA, Löschfrist der Chats, Hinweis „keine Gesundheitsangaben über WhatsApp“) – Kontakt-Karten, mobile Kontaktleiste, `/datenschutz#whatsapp-titel`

## Mehrsprachigkeit
- [ ] Rechtsseiten – Impressum, Datenschutz und Barrierefreiheit erst nach der deutschen Rechtsprüfung übersetzen (Plan Mehrsprachigkeit, Phase 7). Bis dahin zeigen die anderen Sprachfassungen den deutschen Text mit Hinweis in der Seitensprache. Kunde entscheidet: Genügt das für den Livegang? – `frontend/app/components/GermanOnly/`, `frontend/app/routes/{impressum,datenschutz,barrierefreiheit}.tsx`
- [ ] Englisch – Übersetzung muttersprachlich und pflegefachlich prüfen lassen, danach in `localeInfo` auf `published: true` setzen. Bis dahin nur mit `I18N_DRAFTS=1` gebaut und `noindex`. Prüftabelle: `npm run i18n:export -- en` (im Ordner `frontend/`) – `frontend/app/i18n/en/`, Glossar `docs/glossar/en.md`
- [ ] Niederländisch – Übersetzung muttersprachlich und pflegefachlich prüfen lassen, danach in `localeInfo` auf `published: true` setzen. Bis dahin nur mit `I18N_DRAFTS=1` gebaut und `noindex`. Prüftabelle: `npm run i18n:export -- nl` (im Ordner `frontend/`) – `frontend/app/i18n/nl/`, Glossar `docs/glossar/nl.md`
- [ ] Türkisch – Übersetzung muttersprachlich und pflegefachlich prüfen lassen, danach in `localeInfo` auf `published: true` setzen. Bis dahin nur mit `I18N_DRAFTS=1` gebaut und `noindex`. Prüftabelle: `npm run i18n:export -- tr` (im Ordner `frontend/`) – `frontend/app/i18n/tr/`, Glossar `docs/glossar/tr.md`
- [ ] Russisch – Übersetzung muttersprachlich und pflegefachlich prüfen lassen, danach in `localeInfo` auf `published: true` setzen. Bis dahin nur mit `I18N_DRAFTS=1` gebaut und `noindex`. Prüftabelle: `npm run i18n:export -- ru` (im Ordner `frontend/`) – `frontend/app/i18n/ru/`, Glossar `docs/glossar/ru.md`. Bitte auch prüfen: Menüpunkt „Регион“ für das Einsatzgebiet (aus Platzgründen kurz)
- [ ] Arabisch – Übersetzung muttersprachlich und pflegefachlich prüfen lassen, danach in `localeInfo` auf `published: true` setzen. Bis dahin nur mit `I18N_DRAFTS=1` gebaut und `noindex`. Prüftabelle: `npm run i18n:export -- ar` (im Ordner `frontend/`) – `frontend/app/i18n/ar/`, Glossar `docs/glossar/ar.md`. Bitte auch prüfen: Anrede im Plural auf den Karriereseiten, „(ذكر/أنثى/متنوع)“ für „(m/w/d)“, Darstellung der Zeitspannen („8:00–16:00“) von rechts nach links
- [ ] Arabisch – Lighthouse Performance mobil liegt lokal bei 89–90, Ziel ≥ 90 vor der Veröffentlichung (Russisch 90–91, vorher 84–86 bzw. 89; seit 2026-12-09 eine variable Schriftdatei je Schrift statt vier). Der Rest ist dieselbe Verzögerung beim Startbild, die auch die deutsche Startseite auf genau 90 hält. Auf dem echten Hosting (HTTP/2, CDN) erneut messen – `frontend/app/styles/fonts.css`, Startbild `frontend/app/components/HeroVideo/`
- [ ] Alle Sprachen – Welche Sprachen spricht das Team am Telefon und beim Hausbesuch? (Plan Mehrsprachigkeit, Frage 7) – `ui.contactPanel.spokenLanguages` in jeder Übersetzung, derzeit `[[INHALT FEHLT: Sprachen, die das Team am Telefon spricht]]`
- [ ] Betrieb – Soll die Vercel-Vorschau die Entwürfe zeigen? Dann dort die Umgebungsvariable `I18N_DRAFTS=1` setzen; für den Livegang nicht setzen – Vercel

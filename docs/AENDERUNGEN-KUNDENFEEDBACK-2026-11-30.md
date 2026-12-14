# Änderungen aus dem Kundenfeedback vom 30.11.2026

Diese Datei ist eine Arbeitsanweisung für einen Agenten. Sie fasst zwei Dateien des Kunden zusammen:

- „Feedback Webseite Entwurf 1 – Eulah IT (2026-11-30)“, geprüfte Fassung: https://arampflege-467q.vercel.app/, Serverstand 25.11.2026
- „Karriere – Textanpassungen für Eulah IT (2026-11-30)“

Alle Kundentexte stehen hier wortgleich. Die Originaldateien brauchst du nicht.

Zeilennummern beziehen sich auf den Stand von Commit `4a2fac7`. Prüfe sie vor jeder Änderung, sie können sich verschoben haben.

---

## 0. Arbeitsregeln

1. **Vorher lesen:**
   - `AGENTS.md`, `frontend/AGENTS.md`, `backend/AGENTS.md`
   - `docs/DESIGN.md`, `docs/CONTENT.md`, `docs/OFFENE-PUNKTE.md`
2. **Ein Commit pro Aufgabe.** Commit-Nachrichten auf Englisch. Hake jede erledigte Aufgabe hier ab (`- [x]`).
3. **Reihenfolge:**
   1. Abschnitt 1: Regel-Ausnahmen dokumentieren
   2. Abschnitt 2: deutsche Text- und Konfigurationsänderungen (A1–A4, A6–A11, A13, A14)
   3. Mehrsprachigkeit (A5), zuletzt. So werden nur fertige deutsche Texte übersetzt.
   4. Navigation (A12), ganz am Ende. Logo-Text und Sprachwahl verändern die Breite des Headers.
4. **Vor A5 einen eigenen Plan schreiben und bestätigen lassen.** A5 ist ein großes Feature, `AGENTS.md` verlangt das.
5. **Nichts erfinden.** Was der Kunde nicht geliefert hat, wird `[[INHALT FEHLT: …]]` und kommt in `docs/OFFENE-PUNKTE.md`.
6. **Rechtliche Texte nicht raten.** Gilt für Datenschutz, Impressum und Barrierefreiheitserklärung (`AGENTS.md` Regel 6). Wo ein Rechtstext inhaltlich neu formuliert werden muss: Entwurf schreiben, im Commit und in `OFFENE-PUNKTE.md` als „rechtlich prüfen“ markieren.
7. **Schließt eine Aufgabe einen Eintrag in `OFFENE-PUNKTE.md`, entferne oder aktualisiere ihn.** Das gilt z. B. für Dienstwagen, Führerschein, Arbeitsbedingungen und die Antwortzeit.

---

## 1. Ausnahmen von Projektregeln dokumentieren

Der Kunde wünscht einige Dinge ausdrücklich, die gegen bestehende Regeln verstoßen. Setze sie um und trage die Ausnahme jeweils mit **„Entscheidung 2026-11-30, auf ausdrücklichen Wunsch des Kunden“** ein. Das Muster steht in den bestehenden Ausnahmen vom 2026-10-22.

- [x] **Leistungsfotos mit Menschen (A13).** Diese Stellen anpassen:
  - `AGENTS.md` Regel 2: Die Leistungsseiten zeigen jetzt lizenzfreie Fotos **mit Personen** statt Gegenständen. Lizenzen stehen in `frontend/public/images/leistungen/LICENSES.txt`. Die Fotos werden ersetzt, sobald eigene vorliegen.
  - `docs/DESIGN.md` Z. 120 („Stockfotos … verboten“) und Z. 178 (Absatz zu den Übergangsfotos): Ausnahme für die Leistungsbilder ergänzen.
- [x] **Ton der Karriereseiten (A7).** Diese Kundentexte verletzen `docs/CONTENT.md`:
  - Floskeln: „Pflege ist Herzenssache“, „mit Herz“, „großes Herz“, „herzliches Team“, „attraktives Gehalt“
  - KI-Muster: rhetorische Einstiegsfragen wie „Du pflegst mit Herz und …?“ und „Du hast ein großes Herz …?“

  In `CONTENT.md` unter „Verboten“ eine Ausnahme eintragen: Sie gilt **nur für die Karriereseiten** und nur für die Texte aus A7. Den Rest der Seite betrifft sie nicht.
- [x] **Digitale Pflegedokumentation.** `docs/CONTENT.md` Z. 45 nennt die digitale Pflegedokumentation „nicht vorhanden“. Der Kunde schreibt jetzt „Diensthandy und Tablet für die digitale Pflegedokumentation“. Ändere Z. 45 so: Die digitale Pflegedokumentation wurde am 2026-11-30 bestätigt, für die Karriereseiten.
- [x] **Benefits in Stellenanzeigen.** `docs/CONTENT.md` Z. 51 verbietet erfundene Gehälter, Zuschläge und Benefits. Die Benefits aus A7 hat der Kunde selbst geliefert. Vermerke, dass sie am 2026-11-30 bestätigt wurden. Konkrete Beträge bleiben verboten.
- [x] **Rufbereitschaft (A1).** In `docs/DESIGN.md` Z. 143 und Z. 154 „Rufbereitschaft“ streichen. Es gibt keine Rufbereitschaft rund um die Uhr. Genannt werden nur noch die Bürozeiten.
- [x] **Startseite (A8).** In `docs/DESIGN.md` Z. 282 „kostenloses Beratungsgespräch“ durch „kostenloses Erstgespräch“ ersetzen.

---

## 2. Aufgaben

### Teil A: Muss vor dem Livegang behoben werden

#### A1. „24/7 erreichbar“ und Rufbereitschaft überall entfernen

> **Kunde:** „24/7 erreichbar“ bitte überall entfernen. Eine Rufbereitschaft rund um die Uhr können wir nicht gewährleisten. Betroffen sind die Startseite (Kopfbereich und Kontaktbereich), „Über uns“ („Persönlich erreichbar“) und die Kontaktseite (Telefon und Bürozeiten). Es sollen nur noch die Bürozeiten Mo–Fr 8–16 Uhr genannt werden. Bitte auch die Öffnungszeiten in den Firmendaten für Google (schema.org) entsprechend prüfen.

- [x] `frontend/app/content/site.ts` Z. 50: `onCallService` löschen.
- [x] `frontend/app/components/ContactPanel/ContactPanel.tsx`:
  - Z. 30: die Zeile „Rufbereitschaft: …“ auf der Telefonkarte entfernen.
  - Z. 76–85: die Tabellenzeile „Rufbereitschaft“ entfernen.
  - Test `ContactPanel.test.tsx` Z. 35 anpassen.
- [x] `frontend/app/components/SiteFooter/SiteFooter.tsx` Z. 33–34: Rufbereitschaft entfernen.
- [x] `frontend/app/routes/home.tsx` Z. 60–69: in der Liste „Erreichbarkeit“ im Startbild nur noch Telefon und Bürozeiten nennen.
- [x] `frontend/app/content/about.ts`:
  - Z. 8, Fließtext „wir sind persönlich erreichbar“: prüfen, ob der Satz ohne Rufbereitschaft stimmt.
  - Z. 14–15, Karte „Persönlich erreichbar“: der Text nennt nur noch die Bürozeiten, z. B. „Im Büro Mo–Fr 8–16 Uhr.“ Verwende dafür `site.officeHours`.
- [x] schema.org prüfen: `frontend/app/content/structuredData.ts` Z. 18–23 und `site.ts` Z. 48–49. Der Sollwert ist Mo–Fr 08:00–16:00. Er ist heute schon so gesetzt, also nur bestätigen. Es darf kein 24/7-Eintrag existieren.
- [x] Zum Schluss nach Resten suchen: `grep -rniE "24/7|rufbereitschaft|rund um die uhr|onCallService" frontend/app docs`. Treffer, die nichts mit den Öffnungszeiten zu tun haben, bleiben, z. B. „24 Stunden“ in `barrierefreiheit.tsx` Z. 157.

#### A2. Datenschutz: Wo liegen die Formulardaten?

> **Kunde:** In der Datenschutzerklärung steht „in unserer Datenbank“. Bitte nennen: welcher Dienst, wo gespeichert, wer Zugriff hat, wie die automatische Löschung nach 90 / 180 Tagen umgesetzt ist. Dazu brauchen wir den **Auftragsverarbeitungsvertrag (AVV)** mit Eulah IT (offen aus unserer Mail mit den 6 Punkten).

Diese Aufgabe kann der Agent **nur vorbereiten**. Hoster, Speicherort, Zugriffsberechtigte und AVV muss Eulah IT liefern.

Technisch existiert heute:

- PostgreSQL über EF Core, eingerichtet in `backend/src/Pflege.Api/Program.cs` Z. 20–26. Tabellen `ContactRequests` und `JobApplications`.
- Lebensläufe werden als verschlüsselte Dateien gespeichert: `backend/src/Pflege.Api/Infrastructure/Storage/EncryptedFileStore.cs`.
- Automatische Löschung: `backend/src/Pflege.Api/Infrastructure/Retention/RequestRetention.cs`. Der Job läuft alle 6 Stunden. Er löscht Anfragen nach `RequestRetentionDays` und Bewerbungen nach `ApplicationRetentionDays`, bei Bewerbungen zuerst die Datei. Die Optionen stehen in `RetentionOptions.cs`, der Test in `backend/tests/Pflege.Api.Tests/RequestRetentionTests.cs`.
- **Lücke:** Die Werte 90/180 stehen nur in `appsettings.Development.json` Z. 17–19, mit dem veralteten Kommentar „Platzhalter“. In `appsettings.json` fehlen sie. Für die Produktion müssen sie gesetzt sein, entweder in `appsettings.json` oder als Umgebungsvariablen `Retention__*`.

Aufgaben:

- [x] Die Werte 90/180 als Standard in `backend/src/Pflege.Api/appsettings.json` eintragen und den Platzhalter-Kommentar entfernen. Das Frontend liest dieselben Werte aus `site.ts` Z. 54. Beide müssen übereinstimmen.
- [x] `frontend/app/routes/datenschutz.tsx` Z. 175 („in unserer Datenbank“) ergänzen:
  - Was technisch feststeht: verschlüsselte Übertragung, verschlüsselte Ablage der Lebensläufe, automatische Löschung, Prüfintervall.
  - Was fehlt, als `[[INHALT FEHLT: Hoster und Serverstandort der Datenbank]]`, `[[INHALT FEHLT: Wer hat Zugriff auf Anfragen und Bewerbungen?]]` und `[[INHALT FEHLT: Auftragsverarbeiter (Eulah IT, Hoster) mit AVV]]`.
- [x] In `docs/OFFENE-PUNKTE.md` unter „Rechtliches“ eintragen: AVV Eulah IT, Hoster und Speicherort der Datenbank, Zugriffsberechtigte. Formulierungen rechtlich prüfen lassen.

#### A3. Favicon: das Aram-Herz statt orangefarbenem Pfeil

**Befund (2026-12-06):** Die Vorschau-Adresse lieferte bereits das Herz mit Schriftzug aus (`/favicon.ico`, 200). Der Pfeil kam vermutlich aus dem Browser-Cache. Neu: Herz ohne Schriftzug (bei 16 px lesbarer), Links mit `?v=2`.

> **Kunde:** Favicon (Symbol im Browser-Tab) ist ein orangefarbener Pfeil, nicht unser Logo. Bitte das Aram-Herz als Favicon einsetzen.

- [x] Es gibt **keine SVG-Datei** des Logos, nur `frontend/public/images/logo-aram-160.png` und `logo-aram-320.png`. Schneide das Herzmotiv aus `logo-aram-320.png` aus und erzeuge daraus:
  - `frontend/public/favicon.ico` (16, 32 und 48 px)
  - `frontend/public/favicon-32.png`
  - `frontend/public/apple-touch-icon.png` (180 px, mit hellem Hintergrund statt transparent)

  Das Motiv muss auch bei 16 px erkennbar sein.
- [x] Prüfen, ob `frontend/app/root.tsx` Z. 30–32 (`links`) auf diese Dateien zeigt. Den Browser-Cache umgehen, z. B. mit einem Versions-Query-Parameter.
- [x] Prüfen, ob irgendwo noch ein altes Favicon mit dem orangefarbenen Pfeil liegt, z. B. ein Vite- oder Vercel-Standard oder im Build-Output. Das Pfeil-Symbol kommt wahrscheinlich von Vercel, weil das Favicon dort nicht ausgeliefert wird. Dazu passt der kaputte `vercel.json`, siehe A11.
- [x] Eintrag in `OFFENE-PUNKTE.md`: Das Logo als Vektordatei (SVG) vom Kunden anfordern. Damit lassen sich Favicon und Logo dann sauber neu erzeugen.

#### A4. Barrierefreiheitserklärung ohne Mitarbeiterzahl

> **Kunde:** Dort steht, dass wir „weniger als zehn Personen“ beschäftigen. Das wird sich bald ändern. Bitte neutral formulieren, ohne Mitarbeiterzahl.

- [x] `frontend/app/routes/barrierefreiheit.tsx` Z. 81–85, Abschnitt `rechtsrahmen`. Der Absatz begründet gerade, dass das BFSG als Kleinstunternehmen nicht gilt. Wenn das Unternehmen wächst, fällt diese Begründung weg. Deshalb nicht nur die Zahl streichen, sondern den Absatz neutral fassen. Vorschlag: Die Begründung mit „Kleinstunternehmen“ ganz entfernen und nur sagen, dass die Webseite die Anforderungen von BFSG und WCAG 2.2 AA umsetzt.
- [x] Den folgenden Absatz anpassen: „Wir setzen die Anforderungen trotzdem freiwillig um …“ passt ohne die Kleinstunternehmen-Begründung nicht mehr.
- [x] Test `frontend/app/routes/barrierefreiheit.test.tsx` anpassen.
- [x] Rechtstext: im Commit und in `OFFENE-PUNKTE.md` als „rechtlich prüfen“ markieren.

#### A5. Mehrsprachigkeit: Deutsch, Russisch, Englisch, Niederländisch, Türkisch, Arabisch

> **Kunde (wortgleich):**
> **Mehrsprachigkeit – bitte jetzt schon umsetzen (wichtig):** Zusätzlich zu Deutsch soll die Webseite in **Russisch, Englisch, Niederländisch, Türkisch und Arabisch** verfügbar sein. Bitte **direkt von euch programmiert**, also **keine Übersetzungs-App, kein Plugin, kein Google Translate und kein anderer Drittanbieter**. Dazu:
> - **Alle Seiten** vollständig übersetzt, inklusive Leistungsseiten, Karriere, Kontakt- und Bewerbungsformular samt Fehlermeldungen, Impressum, Datenschutz und Barrierefreiheit.
> - **Sprachwahl gut sichtbar** in der Kopfzeile (auch am Handy), mit dem Namen der Sprache in der jeweiligen Sprache (z. B. „Türkçe“, „Русский“, „العربية“), nicht nur mit Flaggen.
> - **Eigene Adresse je Sprache** (z. B. arampflege.de/tr/), damit Google die Sprachversionen findet (hreflang).
> - **Arabisch von rechts nach links** (RTL): Layout, Menü, Pfeile und Formulare müssen gespiegelt werden.
> - **Schriften:** Die jetzigen Schriften decken nur lateinische Buchstaben ab. Für Russisch (kyrillisch) und Arabisch bitte passende, gut lesbare Schriften ergänzen, ebenfalls vom eigenen Server.
> - **Übersetzungsqualität:** Fachbegriffe wie Pflegegrad, Pflegekasse, Entlastungsbetrag oder Verhinderungspflege müssen korrekt übersetzt sein; den deutschen Begriff bitte in Klammern dazuschreiben. Keine reine Maschinenübersetzung ohne Prüfung. Bitte sagt uns, wie ihr die Übersetzungen erstellt und prüfen lasst und ob dafür Mehrkosten entstehen.
> - Rechtlich verbindlich bleibt die deutsche Fassung von Impressum und Datenschutzerklärung; ein kurzer Hinweis darauf in den übersetzten Fassungen.

**Erst einen eigenen Plan schreiben und bestätigen lassen.** Der Plan muss mindestens diese Punkte klären. Entwurf: [`docs/PLAN-MEHRSPRACHIGKEIT.md`](PLAN-MEHRSPRACHIGKEIT.md) (2026-12-06). Phase 1 bis 3 (unsichtbare Vorarbeiten) sind erledigt. Phase 4 (Englisch als Entwurf, Sprachwahl, Sprachhinweis, hreflang, Fehlercodes, Prüftabellen) ist erledigt (2026-12-06); Englisch geht erst nach muttersprachlicher Prüfung live.

Ausgangslage im Repo:

- Es gibt **kein i18n**. `<html lang="de">` steht fest in `frontend/app/root.tsx` Z. 42.
- Die Texte liegen verteilt:
  - in `frontend/app/content/*.ts`: `site`, `home`, `about`, `services`, `careers`, `jobs`, `navigation`
  - direkt in Routen, z. B. `routes/datenschutz.tsx`, `impressum.tsx`, `barrierefreiheit.tsx`
  - in Komponenten und Formularen (`features/contact/ContactForm.tsx`, `features/application/ApplicationForm.tsx`), samt Fehlermeldungen
- Routen stehen in `frontend/app/routes.ts`, das Prerendering in `frontend/react-router.config.ts` (`ssr: false`, `prerender: true`). Leistungs- und Stellenrouten werden pro Slug erzeugt.
- Meta-Tags laufen über `pageMeta` in `frontend/app/meta.ts`.
- Schema.org-Daten stehen in `frontend/app/content/structuredData.ts`.
- Schriften: `frontend/app/styles/fonts.css` und `frontend/public/fonts/`. Atkinson Hyperlegible Next und Plus Jakarta Sans liegen nur mit den Subsets `latin` und `latin-ext` vor.
- Das Backend liefert eventuell Fehlermeldungen für die Formulare. Prüfen, ob diese übersetzt oder auf Codes umgestellt werden müssen.

Anforderungen an die Umsetzung:

- [x] **Keine neue Abhängigkeit ohne Begründung** (`AGENTS.md` Regel 5). Prüfen, ob eine schlanke eigene Lösung reicht, z. B. ein typisiertes Wörterbuch pro Sprache, ein Sprachparameter in den Routen und ein Hook oder Context. Wenn doch eine Bibliothek nötig ist, begründen.
- [x] **URLs:**
  - Deutsch bleibt ohne Präfix (`/`, `/leistungen/…`), damit bestehende Links weiter funktionieren.
  - Die anderen Sprachen bekommen ein Präfix: `/ru/`, `/en/`, `/nl/`, `/tr/`, `/ar/`.
  - Im Plan klären, ob die Slugs übersetzt werden oder deutsch bleiben. Empfehlung: deutsch lassen, das vereinfacht Routen, Sitemap und hreflang.
  - Alle Sprachversionen werden prerendert.
- [x] **`lang` und `dir`:** Auf jeder Seite `<html lang="…" dir="ltr|rtl">`. Für `ar` gilt `dir="rtl"`.
- [x] **hreflang:**
  - Auf jeder Seite `<link rel="alternate" hreflang="…">` für alle 6 Sprachen, dazu `x-default`, das auf Deutsch zeigt.
  - Kanonische URL pro Sprache.
  - `og:locale` und `og:locale:alternate`, siehe A10.
- [x] **Sprachwahl im Header:**
  - Gut sichtbar, auch am Handy, also nicht nur im aufgeklappten Menü.
  - Sprachnamen als Eigennamen: Deutsch, Русский, English, Nederlands, Türkçe, العربية.
  - Keine Flaggen als einziges Merkmal.
  - Jeder Eintrag bekommt `lang` (und `dir`), damit Screenreader ihn richtig aussprechen.
  - Die Sprachwahl führt auf **dieselbe Seite** in der anderen Sprache.
  - Mit der Tastatur bedienbar, mit sichtbarem Fokus, die aktuelle Sprache mit `aria-current`.
  - Siehe auch A12 (Platz im Header).
- [x] **RTL für Arabisch:**
  - Layout, Menü, Raster, Pfeile, Drehkarten, Zeitleisten und Formulare spiegeln.
  - In CSS Modules auf logische Properties umstellen: `margin-inline-start`, `inset-inline-end`, `text-align: start` usw.
  - Richtungspfeile per `:dir(rtl)` oder `[dir="rtl"]` spiegeln, Symbole ohne Richtung nicht.
  - Telefonnummern, E-Mail-Adressen und Postleitzahlen bleiben LTR, z. B. mit `dir="ltr"` oder `<bdi>`.
  - Animationen prüfen: Einblenden, „Foto gleitet von seiner Seite herein“ in `ServiceShowcase`.
- [x] **Schriften:**
  - Für Kyrillisch und Arabisch eine selbst gehostete, gut lesbare Schrift mit Open-Font-Lizenz ergänzen. Vorschlag: Noto Sans (Subset `cyrillic`, `cyrillic-ext`) und Noto Sans Arabic oder IBM Plex Sans Arabic.
  - Als WOFF2 mit passendem `unicode-range` in `fonts.css`, Lizenzdateien in `frontend/public/fonts/`.
  - Nur die Schriftschnitte, die wirklich gebraucht werden.
  - Preload nur auf Seiten der jeweiligen Sprache.
  - Prüfen, ob Atkinson Hyperlegible Next inzwischen ein kyrillisches Subset hat.
  - Die Typografie-Abschnitte in `docs/DESIGN.md` ergänzen.
- [x] **Übersetzungen:**
  - Alle Seiten vollständig übersetzen: Start, Leistungen samt Unterseiten, Einsatzgebiet, Über uns, Karriere samt Stellen, Bewerbung, Kontakt, Formulare samt Fehler- und Erfolgsmeldungen, Impressum, Datenschutz, Barrierefreiheit, 404, Seitentitel, Meta-Beschreibungen, Alt-Texte und `aria-label`s.
  - Fachbegriffe korrekt übersetzen und **beim ersten Vorkommen den deutschen Begriff in Klammern** dazuschreiben. Beispiel für Englisch: „care level (Pflegegrad)“, „long-term care insurance fund (Pflegekasse)“, „relief amount (Entlastungsbetrag)“, „respite care (Verhinderungspflege)“. Mindestens für die Begriffe aus der Tabelle in `docs/CONTENT.md`.
  - Ein Glossar pro Sprache unter `docs/` anlegen, damit Begriffe überall gleich übersetzt werden.
  - Die Regeln aus `CONTENT.md` gelten sinngemäß in jeder Sprache: Sie-Form, auf den Karriereseiten die Du-Form, kurze Sätze, keine Floskeln. Im Englischen gibt es keine Unterscheidung zwischen Sie und du. Für ru, nl und tr die passende Höflichkeitsform verwenden.
  - **Alle Übersetzungen sind Entwürfe.** In `OFFENE-PUNKTE.md` pro Sprache eintragen: „Übersetzung muss muttersprachlich und fachlich geprüft werden“. Das geht an Eulah IT und den Kunden. Platzhalter `[[INHALT FEHLT …]]` werden nicht übersetzt, sondern als Platzhalter übernommen.
- [x] **Rechtsseiten:** Impressum, Datenschutz und Barrierefreiheitserklärung bekommen in jeder Übersetzung oben einen kurzen Hinweis, dass die deutsche Fassung rechtlich verbindlich ist, mit Link dorthin.
- [x] **Sitemap und robots.txt** aus A11 um alle Sprachversionen erweitern, mit `xhtml:link`-hreflang in der Sitemap.
- [x] **Tests:**
  - Vitest für Sprachumschaltung, `lang` und `dir`.
  - Playwright und axe für jede Sprache, mindestens für Startseite, eine Leistungsseite, Kontakt und Bewerbung.
  - RTL-Screenshots oder manuelle Prüfung der arabischen Version bei 360 px und Desktopbreite.
- [ ] **Performance:** Jede Seite lädt nur das Wörterbuch ihrer Sprache. Lighthouse-Ziele wie in der DoD. Stand 2026-12-09: Jede Seite lädt nur ihr Wörterbuch. Lighthouse Performance mobil: Russisch 90–91, Arabisch 89–90 (siehe `OFFENE-PUNKTE.md`, Mehrsprachigkeit). Alle anderen Lighthouse-Ziele sind erreicht.

### Teil B: Sollte geändert werden

#### A6. Firmenname „Aram Pflege GmbH“ statt „Aram“

> **Kunde:** Im Seitentitel und im Logo-Text steht nur „Aram“. Bitte überall **„Aram Pflege GmbH“** bzw. im Logo „Aram Pflege“ (Seitentitel z. B. „Ambulante Pflege in Gronau – Aram Pflege GmbH“).

- [x] `frontend/app/content/site.ts` Z. 3: `name: "Aram"` wird `"Aram Pflege"`. Vorher mit `grep -rn "site.name" frontend/app` alle Verwendungen prüfen. An manchen Stellen passt `site.legalName` („Aram Pflege GmbH“) besser.
- [x] Logo-Text in `frontend/app/components/SiteHeader/SiteHeader.tsx` Z. 61–74 und `SiteFooter.tsx` Z. 13–14: „Aram Pflege“, Tagline darunter wie bisher.
- [x] `frontend/app/meta.ts`, `pageMeta`: Das Titel-Suffix „– Aram“ wird „– Aram Pflege GmbH“.
- [x] `frontend/app/routes/home.tsx` Z. 30–36: Der Titel wird „Ambulante Pflege in Gronau – Aram Pflege GmbH“.
- [x] Die Meta-Beschreibung der Startseite ist noch der Platzhalter `[[INHALT FEHLT…]]`, ebenso `routes/stelle.tsx` Z. 18. Mit vorhandenen, bestätigten Inhalten füllen (Leistungen, Einsatzgebiet). Sonst als offenen Punkt belassen. Wird für A10 gebraucht.
- [x] Fehlerseiten-Titel in `root.tsx` Z. 68 anpassen.
- [x] Schema.org (`structuredData.ts`): `name` = „Aram Pflege GmbH“, falls dort `site.name` verwendet wird.
- [x] Karriere-Überschrift „Arbeiten bei Aram“, siehe A7. Erledigt: „Arbeiten bei der Aram Pflege GmbH“.
- [x] Mit grep nach weiteren Stellen suchen, an denen nur „Aram“ steht: `grep -rnw "Aram" frontend/app`.
- [x] Prüfen, ob der Header mit dem längeren Logo-Text bei 360 px, 200 % Zoom und mittlerer Breite noch passt. Siehe A12.

#### A7. Karriere-Texte anpassen

> **Kunde:** Eure Texte gefallen uns grundsätzlich gut, bitte nicht neu schreiben. […] Unser Ton: **herzlich und positiv**. Pflege ist für uns Herzenssache, und das soll man spüren. […] Was hier nicht steht, bleibt wie es ist.

Die neuen Texte **wortgleich** übernehmen, auch wenn sie gegen `CONTENT.md` verstoßen. Die Ausnahme ist in Abschnitt 1 dokumentiert.

Betroffene Dateien:

- `frontend/app/content/careers.ts`: Einleitung `careersIntro`, `employerPromises` mit Überschrift, Intro und Kacheln
- `frontend/app/content/jobs.ts`: die drei Stellen
- `frontend/app/routes/karriere.tsx`: Übersicht
- `frontend/app/routes/stelle.tsx`: Stellenseite. Rendert `frontend/app/components/JobPosting/JobPosting.tsx`.
- `frontend/app/components/JobList/JobList.tsx`: Liste
- `frontend/app/components/EmployerPromises/`: Kacheln
- `frontend/app/components/Icon/icons.tsx`: Symbole

Strukturänderungen:

- [x] Der Typ `Job` braucht ein neues Feld für den **kurzen Einleitungstext** unter dem Titel, z. B. `intro: string`. Es wird in `JobPosting.tsx` gerendert.
- [x] Der Typ `EmployerPromise.icon` braucht ein Symbol für die neue Kachel „Fortbildungen“, z. B. `"training"` mit einem Buch- oder Hut-Symbol in `icons.tsx`. Keine Herzen oder Hände als Symbol (`DESIGN.md` Z. 90).
- [x] **„Veröffentlicht am 22.10.2026“ weglassen** (der Kunde bietet „weglassen oder aktuelles Datum“; Weglassen veraltet nicht).
  - Die Anzeige in `JobList.tsx` Z. 23 und `JobPosting.tsx` Z. 43 entfernen.
  - Das Feld `postedOn` in `jobs.ts` entfernen, falls es sonst nirgends gebraucht wird.
  - Test `JobPosting.test.tsx` Z. 53 anpassen.
- [x] Die Kommentare in `careers.ts` und `jobs.ts` aktualisieren. Dort steht „No bonuses, training or other benefits“, und `MISSING_OFFER` wird nicht mehr gebraucht. Neu: am 2026-11-30 vom Kunden bestätigt.
- [x] Die Aufgabenlisten hat der Kunde bestätigt („Eure Liste bleibt“). Prüfen, was `draft: true` bewirkt, und auf `false` setzen, wenn keine Platzhalter mehr übrig sind.
- [x] Erledigte offene Punkte aus `OFFENE-PUNKTE.md` entfernen: Dienstwagen oder Fahrtkosten, Führerschein, Arbeitsbedingungen, Qualifikationen.

##### 7.1 Übersichtsseite /karriere

- [x] **Einleitung** (`careersIntro`)
  - Bisher: Wir versorgen Menschen in Gronau, Epe und Umgebung zu Hause. Dafür suchen wir dich: als Pflegefachkraft, Pflegehilfskraft oder Hauswirtschafts- und Betreuungskraft in unserem Team mit einer qualifizierten Pflegedienstleitung.
  - Neu: **Wir versorgen Menschen in Gronau, Epe und Umgebung zu Hause. Gerade bauen wir unser Team auf und suchen dich: als Pflegefachkraft, Pflegehilfskraft oder Hauswirtschafts- und Betreuungskraft. Sei von Anfang an dabei und gestalte mit, wie gute Pflege bei uns aussieht.**
- [x] **Überschrift** (`employerPromises.eyebrow`; prüfen, ob „Arbeiten bei Aram“ noch an anderer Stelle steht, z. B. als `h1` oder Seitentitel)
  - Bisher: Arbeiten bei Aram
  - Neu: **Arbeiten bei der Aram Pflege GmbH**
- [x] **Einleitungssatz „Was dich bei uns erwartet“** (`employerPromises.intro`)
  - Bisher: Wir wissen, wie anstrengend Pflege sein kann. Darauf kannst du dich bei uns verlassen.
  - Neu: **Pflege ist Herzenssache. Wer jeden Tag für andere Menschen da ist, gibt viel, und verdient ein Team, das genauso für einen da ist. Darauf kannst du dich bei uns verlassen:**
- [x] **Kachel „Zeit für die Menschen, die du pflegst“** (`featured`), Titel bleibt
  - Bisher: Deine Einsätze sind so geplant, dass du genug Zeit für deine Patientinnen und Patienten hast. Eine Minutentaktung gibt es bei uns nicht.
  - Neu: **Deine Einsätze sind so geplant, dass du genug Zeit für deine Patientinnen und Patienten hast. Für ein Gespräch, ein Lächeln und das, was den Menschen gerade wichtig ist.**
- [x] **Kachel „Dienstpläne, die zu deinem Leben passen“**, Titel bleibt
  - Bisher: Wir planen mit Rücksicht auf Familie, Studium und Hobbys. Wunschdienste sind möglich.
  - Neu: **Verlässliche Dienstpläne, bei denen deine Wünsche mitzählen. Wir planen mit Rücksicht auf Familie, Studium und Hobbys.**
- [x] **Kachel „Tariforientierte Vergütung“**, Titel bleibt
  - Bisher: Deine Bezahlung orientiert sich am Tarif. Die Einzelheiten besprechen wir im Gespräch mit dir.
  - Neu: **Ein attraktives Gehalt, das sich am Tarif orientiert, plus Zuschläge. Die Einzelheiten besprechen wir persönlich mit dir.**
- [x] **Kachel „Fahrten zu den Einsätzen“**, Symbol `car` bleibt
  - Neue Überschrift: **Dienstwagen, Diensthandy und Tablet**
  - Neu: **Zu deinen Einsätzen fährst du mit dem Dienstwagen. Für die digitale Pflegedokumentation bekommst du Diensthandy und Tablet.**
  - Ersetzt den bisherigen Text samt `[[INHALT FEHLT: Dienstwagen oder Fahrtkostenerstattung?]]`.
- [x] **Neue Kachel**
  - Überschrift: **Fortbildungen, die dich weiterbringen**
  - Text: **Wir bezahlen deine Fortbildungen, auch die Weiterbildung zur Pflegedienstleitung. Wir freuen uns, wenn du mit uns wächst.**
  - Einordnen vor „Kurze Wege im Team“. Prüfen, ob das Raster mit jetzt 5 statt 4 Kacheln neben der hervorgehobenen Kachel sauber aufgeht, bei 360 px, Tablet und Desktop.
- [x] **Kachel „Kurze Wege im Team“**, Titel bleibt
  - Bisher: Ein kleines Team mit flachen Hierarchien und direktem Draht zur Leitung.
  - Neu: **Ein kleines, herzliches Team mit flachen Hierarchien, direktem Draht zur Leitung und echter Mitsprache.**
- [x] **Offene Stellen (Liste)**
  - „Pflegefachkraft (m/w/d)“ wird **„Pflegefachkraft (m/w/d), gern auch als stellvertretende Pflegedienstleitung“**.
  - „Veröffentlicht am 22.10.2026“ bei allen drei Stellen entfernen, siehe oben.

##### 7.2 Stelle Pflegefachkraft (/karriere/pflegefachkraft)

- [x] **Titel:** **Pflegefachkraft (m/w/d) – gern auch als stellvertretende Pflegedienstleitung**
  - In der Liste mit Komma, siehe 7.1, auf der Stellenseite mit Gedankenstrich. Entweder ein Titel für beide Stellen oder zwei Felder (`title` und `listTitle`). Der Seitentitel (`<title>`) darf gekürzt sein.
- [x] **Kurzer Einleitungstext (neu, unter dem Titel):**
  > Du pflegst mit Herz und möchtest mehr als nur „eine von vielen“ sein? Wir bauen in Gronau einen neuen ambulanten Pflegedienst auf. Bei uns gestaltest du von Anfang an mit, und wenn du möchtest, übernimmst du als stellvertretende Pflegedienstleitung Verantwortung.
- [x] **Deine Aufgaben:** Die bestehende Liste bleibt, mit zwei Änderungen:
  - „Pflegedokumentation“ wird **„Pflegeplanung und Pflegedokumentation“**.
  - Neu am Ende: **„Als stellvertretende Pflegedienstleitung: Vertretung der Pflegedienstleitung, Mitarbeit bei Dienstplanung und Qualität“**
- [x] **Was du mitbringst** (ersetzt die bisherige Liste samt `[[INHALT FEHLT: Führerschein …]]`):
  - Abgeschlossene Ausbildung als Pflegefachfrau oder Pflegefachmann, Gesundheits- und Krankenpflegerin oder -pfleger oder Altenpflegerin oder -pfleger
  - Führerschein Klasse B
  - Freude daran, Menschen in ihrem Zuhause zu begleiten
  - Für die stellvertretende Pflegedienstleitung: Berufserfahrung, gern in der ambulanten Pflege. Die Weiterbildung kannst du auch bei uns machen.
- [x] **Was wir dir bieten** (ersetzt `offer` samt `MISSING_OFFER`):
  - Vollzeit oder Teilzeit, Start ab sofort oder nach Vereinbarung
  - Attraktives Gehalt, am Tarif orientiert, plus Zuschläge
  - Dienstwagen für deine Einsätze
  - Diensthandy und Tablet für die digitale Pflegedokumentation
  - Verlässliche Dienstpläne, deine Wünsche zählen mit
  - Bezahlte Fortbildungen, auch die Weiterbildung zur Pflegedienstleitung
  - Ein kleines, herzliches Team mit kurzen Wegen und echter Mitsprache

##### 7.3 Stelle Pflegehilfskraft oder Pflegeassistenz (/karriere/pflegehilfskraft)

Titel und Aufgaben bleiben.

- [x] **Kurzer Einleitungstext (neu):**
  > Du hast ein großes Herz und packst gern mit an? Dann unterstütze unsere Pflegefachkräfte und schenke unseren Patientinnen und Patienten Sicherheit und Nähe im eigenen Zuhause.
- [x] **Was du mitbringst** (ersetzt den Platzhalter):
  - Erfahrung in der Pflege, ein Pflegebasiskurs oder eine Ausbildung in der Pflegeassistenz
  - Gern auch Quereinsteigerinnen und Quereinsteiger mit Herz für Menschen
  - Führerschein Klasse B von Vorteil
  - Zuverlässigkeit und Freude an der Arbeit mit älteren Menschen
- [x] **Was wir dir bieten** (ersetzt `offer`):
  - Teilzeit oder Minijob
  - Bezahlung am Tarif orientiert, plus Zuschläge
  - Gründliche Einarbeitung und feste Ansprechpartner im Team
  - Verlässliche Dienstpläne, deine Wünsche zählen mit
  - Bezahlte Fortbildungen
  - Ein kleines, herzliches Team mit kurzen Wegen

##### 7.4 Stelle Hauswirtschafts- und Betreuungskraft (/karriere/hauswirtschaft-und-betreuung)

Titel und Aufgaben bleiben.

- [x] **Kurzer Einleitungstext (neu):**
  > Manchmal sind es die kleinen Dinge, die den Tag schöner machen: ein gemeinsamer Einkauf, ein Spaziergang oder ein gutes Gespräch. Genau dafür suchen wir dich.
- [x] **Was du mitbringst** (ersetzt den Platzhalter):
  - Freude am Umgang mit älteren Menschen und Gespür für ihre Bedürfnisse
  - Für die Betreuung: Qualifikation als Betreuungskraft nach § 53b SGB XI wünschenswert, gern auch in Planung
  - Für die Hauswirtschaft ist keine besondere Ausbildung nötig
  - Führerschein Klasse B von Vorteil
- [x] **Was wir dir bieten** (ersetzt `offer`):
  - Teilzeit oder Minijob
  - Faire Bezahlung, am Tarif orientiert
  - Gründliche Einarbeitung
  - Arbeitszeiten, die zu deinem Leben passen
  - Ein kleines, herzliches Team mit kurzen Wegen

##### 7.5 Allgemein für alle Karriere-Seiten

- Durchgehend die **Du-Form** beibehalten.
- Positiv formulieren: lieber sagen, was es bei uns gibt, als was es nicht gibt. Bestehende Sätze auf den Karriereseiten nach Verneinungen durchsuchen, z. B. „Du fährst nicht auf eigene Kosten“ oder „Eine Minutentaktung gibt es bei uns nicht“. Die bekannten Stellen sind oben schon ersetzt. Weitere Funde nur melden, nicht eigenmächtig umschreiben, denn der Kunde sagt „bitte nicht neu schreiben“.
- „(m/w/d)“ bei allen Stellentiteln beibehalten.
- Prüfen, ob das Bewerbungsformular (`routes/bewerben.tsx`, `qualificationOptions` in `careers.ts`) den neuen Stellentitel der Pflegefachkraft korrekt anzeigt, z. B. im Auswahlfeld „Stelle“.

#### A8. Einheitlich „Kostenloses Erstgespräch“

> **Nachtrag 2026-12-14:** Der Kunde will jetzt „Beratungsgespräch“ statt „Kostenloses Erstgespräch“ und „kostenlos“ nirgends auf der Seite. Umgesetzt; siehe `docs/CONTENT.md` (Verboten) und `docs/DESIGN.md`. Die grep-Prüfungen unten gelten nicht mehr.

> **Kunde:** Mal „Kostenloses Erstgespräch“, mal „Kostenloses Beratungsgespräch“. Bitte überall gleich: **„Kostenloses Erstgespräch“**.

- [x] `frontend/app/content/home.ts` Z. 8 (`hero.consultation`), gerendert in `home.tsx` Z. 56. Am besten `firstConsultationLink` aus `content/navigation.ts` Z. 24 wiederverwenden statt eines eigenen Textes.
- [x] Mit grep prüfen: `grep -rni "beratungsgespräch" frontend/app docs`. Achtung: Bei der Leistung „Pflegeberatung“ kann „Beratungsgespräch“ fachlich richtig sein, z. B. bei der Lottie-Szene oder beim Beratungsbesuch nach § 37 Abs. 3. Nur die Stellen ändern, die das kostenlose Erstgespräch meinen.
- [x] `docs/DESIGN.md` Z. 282, siehe Abschnitt 1.

#### A9. Antwortzeit: „spätestens am nächsten Werktag“

> **Kunde:** „Antwort innerhalb von 48 Stunden“ wirkt in der Pflege lang. Vorschlag: „Wir melden uns spätestens am nächsten Werktag.“

- [x] `frontend/app/content/site.ts` Z. 52, `replyTime: "48 Stunden"`. Bisher wird der Wert in Sätze eingesetzt („innerhalb von …“). Der neue Text ist ein ganzer Satz. Darum das Feld umbauen, z. B. zu `replySentence: "Wir melden uns spätestens am nächsten Werktag."`, oder an jeder Stelle passend formulieren. Verwendungen:
  - `frontend/app/components/ContactPanel/ContactPanel.tsx` Z. 38
  - `frontend/app/routes/kontakt.tsx` Z. 39
  - `frontend/app/features/contact/ContactForm.tsx` Z. 132
  - `frontend/app/features/application/ApplicationForm.tsx` Z. 147. Karriere, also Du-Form: „Wir melden uns spätestens am nächsten Werktag bei dir.“
  - `frontend/app/routes/barrierefreiheit.tsx` Z. 208
- [x] Mit grep nach Resten suchen: `grep -rn "48" frontend/app | grep -i stunde`.
- [x] `docs/OFFENE-PUNKTE.md` Z. 55 und 59 aktualisieren: Antwortzeit am 2026-11-30 vom Kunden festgelegt.

#### A10. Vorschau bei Facebook, WhatsApp und Instagram (Open Graph)

> **Kunde:** Es fehlen die Vorschau-Angaben (Open Graph: Bild, Titel, Text). Wichtig, weil wir die Seite in Facebook- und Instagram-Anzeigen verlinken.

- [x] In `frontend/app/meta.ts` (`pageMeta`) für jede Seite ausgeben:
  - `og:type` (`website`)
  - `og:site_name` = „Aram Pflege GmbH“
  - `og:title`, `og:description`
  - `og:url`, absolut
  - `og:image`, absolut
  - `og:image:width`, `og:image:height`, `og:image:alt`
  - `og:locale` = `de_DE`, später je Sprache aus A5 plus `og:locale:alternate`
  - `twitter:card` = `summary_large_image`
  - `<link rel="canonical">`

  Home und Fehlerseite setzen ihre Meta-Tags bisher selbst. Diese an `pageMeta` anschließen.
- [x] Die Produktionsdomain als Konstante in `site.ts`, z. B. `siteUrl: "https://arampflege.de"`. Alle absoluten URLs (OG, canonical, Sitemap, hreflang) bauen darauf auf.
- [x] **Vorschaubild:**
  - 1200×630 px als JPG oder PNG, unter 300 KB, in `frontend/public/images/og/`.
  - Inhalt: Logo und Firmenname auf Markenfarbe, eventuell mit Telefonnummer und „Ambulante Pflege in Gronau“.
  - Keine KI-Bilder von Menschen.
  - Optional eigene Bilder für Karriere und für die Leistungsseiten, z. B. das jeweilige Leistungsfoto aus A13 zugeschnitten.
- [x] `docs/DESIGN.md` Z. 43 nennt `og:image` schon als Anforderung. Abgleichen.
- [ ] Prüfen: Facebook Sharing Debugger oder ein lokaler OG-Validator nach dem Deploy. Das macht Eulah IT, weil dabei eine externe Anfrage an Facebook geht.

#### A11. robots.txt, sitemap.xml, noindex für die Vorschau-Domain

> **Kunde:** `robots.txt` und `sitemap.xml` fehlen (404). Die Vorschau-Adresse `arampflege-467q.vercel.app` ist nicht auf „noindex“ gesetzt; bitte sperren bzw. nach dem Umzug auf arampflege.de umleiten.

- [x] **Zuerst `vercel.json` im Repo-Root reparieren.** Die Datei ist kein gültiges JSON. Sie beginnt mit der Shell-Zeile `cat > vercel.json <<'EOF'` und endet mit `EOF` (Commit `4a2fac7`). Beide Zeilen entfernen und das JSON validieren.

  Inhaltlich prüfen:
  - Die Frontend-Rewrite `/(.*)` → `/index.html` überschreibt die prerenderten Seiten und die eigene 404-Seite. Bei Prerendering sollen statische Dateien direkt ausgeliefert werden. Beim Umbau die `cleanUrls` und `trailingSlash` prüfen.
  - `backend/Dockerfile.vercel` ist **leer**, 0 Byte. Den Backend-Teil der Konfiguration klären oder vorerst entfernen. Rücksprache mit Eulah IT, nicht raten.
- [x] **noindex für die Vorschau-Domain:** in `vercel.json` per `headers` mit `has: [{ "type": "host", "value": "(.*)\\.vercel\\.app" }]` den Header `X-Robots-Tag: noindex, nofollow` setzen. Die Produktionsdomain bleibt indexierbar.
- [x] **robots.txt:** beim Build erzeugen oder statisch in `frontend/public/robots.txt` ablegen. Inhalt: alles erlauben, `Sitemap: https://arampflege.de/sitemap.xml`. Die Vorschau-Domain wird über den Header gesperrt, nicht über robots.txt. Ein `Disallow` würde verhindern, dass Google das noindex überhaupt sieht.
- [x] **sitemap.xml:**
  - Beim Build aus derselben Routenliste erzeugen, die das Prerendering nutzt (`frontend/app/routes.ts`, `react-router.config.ts`), z. B. mit einem kleinen Node-Skript nach `npm run build`. Ohne neue Abhängigkeit, wenn möglich.
  - Alle öffentlichen Seiten aufnehmen. Ohne 404 und ohne Formular-Bestätigungsseiten, falls vorhanden.
  - Nach A5 mit `xhtml:link`-hreflang für alle Sprachen.
- [x] Weiterleitung von der Vorschau-Domain auf `arampflege.de` nach dem Umzug: geht erst, wenn die Domain bei Vercel verbunden ist. In `OFFENE-PUNKTE.md` unter „Betrieb“ eintragen.
- [ ] Nach dem Deploy prüfen: `curl -I https://arampflege-467q.vercel.app/` zeigt `X-Robots-Tag: noindex`, und `/robots.txt` und `/sitemap.xml` liefern 200.

#### A12. Navigation bei mittlerer Bildschirmbreite

> **Kunde:** Bei ca. 800 px (z. B. Tablet quer oder kleines Notebook): „Kontakt“ rutscht in eine zweite Zeile. Bitte früher auf das Menü umschalten.

**Als letzte Aufgabe erledigen**, nach A6 (längerer Logo-Text) und A5 (Sprachwahl).

**Stand 2026-12-06:** Umschaltpunkt für Header und mobile Kontaktleiste auf 72rem (1152 px) verschoben, gemessen ab etwa 1120 px passt die Navigation in eine Zeile. Geprüft auf Deutsch von 768 bis 1376 px und bei 200 % Zoom. Nach A5 mit Sprachwahl und allen Sprachen erneut prüfen.

**Stand 2026-12-06 (nach A5):** Playwright-Test `the <Sprache> header fits` in `frontend/e2e/languages.spec.ts`: alle sechs Sprachen mit Sprachwahl, 320 und 360 px, dann 384 bis 1366 px in 16-px-Schritten (384–683 px entspricht 200 % Zoom bei 768–1366 px). Prüft waagerechtes Scrollen, Überschneidungen, Navigation in einer Zeile ab 1152 px und ab 768 px die Höhe des Headers. Alles grün.

- [x] Der Umschaltpunkt zwischen Menü-Button und Desktop-Navigation liegt in `frontend/app/components/SiteHeader/SiteHeader.module.css` Z. 289 bei `@media (min-width: 60rem)`. Weitere Stellen mit derselben Grenze:
  - Z. 342 (`60rem … 79.99rem`, schmaler Button)
  - Z. 266 (`40rem`, Telefonnummer und Button)
  - `MobileContactBar.module.css` Z. 25
  - `frontend/app/styles/tokens.css` Z. 115
  - `home.module.css` Z. 264 für das Startbild

  Die Grenzen so anheben, dass die Navigation nie umbricht. Wahrscheinlich 64–75rem, ausprobieren. Dabei einheitlich bleiben: Eine Grenze für Header und mobile Kontaktleiste sollte als Token oder Custom Media gepflegt werden, nicht an fünf Stellen.
- [x] Prüfen bei allen Breiten von 768 bis 1366 px in 16-px-Schritten:
  - in jeder Sprache, besonders der längsten (vermutlich ru oder nl)
  - in Arabisch (RTL)
  - bei 200 % Zoom
  - mit der Sprachwahl im Header

  Kein Umbruch, kein horizontales Scrollen. Am besten als Playwright-Test, der die Höhe des Headers prüft.

#### A13. Leistungsbilder mit Menschen statt Gegenständen

> **Kunde:** Die Leistungsbilder (Handtücher, Stethoskop, Einkaufstüten, Teekanne, Sessel, Notizbuch) wirken zu unemotional. Bitte durch Bilder ersetzen, auf denen **Menschen** zu sehen sind, also Pflegekraft und Pflegebedürftige im Zuhause. Zum Beispiel:
> - Grundpflege: Pflegekraft hilft einer älteren Dame beim Aufstehen oder Anziehen.
> - Behandlungspflege: Pflegekraft misst Blutdruck oder legt einen Verband an, im Wohnzimmer statt in der Klinik.
> - Hauswirtschaft: gemeinsam einkaufen oder zusammen kochen.
> - Betreuung und Entlastung: Spaziergang, Gespräch am Küchentisch, gemeinsames Spiel.
> - Verhinderungspflege: Angehörige verabschiedet sich, Pflegekraft ist da.
> - Pflegeberatung: Beratungsgespräch mit Angehörigen am Tisch.
>
> Wichtig: warm, natürlich, nicht gestellt; Menschen, die in die Region passen (verschiedene Altersgruppen und Herkünfte); Pflegekräfte in schlichter Dienstkleidung, möglichst in Aram-Farben. Bis eigene Fotos da sind, gern passende Stockbilder mit Menschen. Später ersetzen wir sie durch echte Fotos von unserem Team (Büro, Team, Fahrzeug).

**Stand 2026-12-06:** Sechs Pexels-Fotos eingebaut (Auswahl des Agenten, Lizenzen in `frontend/public/images/leistungen/LICENSES.txt`). Alternativen zum Tauschen: Grundpflege 7551667, 7551661; Behandlungspflege 7345459, 7345465; Hauswirtschaft 7551589 (Kochen), 7551597 (Einkauf); Betreuung 7551618 (Vorlesen); Verhinderungspflege 7551684; Pflegeberatung 8439648, 7551652 (alle `https://www.pexels.com/photo/<Nummer>/`). Endgültige Auswahl durch Eulah IT steht aus.

- [x] Die Ausnahme ist in Abschnitt 1 dokumentiert.
- [x] **Quelle:**
  - Nur lizenzfreie Fotos mit kommerzieller Nutzung ohne Namensnennungspflicht, z. B. Pexels (wie beim Video) oder Unsplash (wie bei den bisherigen Leistungsbildern).
  - **Keine KI-generierten Bilder** (`AGENTS.md` Regel 2).
  - Keine Fotos mit sichtbaren fremden Marken- oder Klinik-Logos.
  - Keine weißen Kittel, Behandlungspflege im Wohnzimmer.
  - Kein Händehalten in Nahaufnahme. Das ist ein Klischee aus `DESIGN.md` Z. 120 und bleibt verboten.
- [x] **Sechs Motive**, Slugs aus `frontend/app/content/services.ts` Z. 38, 76, 114, 150, 186 und 219. Jeder Slug bekommt das Motiv aus dem Kundenzitat oben. Pro Motiv 2–3 Kandidaten heraussuchen und Eulah IT zur Auswahl vorlegen, mit Link, Fotograf und Lizenz. Erst nach Freigabe einbauen, wenn das in der Sitzung so abgesprochen ist.
- [x] **Format wie bisher:** `frontend/public/images/leistungen/<slug>-{640,1280}.{avif,webp}`, erzeugt von `frontend/app/components/ServicePhoto/ServicePhoto.tsx`. Zuschnitt und Bildausschnitt so wählen, dass die Gesichter auch in den Karten erkennbar bleiben. Die Karten laufen nach unten aus, die Drehkarten zeigen nur einen Ausschnitt. Prüfen in:
  - `ServiceCards.tsx` Z. 49
  - `ServiceList.tsx` Z. 23
  - `ServiceShowcase.tsx` Z. 19, mit der Collage oben
  - `routes/leistungen.tsx` Z. 60
  - `routes/leistung.tsx` Z. 115
- [x] `photoAlt` in `services.ts` pro Leistung neu schreiben. Das Motiv sachlich beschreiben, ohne Werbesprache.
- [x] `frontend/public/images/leistungen/LICENSES.txt` vollständig neu schreiben: Datei, Quelle (URL), Fotograf, Lizenz, Abrufdatum. Alte Einträge entfernen und alte Bilddateien löschen.
- [x] **Pflegeberatung:** Oben auf der Seite steht statt eines Fotos die Lottie-Szene „Beratungsgespräch“ (`DESIGN.md` Z. 175). Das neue Foto erscheint in Karten und Übersicht. Ob es auch die Lottie-Szene oben ersetzt, entscheidet Eulah IT. Bis dahin bleibt die Szene und die Frage kommt in `OFFENE-PUNKTE.md`.
- [x] In `OFFENE-PUNKTE.md` eintragen: Stockfotos durch eigene Teamfotos ersetzen (Büro, Team, Fahrzeug), sobald vorhanden.
- [x] Performance: die Bildgrößen etwa gleich halten wie bisher. Lighthouse Performance mobil ≥ 90.

### Teil C: Ideen für später

Der Kunde markiert diese Punkte als „kein Muss“. Zwei davon liefern den Inhalt schon mit und sind klein, darum werden sie gleich umgesetzt.

#### A14. Institutionskennzeichen im Impressum

> **Kunde:** Institutionskennzeichen (IK 462560774) im Impressum ergänzen (für Ärzte, Kliniken und Kassen hilfreich).

- [x] `site.ts`: neues Feld `institutionCode: "462560774"`.
- [x] Im Impressum (`frontend/app/routes/impressum.tsx`) ausgeben, z. B. „Institutionskennzeichen (IK): 462560774“, beim Register oder den Angaben zur Aufsichtsbehörde.
- [x] Optional in schema.org (`structuredData.ts`) als `identifier` (`PropertyValue`, `propertyID: "IK"`).
- [x] Test für das Impressum ergänzen, falls vorhanden.

#### A15. Pflegeberatung: „Unterstützung beim Widerspruch“

> **Kunde:** „Hilfe bei einem Widerspruch gegen den Bescheid“ bitte als „Unterstützung beim Widerspruch“ formulieren (keine Rechtsberatung).

- [x] `frontend/app/content/services.ts` Z. 237, Leistungsumfang `pflegeberatung`: „Hilfe bei einem Widerspruch gegen den Bescheid“ wird **„Unterstützung beim Widerspruch“**.
- [x] Mit grep nach weiteren Formulierungen suchen: `grep -rni "widerspruch" frontend/app`.

#### A16. Großes Logo im Startbild (optional)

> **Kunde:** Großes Logo im Startbild wirkt doppelt (steht schon oben in der Kopfzeile) – eventuell weglassen.

- [x] Nur umsetzen, wenn Eulah IT zustimmt. Der Kunde schreibt „eventuell“. Betroffen sind `frontend/app/routes/home.tsx` Z. 71–74 (`div.heroLogo`) und `home.module.css` Z. 122–132 und 283–290. Beim Entfernen prüfen, ob das Raster im Startbild ab 60rem die frei werdenden Spalten sinnvoll füllt. Nichts Neues hinzufügen, nur den Textbereich verbreitern oder zentrieren. Erledigt 2026-12-11 mit Zustimmung von Eulah IT: Logo entfernt, der Text behält seine Spalte, rechts davon bleibt das Video frei.

#### Nur als offene Punkte eintragen, nicht umsetzen

- [x] **FAQ**, z. B. „Was kostet Pflege mit Pflegegrad 2?“ und „Wie schnell können Sie anfangen?“. Braucht vom Kunden freigegebene Antworten. Beträge nur mit Quelle und Prüfdatum (`CONTENT.md` Z. 70). Nicht erfinden. In `OFFENE-PUNKTE.md` unter „Inhalte“. Stand 2026-12-11: Auf Wunsch von Eulah IT doch umgesetzt, auf der Startseite und auf `/leistungen`, mit neun Fragen in allen sechs Sprachen. Freigabe der Antworten durch den Kunden offen (`OFFENE-PUNKTE.md`).
- [x] **WhatsApp-Kontakt**, sobald WhatsApp Business eingerichtet ist. Datenschutz beachten: kein eingebettetes Widget, nur ein normaler Link, Hinweis in der Datenschutzerklärung. In `OFFENE-PUNKTE.md` unter „Betrieb“. Stand 2026-12-11: Auf Wunsch von Eulah IT vorbereitet: Karte in den Kontakt-Karten (bis zur Nummer mit Platzhalter), Knopf in der mobilen Kontaktleiste (seit 2026-12-12 immer sichtbar, führt bis zur Nummer zur WhatsApp-Karte auf `/kontakt`), Abschnitt in der Datenschutzerklärung als Entwurf. Nummer und Prüfung durch den Datenschutzbeauftragten offen.

---

## 3. Rückmeldungen an den Kunden (macht Eulah IT, nicht der Agent)

Der Agent setzt diese Punkte nicht um. Er trägt sie in `OFFENE-PUNKTE.md` ein, damit sie nicht verloren gehen.

- **AVV** zwischen Aram Pflege GmbH und Eulah IT, dazu Hoster, Serverstandort und Zugriffsberechtigte für die Formulardaten (A2). Offen aus der Mail mit den 6 Punkten.
- **Übersetzungen:** Wie werden sie erstellt und geprüft (muttersprachlich und fachlich)? Entstehen Mehrkosten? (A5)
- **Logo als Vektordatei** (SVG), für Favicon und scharfe Darstellung (A3)
- **Umzug auf `arampflege.de`** und Weiterleitung der Vorschau-Domain (A11)
- **Auswahl der Leistungsfotos** aus den vorgeschlagenen Kandidaten (A13), sowie Lottie-Szene oder Foto oben auf der Seite „Pflegeberatung“
- **Großes Logo im Startbild** entfernen? (A16)
- **Rechtliche Prüfung** der geänderten Texte in Barrierefreiheitserklärung (A4) und Datenschutz (A2)

---

## 4. Definition of Done

Es gilt die Definition of Done aus `AGENTS.md`:

- Lint, Typecheck und alle Tests sind grün.
- Bei 360 px und bei 200 % Zoom gibt es kein horizontales Scrollen.
- Alles ist mit der Tastatur bedienbar, der Fokus ist sichtbar.
- axe meldet keine Verstöße.
- Lighthouse mobil: Performance ≥ 90, Accessibility, Best Practices und SEO = 100.

Zusätzlich für diese Änderungen:

- [x] `grep -rniE "24/7|rufbereitschaft|onCallService" frontend/app` findet nichts mehr.
- [x] `grep -rni "kostenloses beratungsgespräch" frontend/app docs` findet nichts mehr. Stand 2026-12-09: Treffer nur noch im Kundenzitat und in dieser Prüfliste.
- [x] `grep -rn "48 Stunden" frontend/app docs` findet nichts mehr. Stand 2026-12-09: Treffer nur noch in Zitaten und als „vorher 48 Stunden“ in `OFFENE-PUNKTE.md`.
- [x] Alle Seitentitel enden auf „– Aram Pflege GmbH“, das Logo zeigt „Aram Pflege“.
- [x] Jede Seite hat Open-Graph-Tags mit absoluter Bild-URL und einen canonical-Link.
- [x] `robots.txt` und `sitemap.xml` liegen im Build-Output, `vercel.json` ist gültiges JSON.
- [x] Alle 6 Sprachen sind prerendert. Jede Seite hat korrekte `lang`- und `dir`-Attribute und hreflang-Links. axe ist in jeder Sprache grün. Die arabische Version ist vollständig gespiegelt. Stand 2026-12-09: Geprüft im Build mit `I18N_DRAFTS=1`, 114 Seiten. Die fünf Übersetzungen bleiben Entwürfe bis zur muttersprachlichen Prüfung.
- [x] Die Navigation bricht zwischen 768 und 1366 px in keiner Sprache um.
- [x] Alle Karriere-Texte entsprechen wortgleich Abschnitt A7.
- [x] Die Regel-Ausnahmen aus Abschnitt 1 sind in `AGENTS.md`, `DESIGN.md` und `CONTENT.md` eingetragen.
- [x] `docs/OFFENE-PUNKTE.md` ist aktualisiert: Erledigtes ist entfernt, die neuen Punkte aus Abschnitt 3 und die Übersetzungsprüfung pro Sprache sind eingetragen.

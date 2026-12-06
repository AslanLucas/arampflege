# Plan: Mehrsprachigkeit (A5 aus dem Kundenfeedback vom 30.11.2026)

Stand 2026-12-06 · Status: **Entwurf, wartet auf Freigabe**

Die Anforderungen des Kunden stehen wortgleich in `docs/AENDERUNGEN-KUNDENFEEDBACK-2026-11-30.md`, Abschnitt A5. Kurz: Die Seite soll zusätzlich auf Englisch, Niederländisch, Türkisch, Russisch und Arabisch erscheinen. Selbst programmiert, ohne Übersetzungsdienst. Jede Sprache bekommt eine eigene Adresse, Arabisch läuft von rechts nach links, die Schriften kommen vom eigenen Server, die Übersetzungen werden geprüft. Für Impressum und Datenschutz bleibt die deutsche Fassung verbindlich.

---

## 1. Ausgangslage

| Bereich | Heute |
|---|---|
| Sprache | Nur Deutsch, `<html lang="de">` steht fest in `app/root.tsx`. Es gibt keine i18n-Bibliothek. |
| Texte | Etwa **4 800 Wörter**, davon 1 200 in `content/services.ts`, 1 000 in `routes/datenschutz.tsx` und 650 in `routes/barrierefreiheit.tsx`. Der Rest verteilt sich auf `content/*.ts`, Routen, 9 Komponenten und die Formularmeldungen in `features/forms/messages.ts`. |
| Routen | `app/routes.ts`, alle Seiten werden prerendert (`ssr: false`, `prerender: true`). Bis Phase 2 nutzte keine Route einen `loader`. |
| Formulare | Das Backend lieferte deutsche Fehlermeldungen pro Feld (`FormMessages.cs`, `ApplicationMessages.cs`), das Frontend zeigte sie direkt an. Seit Phase 4 liefert es Codes (`FormErrors.cs`). |
| CSS | Etwa 40 physische Angaben (`padding-left`, `left:`, `text-align: right` …) und 14 Verschiebungen mit `translate`. Nur 10 Stellen sind schon logisch (`inline-start`). |
| Schriften | Atkinson Hyperlegible Next und Plus Jakarta Sans liegen nur als `latin` und `latin-ext` vor. Damit sind Englisch, Niederländisch und Türkisch abgedeckt, Kyrillisch und Arabisch nicht. |
| JS-Budget | 120 KB gzip pro Seite, auf den Formularseiten 150 KB (`frontend/AGENTS.md`). |

Rechnung für die Übersetzung: 5 Sprachen × rund 4 800 Wörter ≈ **24 000 Wörter**. Das ist eine Grundlage für Angebote, keine Kostenschätzung.

---

## 2. Vorgeschlagene Lösung

### 2.1 Adressen

- **Deutsch bleibt ohne Präfix:** `/`, `/leistungen/grundpflege`. Bestehende Links, Anzeigen und Einträge funktionieren weiter.
- **Andere Sprachen mit Präfix:** `/en/`, `/nl/`, `/tr/`, `/ru/`, `/ar/`, zum Beispiel `/tr/leistungen/grundpflege`.
- **Die Pfade bleiben deutsch** in allen Sprachen. Das hält Routen, Sitemap, hreflang und Tests einfach. Übersetzte Pfade bringen für eine Seite dieser Größe kaum etwas für Suchmaschinen, verdoppeln aber die Pflege.
- `routes.ts` erzeugt jede Route einmal pro Sprache, mit eigener ID, nach demselben Muster wie heute für Leistungen und Stellen. Prerendering erfasst damit automatisch alle Sprachversionen, rund 19 × 6 = 114 Seiten.

### 2.2 Texte und Wörterbücher (ohne Bibliothek)

Eine Bibliothek wie i18next ist nicht nötig. Die Seite hat keine Pluralregeln oder Formatierungen, die die Plattform nicht schon kann (`Intl.DateTimeFormat`, `Intl.NumberFormat`). Damit entfällt auch die Begründung einer neuen Abhängigkeit (`AGENTS.md` Regel 5).

- **Ordner `app/i18n/`:**
  - `locales.ts`: die Sprachen mit Code, Eigenname (Deutsch, English, Nederlands, Türkçe, Русский, العربية), Richtung (`ltr`/`rtl`), `og:locale` und Pfad-Präfix
  - `de/`, `en/`, `nl/`, `tr/`, `ru/`, `ar/`: je ein Wörterbuch
- **Deutsch ist die Quelle.** Der Typ der anderen Sprachen leitet sich aus dem deutschen Wörterbuch ab (`satisfies Dictionary`). TypeScript meldet dann jeden fehlenden oder überzähligen Schlüssel, und eine Sprache kann nicht halb übersetzt live gehen.
- **Was wohin wandert:**
  - Die Inhalte aus `content/*.ts` werden nach Sprache getrennt, also Leistungen, Stellen, Karriere, Start, Über uns und Navigation.
  - Stammdaten ohne Sprache bleiben in `content/site.ts`: Telefon, Adresse, Register, IK, Bürozeiten als Daten, Orte.
  - Feste Texte aus Komponenten und Routen werden in ein Wörterbuch `ui` herausgezogen, zum Beispiel „Menü“, „Sie sind hier“ und „Video anhalten“.
- **Rechtsseiten:** Datenschutz, Impressum und Barrierefreiheit bestehen heute aus langem JSX. Sie bekommen je Sprache eine eigene Inhaltskomponente, zum Beispiel `i18n/en/legal/Datenschutz.tsx`, statt Hunderter Einzelschlüssel. Oben steht in jeder Übersetzung ein Hinweis mit Link: „Rechtlich verbindlich ist die deutsche Fassung.“
- **Nur die eigene Sprache wird ausgeliefert.** Umgesetzt in Phase 2 mit **einem** Root-Loader statt Loadern pro Route (Ergebnis des Spikes, 2026-12-06):
  - Der Root-Loader in `root.tsx` liest die Sprache aus dem Pfad und gibt `{ locale, dir, dictionary }` zurück. Er läuft nur beim Build; React Router entfernt ihn samt Wörterbüchern aus dem JavaScript. Die Texte stehen als Loader-Daten in der vorgerenderten Seite und in `<pfad>.data` für Klicks innerhalb der Seite.
  - Komponenten lesen die Texte mit `useDictionary()`, `meta()` mit `metaDictionary(args)`. Links laufen über `LocaleLink`/`LocaleNavLink`, die das Sprachpräfix ergänzen. Sätze mit Links haben Platzhalter (`fillNodes("{home} oder {call}.")`), damit eine Übersetzung die Reihenfolge ändern kann.
  - Preis: Jede Seite trägt das ganze Wörterbuch ihrer Sprache, Deutsch rund 12 kB gzip mehr HTML pro Seite. Das JavaScript wächst nicht mit der Zahl der Sprachen. Falls Lighthouse in Phase 8 darunter leidet: Wörterbuch aufteilen, gemeinsame Texte im Root-Loader, Seitentexte in Loadern der Routen.
- **Datum und Zahlen** über `Intl` mit dem Sprachcode, zum Beispiel `formatDate` in `utils/formatDate.ts`.

### 2.3 Fachbegriffe

- Pro Sprache ein Glossar `docs/glossar/<sprache>.md`. Ausgangspunkt ist die Tabelle in `docs/CONTENT.md`: Pflegegrad, Pflegekasse, Pflegesachleistung, Entlastungsbetrag, Verhinderungspflege, Grundpflege, Behandlungspflege, Beratungsbesuch nach § 37 Abs. 3 SGB XI.
- **Wunsch des Kunden:** Beim ersten Vorkommen auf einer Seite steht der deutsche Begriff in Klammern dahinter, zum Beispiel „care level (Pflegegrad)“. Der deutsche Begriff bekommt `lang="de"`, damit Screenreader ihn richtig aussprechen.
- Die Regeln aus `CONTENT.md` gelten sinngemäß: kurze Sätze, keine Werbesprache. Anrede:
  - Deutsch, Niederländisch, Türkisch und Russisch kennen eine Höflichkeitsform. Wie im Deutschen gilt: auf den Karriereseiten die vertraute Form, sonst die Höflichkeitsform.
  - Englisch hat keine Unterscheidung.
  - Für Arabisch gilt Hocharabisch (Fusha) in neutraler Anrede.

### 2.4 Sprachwahl in der Kopfzeile

- Ein Knopf mit Weltkugel-Symbol und dem Kürzel der aktuellen Sprache („DE“), ab Tablet-Breite mit dem vollen Namen. Er öffnet eine Liste mit Links in der jeweiligen Sprache: Deutsch, English, Nederlands, Türkçe, Русский, العربية.
- **Am Handy sichtbar in der oberen Leiste**, nicht nur im Menü, wie vom Kunden gewünscht. Platz bei 360 px: Logo, Telefonnummer, Sprache, Menü. Das wird mit Screenshots bei 320, 360 und 200 % Zoom geprüft. Wird es zu eng, rückt die Telefonnummer in die mobile Kontaktleiste unten, wo sie ohnehin steht.
- **Jeder Link führt auf dieselbe Seite in der anderen Sprache.**
- Jeder Eintrag hat `lang` und `hreflang`, Arabisch zusätzlich `dir="rtl"`. Die aktuelle Sprache ist mit `aria-current` markiert.
- Bedienbar mit der Tastatur: öffnen, schließen mit Escape, der Fokus kehrt zum Knopf zurück. Es gibt einen RTL-Test.
- Keine Flaggen. Sprachen sind keine Länder.
- **Keine automatische Umleitung** nach Browsersprache. Das irritiert und schadet der Indexierung. Die gewählte Sprache wird auch nicht gespeichert, die Adresse genügt. Das braucht weder Cookie noch `localStorage`. Stattdessen gibt es einen Hinweis auf die passende Sprache (2.4a).

### 2.4a Hinweis auf die passende Sprache (Entscheidung 2026-12-06)

Passt die Browsersprache zu einer anderen vorhandenen Fassung, erscheint ein dezenter Hinweis. Ein Beispiel: Ein Handy ist auf Türkisch eingestellt und öffnet die deutsche Seite. Dann steht dort „Bu sayfa Türkçe olarak da mevcut.“ mit dem Link „Türkçe sürüme geç“. Die besuchte Seite bleibt, wie sie ist.

- **Wann er erscheint:**
  - Die Seite geht `navigator.languages` der Reihe nach durch. Die erste Sprache, die es als **geprüfte** Fassung gibt (`locales.ts`), gilt.
  - Ist das die Sprache der aktuellen Seite, erscheint nichts.
  - Auf die regionale Variante kommt es nicht an: `tr-TR` und `tr` zählen beide als Türkisch, ebenso `en-US` und `en-GB` als Englisch.
- **Text in der Zielsprache:**
  - Der Hinweis steht in der Sprache, auf die er verweist, nicht in der Sprache der Seite. Wer kein Deutsch liest, versteht ihn trotzdem.
  - Er trägt `lang` und gegebenenfalls `dir="rtl"`.
  - Pro Sprache gibt es nur einen Satz, einen Linktext und den Namen für „Schließen“. Das sind wenige hundert Byte für alle Sprachen, die im Root-Bundle mitgeliefert werden dürfen.
- **Ziel des Links:** dieselbe Seite in der anderen Sprache, wie bei der Sprachwahl (2.4).
- **Erst nach dem Laden:**
  - Der Hinweis wird nur im Browser nach der Hydration eingeblendet, per `useEffect`. Prerenderte Seiten enthalten ihn nicht.
  - So gibt es keinen Hydration-Fehler. Ohne JavaScript erscheint kein Hinweis, die Sprachwahl reicht dann.
- **Kein Verrutschen der Seite (Lighthouse, CLS):**
  - Der Hinweis wird nicht oben eingeschoben. Er erscheint als schmale Leiste unten, über der mobilen Kontaktleiste.
  - Ein gleich hoher Platzhalter am Seitenende sorgt dafür, dass nichts dauerhaft verdeckt wird.
  - `scroll-padding-bottom` wächst um die Höhe der Leiste. So bleibt ein fokussiertes Element nie unter dem Hinweis versteckt (WCAG 2.2, 2.4.11).
- **Barrierefreiheit:**
  - Eigener Bereich `<aside>` mit Namen in der Zielsprache.
  - Kein automatischer Fokus und keine Live-Region, damit niemand unterbrochen wird.
  - Link und Schließen-Knopf sind per Tastatur erreichbar, mindestens 44 px groß und haben sichtbaren Fokus.
  - Bei „Bewegung reduzieren“ erscheint der Hinweis ohne Animation.
- **Schließen ohne Speicherung:**
  - Nach dem Schließen bleibt der Hinweis bei Klicks innerhalb der Seite verborgen. Das ist React-Zustand, die Seite wird dabei nicht neu geladen.
  - Erst nach einem echten Neuladen erscheint er wieder.
  - Nichts wird auf dem Gerät gespeichert, kein Cookie, kein `localStorage`, kein `sessionStorage`. Dafür braucht es keine Einwilligung (§ 25 TDDDG).
- **Auch auf fremdsprachigen Seiten:** Wer auf `/en/` landet und Deutsch als Browsersprache hat, bekommt den Hinweis auf Deutsch.
- **Tests:**
  - Playwright mit `locale: "tr-TR"` auf einer deutschen Seite: Der Hinweis erscheint, der Link führt zur türkischen Fassung derselben Seite. Schließen funktioniert, auch nur mit der Tastatur.
  - Mit `locale: "de-DE"` erscheint nichts.
  - Mit einer Sprache ohne geprüfte Fassung, z. B. `fr-FR`, erscheint nichts.
  - axe-Prüfung mit sichtbarem Hinweis, Prüfung bei 360 px und 200 % Zoom.

### 2.5 Arabisch von rechts nach links

- `<html lang="ar" dir="rtl">` über den Root-Loader.
- Die rund 40 physischen CSS-Angaben werden auf logische umgestellt: `padding-inline-start`, `inset-inline-end`, `text-align: start`, `border-inline-start` usw. Das ist auch für die anderen Sprachen neutral.
- Die 14 Verschiebungen (`translate`) und die Pfeil-Symbole (`ArrowRightIcon` u. a.) werden mit `:dir(rtl)` gespiegelt. Symbole ohne Richtung, wie Telefon, Uhr und Herz, bleiben.
- Telefonnummern, E-Mail-Adressen, Postleitzahlen und Paragrafen bleiben links nach rechts (`dir="ltr"` bzw. `<bdi>`).
- Bewegte Elemente prüfen: Einblenden, Fotos in der Leistungsübersicht, Drehkarten, Zeitleiste, Karte des Einsatzgebiets, mitlaufende Seitennavigation.
- Ein Lint-Check (Skript oder Stylelint-Regel) verhindert, dass neue physische Angaben dazukommen.

### 2.6 Schriften (eigener Server, OFL-Lizenz)

| Sprachen | Lösung |
|---|---|
| en, nl, tr | Bestehende Dateien (`latin`, `latin-ext`), nichts zu tun |
| ru | Erst prüfen, ob Atkinson Hyperlegible Next und Plus Jakarta Sans kyrillische Zeichen haben. Sonst **Noto Sans** mit den Subsets `cyrillic` und `cyrillic-ext`, gleiche Schnitte. |
| ar | **Noto Sans Arabic** (400, 600, 700), gut lesbar, viele Schnitte, OFL. Alternative: IBM Plex Sans Arabic. |

- WOFF2 mit `unicode-range` in `app/styles/fonts.css`. Deutsche Seiten laden dadurch nichts zusätzlich. Preload nur auf Seiten der jeweiligen Sprache. Lizenzdateien in `public/fonts/`.
- Arabisch braucht etwas mehr Zeilenhöhe. Dafür gibt es einen eigenen Token unter `:lang(ar)`.
- `docs/DESIGN.md`, Abschnitt Typografie, wird ergänzt.

### 2.7 Formulare und Backend

- **Das Backend liefert künftig Fehlercodes statt deutscher Sätze**, zum Beispiel `nameRequired` im ProblemDetails-Feld `errors`. Das Frontend übersetzt den Code mit dem Wörterbuch der Seite. Unbekannte Codes ergeben eine allgemeine Meldung in der Seitensprache. Die Schlüssel in `features/forms/messages.ts` gibt es schon, sie werden zum Vertrag zwischen Backend und Frontend. Dafür müssen die Backend-Tests angepasst werden.
- **Neu, vorgeschlagen:** Formulare schicken die Sprache der Seite mit (`language: "tr"`). Das Backend speichert sie, und die Benachrichtigung ans Büro nennt sie. So weiß das Team, in welcher Sprache geantwortet werden sollte. Das braucht eine kleine Migration.
- Die Einwilligungstexte (Art. 9 DSGVO) werden übersetzt. Die Versionskennung in `Consent.CurrentVersion` gilt weiter für den deutschen Text. Im Plan der Rechtsprüfung steht ausdrücklich, dass es Übersetzungen gibt.

### 2.8 Suchmaschinen und Link-Vorschau

- `pageMeta` (`app/meta.ts`) bekommt die Sprache und erzeugt:
  - `<link rel="alternate" hreflang="…">` für alle 6 Sprachen und `x-default` (Deutsch)
  - canonical pro Sprache
  - `og:locale` (`de_DE`, `en_GB`, `nl_NL`, `tr_TR`, `ru_RU`, `ar_AR`) und `og:locale:alternate`
- `scripts/seo-files.mjs` ergänzt die Sitemap um `xhtml:link`-Einträge je Sprache.
- Die Firmendaten für Google (schema.org) bleiben einmal auf Deutsch. Dazu kommt `availableLanguage`, aber nur mit Sprachen, die das Team **am Telefon wirklich spricht** (siehe Abschnitt 5).
- Das Vorschaubild bleibt sprachneutral. Text darauf: Name und Telefon. Der Satz „Wir pflegen Menschen zu Hause …“ wird entfernt, oder es gibt pro Sprache ein eigenes Bild. Vorschlag: ein Bild ohne Satz.

---

## 3. Übersetzungen erstellen und prüfen

Vorschlag, als Antwort an den Kunden geeignet:

1. **Entwurf durch Eulah IT mit KI-Unterstützung**, auf Grundlage des Glossars, für alle fünf Sprachen. Die deutschen Texte müssen vorher feststehen.
   - Technisch: `npm run i18n:export -- <sprache>` erzeugt eine Tabelle (Schlüssel, Deutsch, Übersetzung, Kommentar) für Excel oder LibreOffice. Die geprüfte Tabelle liest `npm run i18n:import -- <sprache> <datei.csv>` wieder ein und lehnt Zeilen ab, in denen Platzhalter wie `{phone}` fehlen.
2. **Prüfung durch Muttersprachler mit Pflege-Hintergrund**, eine Person pro Sprache. Möglich sind Pflegekräfte aus dem eigenen Team, Bekannte oder ein Übersetzungsbüro, das nur prüft (Lektorat), statt komplett neu zu übersetzen. Das Lektorat ist deutlich günstiger als eine vollständige Fachübersetzung.
3. **Rechtsseiten:** Datenschutz, Impressum und Barrierefreiheit werden **erst nach der deutschen Rechtsprüfung** übersetzt. Sonst müssten sie zweimal übersetzt werden. Bis dahin zeigen die fremdsprachigen Fassungen dieser Seiten den deutschen Text mit einem Hinweis in der Seitensprache. Ob das für den Livegang genügt, entscheidet der Kunde.
4. Jede Sprache steht in `docs/OFFENE-PUNKTE.md` mit dem Status „Entwurf“, „geprüft von …, am …“. Ungeprüfte Sprachen gehen nicht live. Die Sprachwahl zeigt nur Sprachen, die in `locales.ts` als geprüft markiert sind.
5. **Pflege nach dem Start:** Jede Änderung an einem deutschen Text muss in fünf Sprachen nachgezogen werden. Ein Test meldet geänderte deutsche Texte, deren Übersetzung älter ist. Dafür wird pro Eintrag ein Hash des deutschen Textes gespeichert.

**Mehrkosten** (Frage des Kunden) entstehen beim Lektorat durch Muttersprachler und laufend bei jeder Textänderung. Die Höhe legt Eulah IT fest. Grundlage: rund 24 000 Wörter.

---

## 4. Phasen

Jede Phase endet mit grünem Lint, Typecheck, Unit- und E2E-Tests und wird einzeln committet.

| Phase | Inhalt | Ergebnis |
|---|---|---|
| **1. Spike** ✅ | Loader mit Prerendering für zwei Routen ausprobieren, Bundle-Größe messen | Erledigt 2026-12-06: Loader laufen beim Build und landen nicht im JavaScript, die 404-Seite funktioniert weiter. Entscheidung: ein Root-Loader (2.2) |
| **2. Grundgerüst** ✅ | `i18n/`, Routen pro Sprache, Root-Loader mit `lang`/`dir`, alle deutschen Texte in Wörterbücher verschoben | Erledigt 2026-12-06: Text und Markup aller Seiten unverändert (Seite für Seite verglichen), nur `<html>` hat `dir="ltr"`. Rechtsseiten bleiben bis Phase 7 deutsches JSX |
| **3. CSS logisch** ✅ | Physische CSS-Angaben umstellen, Lint-Check | Erledigt 2026-12-06: Screenshots bei 360 und 1280 px pixelgleich. `npm run lint` prüft mit `scripts/check-logical-css.mjs`; Bewegungen nutzen `--dir` aus `tokens.css` |
| **4. Englisch** ✅ | Glossar, Übersetzung, Sprachwahl, Hinweis auf die passende Sprache (2.4a), hreflang, Sitemap, Backend-Fehlercodes | Erledigt 2026-12-06 als Entwurf, nur mit `I18N_DRAFTS=1` gebaut und `noindex`. Glossar `docs/glossar/en.md`. Sprachwahl ab 1152 px in einer eigenen Leiste über dem Header (in der Header-Zeile kein Platz), mobil neben dem Menü. hreflang und Sitemap greifen, sobald eine zweite Sprache veröffentlicht ist. Formulare schicken die Sprache mit (Migration `AddRequestLanguage`). Prüftabellen: `npm run i18n:export`/`i18n:import`. Offen: muttersprachliche Prüfung, Sprachen des Teams (Frage 7) |
| **5. nl, tr, ru** ✅ | Übersetzungen, kyrillische Schrift | Erledigt 2026-12-06 als Entwurf wie Englisch, Glossare `docs/glossar/{nl,tr,ru}.md`. Anrede je Sprache wie im Deutschen (Sie/du). Kyrillisch: Noto Sans selbst gehostet mit `unicode-range` unter den bestehenden Familiennamen, nur russische Seiten laden sie vor. Russisches Menü: „Регион“ statt „Где мы работаем“, sonst bricht die Navigation bei 1280 px um. E2E: Stichprobe je Seitentyp mit axe, 640 px, Header bei 320/360/1152/1280 px, Hinweis für türkische Browser. Offen: muttersprachliche Prüfung |
| **6. Arabisch** ✅ | Übersetzung, arabische Schrift, RTL-Feinschliff (u. a. Pfeil-Icons spiegeln, sie zeigen mit `dir="rtl"` noch nach rechts), Screenshots | Erledigt 2026-12-06 als Entwurf wie Englisch, Glossar `docs/glossar/ar.md`. Noto Sans Arabic mit `unicode-range`, ohne Laufweite, mehr Zeilenhöhe. Pfeile mit `data-directional` werden gespiegelt (`scale`, die Hover-Bewegungen bleiben). Deutsche Begriffe, Gesetze und Adresszeilen als eigene Links-nach-rechts-Einheiten; die Telefonnummer bleibt durch das geschützte Leerzeichen zusammen. Header: Unterzeile des Logos bricht jetzt innerhalb der Logo-Spalte um (stieß bei 360 px an die Sprachwahl). Screenshots bei 360 und 1280 px geprüft. E2E: Stichprobe je Seitentyp mit axe, RTL-Prüfungen, Hinweis für arabische Browser. Offen: muttersprachliche Prüfung |
| **7. Rechtsseiten** (teilweise) | Nach der deutschen Rechtsprüfung übersetzen, Hinweis auf die deutsche Fassung | Zwischenstand 2026-12-06: Die Rechtsprüfung steht noch aus (`OFFENE-PUNKTE.md`, Rechtliches), deshalb noch keine Übersetzung (Abschnitt 3). Die anderen Sprachfassungen zeigen den deutschen Text mit Hinweis in der Seitensprache („Diese Seite gibt es nur auf Deutsch. Rechtlich verbindlich ist die deutsche Fassung.“), Komponente `GermanOnly`; der deutsche Text ist `lang="de"` und läuft auch auf arabischen Seiten von links nach rechts. Deutsche Rechtsseiten unverändert (Build verglichen). Offen: Übersetzung nach der Freigabe, Entscheidung des Kunden, ob der Zwischenstand für den Livegang genügt |
| **8. Prüfung** ✅ | axe und Tastatur-Tests je Sprache, Navigation 768–1366 px je Sprache (A12), Lighthouse | Erledigt 2026-12-06. `e2e/languages.spec.ts`: jede Seite in jeder Sprache mit axe, `lang`/`dir`, `noindex`, ohne waagerechtes Scrollen bei 360, 768, 1280 und 640 px (200 % Zoom); je Sprache Tastaturwege (Sprunglink, Anruf, Menü, zurück zu Deutsch, Kontaktformular, Kurzbewerbung); Header in allen sechs Sprachen bei 320, 360 und 384–1366 px in 16-px-Schritten ohne Überschneidung von Logo-Text, Knöpfen und Navigation, ab 768 px ohne zusätzliche Zeile (Höhe des Headers). Gefunden und behoben: Logo-Text stieß bei 360–431 px an die Sprachwahl (dort jetzt nur Weltkugel, kleineres Logo, Name darf umbrechen); Texte mit deutschen Fachbegriffen zerfielen in Flex-Listen in Spalten (türkische Pflegeberatung lief seitlich über). Lighthouse mobil (lokal, Static-Server): Accessibility und Best Practices 100, SEO 100 auf Deutsch; die Entwürfe haben wegen `noindex` SEO 69, das ist gewollt. Performance Deutsch 90, Englisch/Niederländisch/Türkisch ähnlich, Russisch 89, Arabisch 84–86. Dafür das Header-Logo auf 160 px begrenzt, das versteckte Startseiten-Logo auf Telefonen nicht mehr geladen, arabische Schrift auf den Grundblock verkleinert (205 → 87 kB). Offen: Performance Arabisch und Russisch vor der Veröffentlichung (`OFFENE-PUNKTE.md`) |

Phase 1 bis 3 ändern nichts Sichtbares und können sofort starten. Ab Phase 4 werden Texte übersetzt. Dafür müssen die deutschen Texte stabil sein, die Entscheidungen aus Abschnitt 5 gefallen sein und die Leistungsfotos (A13) feststehen, weil sich sonst die Alt-Texte doppelt ändern.

---

## 5. Offene Entscheidungen

Mit Empfehlung:

1. **Pfade deutsch lassen** (`/tr/leistungen/grundpflege`) statt übersetzt: empfohlen, siehe 2.1.
2. **Backend liefert Fehlercodes:** empfohlen, siehe 2.7. Die Alternative wäre, dass das Frontend die deutschen Sätze zurückübersetzt. Das ist zerbrechlich.
3. **Sprache der Anfrage speichern und im Büro anzeigen:** empfohlen, siehe 2.7.
4. **Übersetzungsweg:** KI-Entwurf plus Lektorat durch Muttersprachler, empfohlen, siehe Abschnitt 3. Das entscheidet Eulah IT mit dem Kunden.
5. **Rechtsseiten erst nach der Rechtsprüfung übersetzen:** empfohlen, siehe Abschnitt 3.
6. ~~Hinweis auf die passende Sprache statt automatischer Umleitung~~: **entschieden am 2026-12-06**, siehe 2.4a.

Fragen an den Kunden, ohne Antwort geht es nicht:

7. **Welche Sprachen spricht das Team am Telefon und beim Hausbesuch?** Wer die Seite auf Arabisch liest, ruft vielleicht an und spricht Arabisch. Die übersetzten Seiten sollten ehrlich sagen, in welchen Sprachen wir beraten können, zum Beispiel „Am Telefon sprechen wir Deutsch und Türkisch.“ Bis zur Antwort: `[[INHALT FEHLT: Sprachen des Teams]]`. Das Gleiche gilt für Antworten auf Formulare in fremder Sprache.
8. **Wer prüft die Übersetzungen** in den einzelnen Sprachen, und bis wann?
9. **Reicht für den Livegang** eine Teilmenge der Sprachen, zum Beispiel Englisch und Türkisch zuerst, wenn die Prüfung bei anderen länger dauert?

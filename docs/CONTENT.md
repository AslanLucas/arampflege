# Text- und Inhaltsrichtlinien

## Haltung

Wir schreiben so, wie eine erfahrene Pflegedienstleitung am Telefon spricht: freundlich, ruhig, konkret und ohne Werbesprache. Die Leser sind oft in einer belastenden Situation, etwa nach einem Krankenhausaufenthalt der Mutter oder bei einem plötzlichen Pflegebedarf. Sie brauchen Orientierung und keine Begeisterung.

**Vertrauen durch Sprache:**
- Ehrlich sagen, was wir nicht leisten können (z. B. „Eine 24-Stunden-Betreuung bieten wir nicht an.“). Grenzen zu benennen wirkt glaubwürdiger als jedes Versprechen.
- Unsicherheit ernst nehmen, ohne zu dramatisieren: „Viele Angehörige wissen am Anfang nicht, welche Hilfe sie beantragen können. Das klären wir gemeinsam.“
- Zusagen nur machen, wenn sie eingehalten werden, und sie dann konkret formulieren („Wir rufen Sie am selben oder nächsten Werktag zurück.“), nachdem der Kunde sie bestätigt hat.
- Hochwertig heißt sprachlich: präzise, gepflegt und fehlerfrei. Jeder Text wird auf Rechtschreibung, Zeichensetzung und einheitliche Begriffe geprüft.

## Grundregeln

- **Anrede „Sie“**, durchgehend. Ausnahme (Entscheidung 2026-10-22): Die Karriereseiten (Übersicht, Stellenanzeigen, Kurzbewerbung samt Fehlermeldungen) sprechen Bewerberinnen und Bewerber mit „du“ an. Der Karriere-Hinweis auf der Startseite bleibt beim „Sie“.
- **Kurze Sätze**, im Schnitt unter 15 Wörtern. Ein Gedanke pro Satz.
- **Aktiv statt passiv**: „Wir kommen zu Ihnen nach Hause“, nicht „Die Versorgung erfolgt in der Häuslichkeit“.
- **Konkret statt allgemein**: Orte, Zeiten, Abläufe und Namen nennen. Wenn ein Satz genauso auf der Seite jedes anderen Pflegedienstes stehen könnte, wird er gestrichen oder konkretisiert.
- **Überschriften sagen etwas aus**: „So beantragen Sie einen Pflegegrad“, nicht „Pflegegrad“ und nicht „Ihr Weg zu mehr Lebensqualität“.
- **Leichte Sprache ist nicht das Ziel**, einfache Sprache schon. Fachbegriffe werden beim ersten Vorkommen erklärt.

## Verboten

### Floskeln und Werbesprache
- „Mit Herz und Hand“, „Pflege mit Herz“, „Menschlichkeit im Mittelpunkt“
- „Ihr Wohlbefinden liegt uns am Herzen“, „Bei uns sind Sie in guten Händen“
- „Ganzheitlich“, „individuell zugeschnitten“, „maßgeschneidert“, „rundum sorglos“
- „Mehr als nur Pflege“, „Pflege neu gedacht“, „Wir setzen neue Maßstäbe“
- „Ihr kompetenter Partner“, „Qualität, die man spürt“
- „Lebensqualität“ als leeres Schlagwort ohne konkreten Bezug
- „Kostenlos“ und gleichbedeutende Wörter („gratis“, „kostenfrei“; in Übersetzungen „free“, „gratis“, „ücretsiz“, „бесплатно“, „مجاني“), nirgends auf der Seite (Entscheidung 2026-12-14, Wunsch des Kunden). Die Aktion heißt „Beratungsgespräch“, nicht „Erstgespräch“.

Ausnahme (Entscheidung 2026-10-22): der eigene Leitsatz des Kunden „Pflege, die von Herzen kommt.“, einmal als Zitat oben auf „Über uns“, sonst nirgends.

Ausnahme (Entscheidung 2026-11-30, auf ausdrücklichen Wunsch des Kunden): Die Karriereseiten verwenden die vom Kunden formulierten Texte in herzlichem, positivem Ton, darunter „Pflege ist Herzenssache“, „mit Herz“, „großes Herz“, „herzliches Team“, „attraktives Gehalt“ und die Einstiegsfragen der Stellenanzeigen („Du pflegst mit Herz und …?“). Das gilt nur für diese Texte in `frontend/app/content/careers.ts` und `jobs.ts`, nicht für den Rest der Seite und nicht für neue Texte.

### Typische KI-Muster
- Dreierreihungen als Stilmittel („kompetent, zuverlässig und herzlich“)
- Rhetorische Fragen als Einstieg („Sie suchen einen zuverlässigen Pflegedienst?“)
- Sätze nach dem Muster „Nicht nur X, sondern auch Y“ oder „Es geht nicht um X, es geht um Y“
- Gedankenstriche als ständiges Stilmittel; Doppelpunkt-Überschriften wie „Pflege: Mehr als ein Beruf“
- Übertreibungen: „einzigartig“, „unvergleichlich“, „erstklassig“, „revolutionär“
- Ausrufezeichen in Fließtext und Überschriften
- Englische Begriffe, wo Deutsch klarer ist: „Care“, „Team-Spirit“, „Benefits“, „Journey“
- Emojis

### Inhalte, die nicht erfunden werden dürfen
- Digitale Angebote, die der Kunde nicht bestätigt hat (bestätigt am 2026-10-21: Kontakt per E-Mail und Messenger; **nicht** vorhanden: Online-Termine; bestätigt am 2026-11-30: digitale Pflegedokumentation mit Diensthandy und Tablet, genannt auf den Karriereseiten). Über die Webseite selbst darf gesagt werden, was technisch stimmt: Kontaktformular und Kurzbewerbung online, verschlüsselte Übertragung, keine Tracking-Cookies.
- Kundenstimmen, Zitate, Bewertungen, Sterne
- Zahlen zu Kunden, Mitarbeitenden, Jahren, Einsätzen oder Zufriedenheit
- MDK-/MD-Noten, Siegel, Zertifikate, Auszeichnungen
- Preise, Eigenanteile, Leistungsbeträge der Pflegekasse
- Namen, Funktionen und Qualifikationen von Mitarbeitenden
- Gehälter, Zuschläge und Benefits in Stellenanzeigen (bestätigt am 2026-11-30: Gehalt am Tarif orientiert plus Zuschläge, Dienstwagen, Diensthandy und Tablet, bezahlte Fortbildungen auch zur Pflegedienstleitung; Beträge weiterhin nicht nennen)

Fehlt etwas, wird `[[INHALT FEHLT: …]]` gesetzt und der Punkt in `docs/OFFENE-PUNKTE.md` eingetragen.

## Fachbegriffe

Fachbegriffe werden korrekt verwendet und beim ersten Vorkommen auf einer Seite kurz erklärt.

| Begriff | Hinweis |
|---------|---------|
| Grundpflege | Körperpflege, Ernährung, Mobilität. Leistung der Pflegeversicherung (SGB XI). |
| Behandlungspflege | Ärztlich verordnete Pflege, z. B. Medikamentengabe, Verbandwechsel, Injektionen. Leistung der Krankenversicherung (SGB V). |
| Pflegegrad | Nicht „Pflegestufe“. Die Pflegestufen gibt es seit 2017 nicht mehr. |
| Pflegesachleistung | Nicht mit Pflegegeld verwechseln. |
| Verhinderungspflege | Ersatzpflege, wenn die private Pflegeperson verhindert ist. |
| Entlastungsbetrag | Nicht „Entlastungsleistung“ und „Entlastungsbetrag“ vermischen. Beträge nicht nennen, solange sie nicht vom Kunden geprüft sind. |
| Beratungsbesuch nach § 37 Abs. 3 SGB XI | Pflichtberatung für Pflegegeldempfänger. |
| Pflegefachkraft / Pflegefachfrau / Pflegefachmann | Berufsbezeichnungen korrekt verwenden. |

Gesetzliche Beträge und Regelungen ändern sich regelmäßig. Sie werden **nur** mit Quelle und Prüfdatum veröffentlicht, das der Kunde freigegeben hat.

Ausnahme (Entscheidung 2026-12-11, auf Wunsch von Eulah IT zur Kundenfrage „Was kostet Pflege mit Pflegegrad 2?“): Die Häufigen Fragen (`frontend/app/i18n/<sprache>/faq.ts`) nennen die Pflegesachleistung für Pflegegrad 2 (796 Euro im Monat) mit Quelle und Stand des Bundesgesundheitsministeriums. Die Freigabe durch den Kunden steht noch aus (`docs/OFFENE-PUNKTE.md`). Ändert sich der Betrag, wird er dort und in allen Sprachen angepasst. Sonst bleibt es dabei: keine Beträge.

### In Übersetzungen (Entscheidung 2026-12-06)

- Hinter dem übersetzten Fachbegriff steht der deutsche in Klammern, wie er auf Bescheiden steht: „care level ({de:Pflegegrad})“. Die Markierung `{de:…}` sorgt für `lang="de"`. Die Begriffe je Sprache stehen im Glossar `docs/glossar/<sprache>.md`.
- Die Regeln dieser Datei gelten sinngemäß in jeder Sprache: kurze Sätze, keine Werbesprache, nichts erfinden.
- Platzhalter in geschweiften Klammern (`{phone}`, `{name}`) bleiben stehen und dürfen im Satz wandern.
- Eine Übersetzung geht erst nach muttersprachlicher Prüfung live (`published` in `frontend/app/i18n/locales.ts`).

## Gendern

Genderneutrale Formulierungen bevorzugen: „Pflegekräfte“, „Mitarbeitende“, „Angehörige“. Keine Sonderzeichen (Sternchen, Doppelpunkt), weil Screenreader sie schlecht vorlesen. Die endgültige Regelung legt der Kunde fest.

## Beispiele

**Schlecht:**
> Herzlich willkommen bei [[Name]] – Ihrem kompetenten Partner für ganzheitliche Pflege mit Herz! Wir stehen Ihnen mit Rat und Tat zur Seite.

**Gut:**
> Wir pflegen Menschen zu Hause in [[Ort]] und den umliegenden Gemeinden. Rufen Sie uns an, wir besprechen mit Ihnen, welche Unterstützung Sie brauchen und was die Pflegekasse übernimmt.

**Schlecht:**
> Werde Teil unseres großartigen Teams! Wir bieten dir spannende Aufgaben und tolle Benefits.

**Gut:**
> Wir suchen eine Pflegefachkraft in Teilzeit für die Frühtour in [[Ort]]. Sie fahren mit einem Dienstwagen, den Sie auch privat nutzen dürfen. [[INHALT FEHLT: Arbeitsbedingungen vom Kunden bestätigen]]

## Mikrotexte

| Element | So | Nicht so |
|---------|-----|----------|
| Primärer Button | „Nachricht schreiben“ | „Jetzt Kontakt aufnehmen!“ |
| Gesprächs-Button (Kopfzeile, Startbild, mobile Leiste) | „Beratungsgespräch“ | „Kostenloses Erstgespräch“ |
| Telefon-Link | „0521 123456 anrufen“ | „Rufen Sie uns an!“ |
| Formular gesendet | „Danke. Wir melden uns innerhalb von [[Frist]].“ | „Vielen Dank für Ihre Nachricht! 🎉“ |
| Fehler Pflichtfeld | „Bitte geben Sie Ihre Telefonnummer an.“ | „Ungültige Eingabe“ |
| 404 | „Diese Seite gibt es nicht. Zur Startseite oder 0521 123456 anrufen.“ | „Ups! Da ist etwas schiefgelaufen.“ |

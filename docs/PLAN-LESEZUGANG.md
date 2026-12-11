# Plan: Geschützter Lesezugang für Anfragen und Bewerbungen

Stand 2026-12-11 · Status: **Entwurf, wartet auf Freigabe durch Eulah IT**

Dieser Plan löst den offenen Punkt aus `docs/OFFENE-PUNKTE.md` (Betrieb): „Wie liest der Pflegedienst eingegangene Anfragen, Bewerbungen und Lebensläufe?“ Er blockiert den Livegang.

`backend/AGENTS.md` verbietet einen Admin-Bereich „ohne ausdrücklichen Auftrag“. Mit der Freigabe dieses Plans liegt der Auftrag vor, und `backend/AGENTS.md` wird entsprechend angepasst.

---

## 1. Ausgangslage

| Bereich | Heute |
|---|---|
| Daten | Kontaktanfragen (`ContactRequest`) und Bewerbungen (`JobApplication`) liegen in PostgreSQL. Kontaktanfragen können Gesundheitsdaten enthalten (Art. 9 DSGVO). |
| Lebensläufe | Verschlüsselt mit ASP.NET Data Protection (`EncryptedFileStore`) unter Zufallsnamen. Ohne den Schlüsselbund sind die Dateien nicht lesbar. |
| Benachrichtigung | Mail an das Büro, nur mit Vorgangsnummer und Sprache (`RequestNotifier`), ohne Inhalt. |
| Löschung | Automatisch nach 90 Tagen (Anfragen) bzw. 180 Tagen (Bewerbungen), geprüft alle sechs Stunden (`RequestRetention`). |
| Lesen | **Gar nicht.** Das Büro bekommt die Mail, kann die Anfrage aber nirgends öffnen. |
| Konten | Keine. Das Backend hat keine Anmeldung und keine Benutzerverwaltung. |

---

## 2. Warum ein Lesezugang statt verschlüsselter Mails

| | Geschützter Lesezugang (empfohlen) | Verschlüsselte Mail (S/MIME oder PGP) |
|---|---|---|
| Gesundheitsdaten unterwegs | Nein, sie bleiben auf dem Server | Ja, in jedem Postfach und auf jedem Gerät, das die Mail abruft |
| Löschfristen | Greifen vollständig, der Server löscht | Greifen nicht: Kopien bleiben in Postfächern, Backups und weitergeleiteten Mails |
| Lebensläufe | Download nur nach Anmeldung | Als Anhang in jeder Mail |
| Einrichtung im Büro | Browser, Konto, Authenticator-App | Zertifikat oder Schlüssel auf jedem Gerät, Mailprogramm muss es können |
| Wer hat was gesehen? | Protokolliert | Nicht nachvollziehbar |
| Aufwand für Eulah IT | Einmal bauen, danach Konten pflegen | Zertifikate ausstellen, erneuern und widerrufen |

---

## 3. Vorgeschlagene Lösung

### 3.1 Wo der Zugang läuft

- **Im bestehenden Backend** (`Pflege.Api`), als Razor Pages. Razor Pages gehören zu ASP.NET Core, das ist keine neue Bibliothek. Die Seiten werden auf dem Server erzeugt, funktionieren ohne JavaScript und brauchen nichts vom öffentlichen Frontend.
- **Adresse:** `https://arampflege.de/verwaltung/`. Der Reverse Proxy leitet `/verwaltung/` wie heute `/api/` an das Backend weiter. Alternative: eigene Subdomain `verwaltung.arampflege.de` (siehe Frage 3).
- **Nicht im öffentlichen Frontend.** Die Webseite ist statisch und vorgerendert. Ein Login-Bereich dort würde jede öffentliche Seite größer machen und brauchte trotzdem dieselbe Prüfung im Backend.
- Kein Link von der öffentlichen Seite. `robots.txt` sperrt `/verwaltung/`, jede Seite sendet zusätzlich `X-Robots-Tag: noindex`.

### 3.2 Anmeldung

- **ASP.NET Core Identity** mit EF-Core-Speicher. Neue Abhängigkeit: `Microsoft.AspNetCore.Identity.EntityFrameworkCore` (von Microsoft, Teil von ASP.NET Core). Begründung: Passwort-Hashing, Sperre nach Fehlversuchen, Zwei-Faktor und sichere Cookies selbst zu bauen wäre riskanter als die erprobte Lösung.
- **Zwei-Faktor ist Pflicht**, weil Gesundheitsdaten dahinterliegen (Art. 32 DSGVO, Stand der Technik). Standard: Einmalcode aus einer Authenticator-App (TOTP). Ein Konto ohne eingerichteten zweiten Faktor sieht nur die Seite zum Einrichten.
- **Keine Selbstregistrierung.** Eulah IT legt Konten an, per Befehl auf dem Server (`dotnet Pflege.Api.dll users add <E-Mail>`). Die Person bekommt einen einmaligen Link zum Setzen von Passwort und zweitem Faktor, gültig 48 Stunden.
- Passwort mindestens 12 Zeichen, keine weiteren Zeichenregeln. Sperre für 15 Minuten nach 5 Fehlversuchen, Rate Limiting auf der Anmeldung.
- **Sitzung:** Cookie `HttpOnly`, `Secure`, `SameSite=Strict`, Pfad `/verwaltung`. Abmeldung nach 30 Minuten ohne Aktivität, spätestens nach 8 Stunden. Schutz gegen CSRF ist in Razor Pages eingebaut.
- **Passwort vergessen:** Kein Selbstservice. Eulah IT setzt das Konto zurück, per Befehl, mit neuem Einmal-Link. Das ist bei wenigen Konten einfacher und sicherer als ein Mail-Ablauf.
- Optional später: Passkeys (.NET 10 unterstützt sie in Identity) statt Passwort und Code.

### 3.3 Was das Büro sieht und tun kann

Nur das Nötigste (Datensparsamkeit):

1. **Übersicht:** Eingegangene Anfragen und Bewerbungen, neueste zuerst. Spalten: Art, Eingang, Name, Thema bzw. Stelle, Sprache, Status. Filter „offen“ / „erledigt“. Neue Einträge sind hervorgehoben.
2. **Detailseite:** Alle Felder der Anfrage bzw. Bewerbung, dazu der Tag der automatischen Löschung. Telefonnummer und E-Mail als Links (`tel:`, `mailto:`).
3. **Lebenslauf herunterladen:** Nur auf der Detailseite. Der Server entschlüsselt die Datei erst beim Abruf und sendet sie mit `Content-Disposition: attachment` und `Cache-Control: no-store`. Der Dateiname ist neutral, z. B. `Lebenslauf-2026-12-11.pdf`.
4. **Als erledigt markieren** und wieder öffnen.
5. **Jetzt löschen:** vor Ablauf der Frist, nach Rückfrage. Löscht den Eintrag und den Lebenslauf sofort. Die automatische Löschung bleibt unverändert.

Nicht enthalten: Bearbeiten von Anfragen, Antworten aus dem System heraus, Export, Notizen, Zuweisen an Personen. Das kann später kommen, wenn das Büro es braucht.

### 3.4 Benachrichtigung

Die Mail bleibt ohne Inhalt. Sie bekommt zusätzlich einen Link direkt zur Detailseite, z. B. `https://arampflege.de/verwaltung/anfragen/<Vorgangsnummer>`. Wer nicht angemeldet ist, landet erst bei der Anmeldung.

### 3.5 Protokoll

- Jeder Zugriff auf eine Detailseite, jeder Download, jede Löschung, jede Anmeldung und jeder Fehlversuch wird protokolliert: Zeit, Konto, Aktion, Vorgangsnummer. **Ohne Inhalte und ohne IP-Adresse.**
- Das dient der Nachweispflicht (Art. 5 Abs. 2 DSGVO) und hilft bei Fragen wie „Wer hat die Bewerbung gelöscht?“.
- Das Protokoll wird nach einer festen Frist gelöscht (siehe Frage 4). Die Konten selbst und Eulah IT als Betreiber sehen es nur über einen Befehl auf dem Server, nicht in der Oberfläche.

### 3.6 Sicherheit im Betrieb

- **Schlüsselbund von Data Protection sichern.** Er verschlüsselt die Lebensläufe und künftig auch die Anmelde-Cookies. Geht er verloren, sind alle gespeicherten Lebensläufe unlesbar. Er braucht ein dauerhaftes Volume (`DataProtection:KeysPath`) und ein Backup, getrennt von der Datenbank.
- Eigene Content-Security-Policy für `/verwaltung/`: nur eigene Styles, kein Skript, keine fremden Quellen.
- Alle Seiten mit `Cache-Control: no-store`, damit nichts im Browser-Cache eines geteilten Büro-PCs liegen bleibt.
- Ein Test stellt sicher, dass **jede** Seite unter `/verwaltung/` außer Anmeldung und Einrichtung ohne Anmeldung mit 401 bzw. Umleitung zur Anmeldung antwortet. So kann keine neue Seite versehentlich offen bleiben.

### 3.7 Gestaltung und Barrierefreiheit

- Schlicht, gut lesbar, mit den Farben und Schriften der Webseite (`tokens.css` und die Schriftdateien werden mitgeliefert, nicht von außen geladen).
- WCAG 2.2 AA wie auf der öffentlichen Seite: Tastatur, sichtbarer Fokus, echte Tabellen mit Überschriften, Fehlermeldungen am Feld, 200 % Zoom.
- Nur Deutsch.

---

## 4. Umsetzung in Phasen

Jede Phase ist ein eigener Commit mit Tests. Die Seite geht erst live, wenn Phase 1–3 fertig sind.

| Phase | Inhalt | Tests |
|---|---|---|
| **1. Konten und Anmeldung** | Identity mit EF Core, Migration, Befehle `users add`, `users reset`, `users remove`, Einmal-Link, TOTP-Pflicht, Sperre, Rate Limit, Cookie-Einstellungen, Sicherheits-Header für `/verwaltung/` | Anmeldung, falsches Passwort, Sperre, ohne zweiten Faktor kein Zugriff, abgelaufener Link, jede Seite verlangt Anmeldung |
| **2. Übersicht und Detail** | Liste, Filter, Detailseite, Löschtermin, Protokoll der Zugriffe | Inhalte erscheinen nur angemeldet; Protokolleinträge ohne Inhalt |
| **3. Lebenslauf-Download** | Entschlüsselung beim Abruf, Header, Protokoll | Richtige Datei, richtige Header, fremde oder gelöschte ID ergibt 404 |
| **4. Erledigt und Löschen** | Status, sofortige Löschung mit Rückfrage, Protokoll | Status wechselt, Löschung entfernt Eintrag und Datei |
| **5. Link in der Mail** | `RequestNotifier` ergänzt den Link, Basis-Adresse aus der Konfiguration | Mail enthält Link und weiterhin keine Inhalte |
| **6. Doku und Datenschutz** | `backend/AGENTS.md` (Auftrag, Struktur), Datenschutzerklärung (Zugriff durch Beschäftigte, Protokoll), `OFFENE-PUNKTE.md`, Betriebsanleitung für Eulah IT (Konten, Schlüsselbund-Backup) | axe-Prüfung der Verwaltungsseiten mit Playwright |

Grobe Größe: Phase 1 ist der größte Teil. Phase 2–5 sind jeweils klein.

---

## 5. Fragen vor dem Start

1. **Wer bekommt ein Konto?** Wie viele Personen? Sollen alle sowohl Kontaktanfragen als auch Bewerbungen sehen, oder sehen Bewerbungen nur Pflegedienstleitung und Geschäftsführung? Vorschlag: zwei Rechte, „Anfragen“ und „Bewerbungen“, pro Konto wählbar.
2. **Zweiter Faktor:** Authenticator-App (Vorschlag) oder gleich Passkeys? Haben die Beschäftigten Diensthandys? Laut Kunde ja (Karriere-Texte).
3. **Adresse:** `arampflege.de/verwaltung/` (Vorschlag, kein Zusatzaufwand bei DNS und Zertifikat) oder `verwaltung.arampflege.de`?
4. **Aufbewahrung des Protokolls:** Vorschlag ein Jahr. Mit dem Datenschutzbeauftragten abstimmen.
5. **Status:** Reicht „offen“ / „erledigt“, oder braucht das Büro mehr (z. B. „in Bearbeitung“)?
6. **Konten anlegen:** Nur Eulah IT per Befehl (Vorschlag), oder soll eine Person im Büro selbst Konten anlegen dürfen?

Unabhängig von diesen Fragen hängt der Livegang am Hoster: Der Lesezugang braucht HTTPS, ein dauerhaftes Volume für den Schlüsselbund und das Backup davon.

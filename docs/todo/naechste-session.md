# TODO nächste Session

Stand: 2.1.2027. Pull Request 3 ist am 2.1.2027 nach master gemergt (`a615721`) und über Vercel live; geprüft an `www.it-sicherheitskompass.de` (`/`, `/en`, `/wissen/mythen-faq`, `/nist-csf`, `/imprint`). Diese Datei ist danach geändert worden; die Änderung ist erst mit dem nächsten Pull Request auf master.

Früherer Stand: 14.11.2026. Reihenfolge = Vorschlag. Was am 13./14.11. erledigt wurde, steht im Prüfprotokoll `docs/pruefprotokoll/2026-11-14-fragenpruefung.md`.

## 1. Selbst gegenlesen (KI-erstellt)

Alles steht zum Abhaken in `docs/pruefprotokoll/2026-11-14-gegenlese-unterlage.md` (aus dem Code erzeugt):

- [ ] Abschnitt 1: Zuordnung gleicher Fragen (49 Themen).
- [ ] Abschnitt 2: Normbezüge bei ISO 22301, OWASP ASVS und KRITIS.
- [ ] Abschnitt 3: ISO-27001-Abschnitt der NIS2-Ergebnisseite (Stufen, Controls, Zusatzanforderungen). Die PDF-Ausgabe ist geprüft.
- [ ] Abschnitt 4: Erklärtexte zu den 13 Schlagwörtern im Synergie-Graphen.
- [ ] Abschnitt 5: Einleitungstexte der 55 Bereiche.
- [ ] Abschnitt 6: Reifegrad-Texte der 72 Fragen.

## 2. Fragen: Vorschläge entscheiden

Die Vorschläge stehen in `docs/pruefprotokoll/2026-11-14-fragen-vorschlaege.md`. Umgesetzt sind Tippfehler, die Antwort „trifft nicht zu“ die NIS2-Fragen aus Abschnitt 3.4 die Doppelungen (Abschnitt 4a) die „Wie“-Fragen (Abschnitt 3.3) und Kern und Vertiefung bei DSGVO (Abschnitt 3.1). Zu entscheiden, in dieser Reihenfolge:

- [x] Antwort „trifft nicht zu“ eingeführt (Abschnitt 3.2), bei 21 Fragen.
- [ ] Selbst prüfen: Ist die Auswahl der 21 Fragen richtig? Sie ist KI-erstellt. Liste in Abschnitt 3.2 der Vorschläge.
- [x] NIS2-Fragen, die über die Richtlinie hinausgehen (Abschnitt 3.4): Frist aus `bc-q2` entfernt, drei Fragen gekennzeichnet. Am deutschen Wortlaut von Art. 21 Abs. 2 geprüft, Einordnung bestätigt.
- [x] Die gekennzeichneten NIS2-Fragen gehen weiter in den Wert ein (KI-Entscheidung vom 2.1.2027, `docs/pruefprotokoll/2027-01-02-entscheidungen.md`).
- [x] Gleiche Stellen außerhalb von NIS2: DSGVO `tom-q3` und CIS-Empfehlung `rn1` am 27.12.2026 bereinigt (`docs/pruefprotokoll/2026-12-27-quellenstand.md`).
- [x] 3-2-1-Regel: bleibt als Faustregel (Quelle US-CERT), fünf Stellen mit Normzuschreibung oder unbelegten Versprechen korrigiert (KI-Entscheidung vom 2.1.2027, `docs/pruefprotokoll/2027-01-02-entscheidungen.md`).
- [x] Doppelungen je Regelwerk: abgegrenzt statt gestrichen, 42 Texte je Sprache (Abschnitt 4a).
- [ ] Selbst gegenlesen: die Tabelle in Abschnitt 4a, vor allem die neu gefassten Fragen DORA `rt-q4` und DSGVO `dv-q2`.
- [x] Normbezüge DORA: `da-q2` und die Zusatzzeilen sind am 14.11. am Amtstext geklärt (Wortlautprüfung).
- [ ] Normbezug klären: PCI DSS `ac-q2` (Req. 7.2 oder 7.3). Der Normtext lag nicht vor.
- [x] Übrige Punkte aus Abschnitt 4: Einzelbefunde, Abkürzungen, lange Titel (Abschnitt 4b).
- [x] `cis-vm-q3` und `nist-pr-q3` nicht geteilt; `nist-pr-q3` auf PR.DS zugeschnitten, `cis-vm-q3` mit Auswahlhinweis (KI-Entscheidung vom 2.1.2027, `docs/pruefprotokoll/2027-01-02-entscheidungen.md`).
- [ ] Selbst gegenlesen: die gekürzten DSGVO-Titel (23 Stück) gegen den Wortlaut der Artikel.
- [x] „Wie“-Fragen bei SOC 2 und ISO 27001 umformuliert, 29 Titel je Sprache (Abschnitt 3.3).
- [ ] Selbst gegenlesen: die 29 neuen Titel in der Gap-Analyse von SOC 2 und ISO 27001.
- [x] Kern und Vertiefung bei DSGVO eingeschaltet (Abschnitt 3.1).
- [x] Gemeinsamer Fragenkern: Weg B verworfen, Weg A zurückgestellt, bis die 49 Themen gegengelesen sind oder Nutzung mehrerer Regelwerke belegt ist (KI-Entscheidung vom 2.1.2027, `docs/pruefprotokoll/2027-01-02-entscheidungen.md`).

## 3. Ausrichtung besprechen: Umsetzung für ISO-27001-Audits (Wunsch Nutzer)

Die Idee: die gemeinsamen Maßnahmenthemen beschreiben und die Seite teilweise auf die Umsetzung für Audits ausrichten, nach ISO 27001 und nach ISO 27001 auf Basis von IT-Grundschutz. Das passt zum Berufsziel (Grundschutz-Praktiker, danach ISO-27001-Auditor).

- [ ] Erst im Brainstorming klären: Zielgruppe, Umfang, Verhältnis zur neuen Portfolio- und Design-Richtung (Ansatz A/B/C ist noch offen).
- [ ] Beachten:
  - Die Kompass-Inhalte sind KI-generiert. Sie nicht als eigene Expertise darstellen, solange sie nicht selbst geprüft sind.
  - Unabhängigkeit als Auditor (ISO/IEC 17021-1): Beratung und Audit beim selben Kunden schließen sich aus.

## 4. Sonstiges Offenes

- [x] Design: Ansatz C, beginnend mit der Startseite (KI-Entscheidung vom 2.1.2027, `docs/pruefprotokoll/2027-01-02-entscheidungen.md`). Nicht begonnen.
- [ ] Selbst gegenlesen: die sechs KI-Entscheidungen vom 2.1.2027 und die neu gefasste Frage `nist-pr-q3`.
  - A: nur Startseite
  - B: alle Seiten plus neue Start- und Über-mich-Seite
  - C: Seite für Seite
- [x] Design-Dokument (`docs/superpowers/specs/2027-01-02-startseite-design.md`) und Plan (`docs/superpowers/plans/2027-01-02-startseite.md`) erstellt, vom Nutzer am 2.1.2027 freigegeben.
- [x] Startseite am 2.1.2027 umgesetzt (heller Prototyp ohne Sofort-Einschätzung). Im Browser geprüft: `/de`, `/en`, 375 px, Tastatur, andere Seiten unverändert.
- [x] Aussehen mit den Schriften „Schibsted Grotesk“ und „Public Sans“ am 2.1.2027 am lokalen Produktions-Build geprüft (Desktop und 320 px); keine Anfrage an fremde Server. Im Worktree baut nur `npx next build --webpack`, Turbopack scheitert an der `node_modules`-Junction.
- [x] Acht Kleinigkeiten der Schlussprüfung behoben (Schrift der Schritt-Titel, Pfeil bei Tastaturfokus, Rahmen des Nebenknopfs 3,4:1, Hinweise als Liste, englische Begriffe, Test erweitert, Leerraum über Sprungziel, ungenutzte Farbe); dazu Trennstelle in „Sicherheits-regeln“.
- [ ] Bekannt: „elf weitere“ und „15 Regelwerken“ stehen fest im Text der Startseite. Der Test „alle 15 Regelwerke sind registriert“ schlägt an, wenn sich die Zahl ändert; dann beide Texte anpassen.
- [x] Text „Über das Projekt“ vom Nutzer am 2.1.2027 bestätigt („Text passt so“).
- [ ] Beim Nutzer offen für „Über das Projekt“: Prüfungsergebnis IT-Grundschutz-Praktiker und Stand der Auditor-Ausbildung (dann zwei Zeilen ergänzen), Foto.
- [ ] Nächste Seite nach Ansatz C festlegen.
- [ ] Die Prototypen `public/prototyp/hell.html` und `dunkel.html` liegen nur lokal und werden nicht committet.
- [ ] Aufräumen: die `node_modules`-Junction im Worktree entfernen, sobald dort nicht mehr gearbeitet wird (`cmd //c "rmdir node_modules"`).
- [ ] Den GitHub-Token rotieren, falls noch nicht geschehen. Er war in einer früheren Sitzung versehentlich sichtbar.


## 5. Aus der Wortlautprüfung vom 14.11.2026 (KI-erstellt)

Einzelheiten in `docs/pruefprotokoll/2026-11-14-wortlautpruefung.md`.

- [ ] Selbst gegenlesen: das Protokoll der Wortlautprüfung, vor allem die Tabellen „Bezüge geändert“ je Regelwerk.
- [x] OWASP ASVS: am 14.11. auf 5.0.0 umgestellt (jüngste stabile Fassung, 30.5.2025).
- [ ] Selbst gegenlesen: die Zuordnungstabelle 4.0.3 → 5.0.0 im Nachtrag des Protokolls.
- [x] BSI C5: am 14.11. auf C5:2026 umgestellt (BSI empfiehlt ihn für Prüfzeiträume mit Ende ab 1.6.2027).
- [ ] Selbst gegenlesen: die Zuordnungstabelle C5:2020 → C5:2026 im Nachtrag des Protokolls. Falls die Zielgruppe überwiegend früher endende Prüfzeiträume hat, wäre C5:2020 die passendere Fassung.
- [x] BSI-KritisV: gilt am 14.11.2026 weiter (zuletzt geändert 15.5.2026). Nach ihrem § 12 tritt sie außer Kraft, sobald die Rechtsverordnung nach § 4 Abs. 3 und § 5 Abs. 1 KRITIS-Dachgesetz in Kraft tritt.
- [ ] Beobachten: Sobald diese Verordnung in Kraft ist, die Zusatzzeile „BSI-KritisV“ bei 26 KRITIS-Fragen ersetzen. Stand 2.1.2027: BSI-KritisV unverändert im Bestand.
- [x] Quellenstand am 27.12.2026 neu geprüft (`docs/pruefprotokoll/2026-12-27-quellenstand.md`): nur das BSIG ist geändert (G v. 30.11.2026). Im Hilfetext von KRITIS `rm-q3` ist der Satz zur Nachweispflicht für die Angriffserkennung gestrichen.
- [x] § 31 Abs. 3 BSIG: keine bewertete Frage, Hinweis im Hilfetext von KRITIS `rm-q3` (KI-Entscheidung vom 2.1.2027, `docs/pruefprotokoll/2027-01-02-entscheidungen.md`). Beobachten: Sobald das BSI die Anforderungen nach § 31 Abs. 6 veröffentlicht, Frage ergänzen.
- [ ] Zum 11.12.2027: „§ 65 BSIG“ (Bußgeld) wird § 68 (BGBl. 2026 I Nr. 355). Im Tool stehen 23 Stellen.
- [x] Gesetz vom 21.12.2026 (BGBl. 2026 I Nr. 412) am 2.1.2027 geprüft: Es ändert die Form der Aufbewahrung (§ 147 Abs. 2 AO, § 257 Abs. 3 HGB), nicht die Fristen. Die Angaben 10 und 8 Jahre in der App stimmen (Nachtrag im Protokoll vom 30.12.2026).
- [x] Wortlautprotokoll am 27.12.2026 geteilt (50-KB-Grenze): Zwischenstände zu ASVS 4.0.3, C5:2020 und ISA 6.0.2 stehen in `2026-11-14-wortlautpruefung-archiv.md`.
- [x] VDA ISA: am 14.11. auf 2027.1 umgestellt (Grundlage für ab 1.1.2027 beauftragte Assessments; 30 von 36 verwendeten Controls unverändert).
- [ ] Selbst gegenlesen: die drei neu zugeordneten Prototypenschutz-Fragen im Nachtrag des Protokolls.
- [ ] Nicht geprüft, weil kein Normtext vorlag: ISO 27001, ISO 22301, PCI DSS, CIS Controls, SOC 2 (120 Fragen). Mit den Normtexten nachholen.
- [x] Empfehlungen von NIS2, KRITIS, DSGVO, DORA, CRA, NIST CSF, OWASP ASVS, IT-Grundschutz und C5 am 27.12.2026 gegen die Quellen gelegt: 101 Texte und 93 Fundstellenfelder geändert (Nachtrag 3 im Protokoll vom 27.12.2026, Wortlaut in `2026-12-27-empfehlungen-wortlaut-1.md` und `-2.md`).
- [ ] Selbst gegenlesen: Nachtrag 3 und die beiden Wortlautdateien.
- [x] Nachprüfung am 30.12.2026 (`docs/pruefprotokoll/2026-12-30-nachpruefung-empfehlungen.md`): nicht angezeigte Felder (39 geändert), `dt2`/`dt3`, 16 Grundschutz-Listen (14 neu gefasst), C5 im Volltext, 16 Ergebnisseiten im Browser.
- [ ] Selbst gegenlesen: die beiden Tabellen im Protokoll vom 30.12.2026.
- [ ] Weiter nicht geprüft bei den Empfehlungen: ISO 27001, ISO 22301, PCI DSS, SOC 2 und die Safeguard-Nummern der CIS Controls (Texte nur gegen Kauf, Lizenzannahme oder Anmeldung); Geltungsstand des Beschlusses (EU) 2021/914 (EUR-Lex lässt keinen automatisierten Abruf zu); C5-Empfehlungen nicht Satz für Satz.
- [x] TISAX-Hilfetexte: Erfahrungsaussagen ohne Quelle am 27.12.2026 durch Wortlaut aus VDA ISA 2027.1 und Teilnehmerhandbuch 2.8 ersetzt oder gestrichen (18 Fragen).
- [ ] Selbst gegenlesen: die Tabelle dazu im Protokoll vom 27.12.2026.
- [x] TISAX am 27.12.2026 ganz gegen den VDA ISA 2027.1 gelegt: alle 36 Hilfetexte, alle 24 Empfehlungen, 35 Stufentexte mit Normbezug (Nachtrag 2 im Protokoll vom 27.12.2026).
- [ ] Selbst gegenlesen: die beiden Tabellen dazu.
- [ ] Nicht geprüft bei TISAX: 109 Stufentexte ohne Normbezug. Die Empfehlungsanzeige auf der Ergebnisseite ist am 2.1.2027 geprüft (24 Empfehlungen, deutsch und englisch).

## Testwerkzeug

Die Übersetzungsschlüssel prüft jetzt `npm test` (`translation-keys.test.ts`).

Der Browser-Durchlauf läuft so: Gap-Analyse starten, je Frage eine zufällige Stufe wählen, „Weiter“ bzw. „… abschließen“ klicken (Groß- und Kleinschreibung beachten). Auf der Ergebnisseite alle Reiter öffnen und Texte sammeln, die wie `name.name.name` aussehen (Rohschlüssel).

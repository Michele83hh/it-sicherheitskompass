# Wortlautprüfung vom 14.11.2026: Archiv

Hierher verschoben am 27.12.2026 aus [2026-11-14-wortlautpruefung.md](2026-11-14-wortlautpruefung.md), damit das Protokoll unter 50 KB bleibt. Unverändert übernommen. Es sind die Zwischenstände vor der Umstellung auf OWASP ASVS 5.0.0, BSI C5:2026 und VDA ISA 2027.1; der gültige Stand steht im Nachtrag des Protokolls. KI-erstellt.

## OWASP ASVS: Befunde und Änderungen

**Quelle:** OWASP Application Security Verification Standard 4.0.3, maschinenlesbare Fassung (JSON) aus dem amtlichen Repository OWASP/ASVS, Tag `v4.0.3`, abgerufen am 14.11.2026. Zusätzlich die Fassung 5.0.0 aus demselben Repository zum Abgleich.

**Wichtigster Befund:** Es gibt inzwischen ASVS 5.0.0 mit anderer Kapitel- und Anforderungsnummerierung. Das Tool zitiert weiter 4.0.3 und sagt das jetzt in jedem Erklärtext. Die Umstellung auf 5.0.0 ist eine Entscheidung des Betreibers (siehe TODO).

**Bezüge geändert (7 Fragen)**

| Frage | Jetzt | Hinweis |
|---|---|---|
| `owasp-auth-q2` | V2.2.4, V4.3.1 | V4.3.1 verlangt Mehr-Faktor-Authentisierung nur für administrative Oberflächen; steht so im Erklärtext |
| `owasp-auth-q3` | V2.2.1 | vorher zusätzlich V2.5.1, V2.5.4 |
| `owasp-ac-q1` | V4.1.3 | vorher zusätzlich V4.1.1, V4.1.2 |
| `owasp-iv-q1` | V5.1.3 | vorher zusätzlich V5.1.1, V5.1.2 |
| `owasp-crypto-q2` | Kapitel V2 (V2.4.1) | vorher Kapitel V6 genannt, die zitierte Anforderung liegt in V2 |
| `owasp-el-q2` | Kapitel V7 | vorher V9 und V14 |
| `owasp-el-q3` | V13.1.4, V13.2.2, V11.1.4 | vorher V13.1.1, V13.2.1 |

**Erklärtexte:** nennen Fassung, Abschnittsnummer und amtlichen englischen Abschnittstitel.

**Nicht geprüft:** Hilfe- und Stufentexte Satz für Satz.

## BSI C5: Befunde und Änderungen

**Quellen:** Auswertungsleitfäden des BSI zum C5:2020 und zum C5:2026 (XLSX, bsi.bund.de), abgerufen am 14.11.2026. Ausgelesen wurden je Kriterium Kennung, Titel und Text des Basiskriteriums: 127 Kriterien im C5:2020, 174 im C5:2026.

**Wichtigster Befund:** Das BSI führt inzwischen den C5:2026. Kennungen und Titel weichen vom C5:2020 ab (Beispiele: AM-02 heißt 2020 „Richtlinie für den zulässigen Gebrauch und sicheren Umgang mit Assets“, 2026 „Asset-Inventar“; die IDM-Kennungen des C5:2020 gibt es 2026 nicht mehr). Das Tool bleibt beim C5:2020 und sagt das in jedem Bezug. Die Umstellung ist eine Entscheidung des Betreibers (siehe TODO).

**Bezüge:** Bei 19 von 25 Fragen passten die zitierten Kriterien nicht oder nur teilweise zum Fragethema oder existierten nicht. Die Zusatzzeile „Kap. 4.x“ ließ sich an der Quelle nicht belegen und ist durch „BSI C5:2020“ ersetzt.

| Frage | Vorher | Jetzt | Begründung aus den amtlichen Titeln (C5:2020) |
|---|---|---|---|
| `c5-org-q4` | OIS-05, OIS-07 | COM-02, COM-03 | OIS-05 ist „Kontakt zu relevanten Behörden und Interessenverbänden“; Audits stehen in COM-02 und COM-03 |
| `c5-am-q1` | AM-01, AM-02 | AM-01 | Inventarisierung der Assets |
| `c5-am-q2` | AM-03, AM-04 | AM-06 | Klassifizierung und Kennzeichnung von Assets; AM-03 und AM-04 betreffen Hardware |
| `c5-am-q3` | AM-05, AM-06 | PI-02, PI-03 | Vertragliche Vereinbarungen zur Bereitstellung von Daten; Sichere Datenlöschung |
| `c5-ps-q1` | PS-01, PS-02 | PS-01, PS-03, PS-04 | PS-02 ist „Redundanzmodell“; Perimeterschutz und Zutrittskontrolle sind PS-03 und PS-04 |
| `c5-ps-q3` | „PS, AM“ | AM-04, PS-06 | Außerbetriebnahme von Hardware (Löschung der Daten oder Vernichtung der Datenträger); Instandhaltung der Versorgungseinrichtungen |
| `c5-idm-q1` | IDM-01, IDM-02 | IDM-02, IDM-04 | Vergabe und Änderung; Entzug oder Anpassung bei Veränderungen |
| `c5-idm-q2` | IDM-03, IDM-06 | IDM-01, IDM-05, IDM-06 | Das Least-Privilege-Prinzip steht in IDM-01, die regelmäßige Überprüfung in IDM-05 |
| `c5-idm-q3` | IDM-07, IDM-08 | IDM-08, IDM-09 | IDM-07 ist „Zugriff auf Daten der Cloud-Kunden“; Authentisierungsmechanismen sind IDM-09 |
| `c5-ops-q1` | OPS-01, OPS-03 | SP-01, OPS-01, DEV-03, DEV-10 | Ein Kriterium „dokumentierte Betriebsprozesse“ gibt es nicht; steht so im Erklärtext |
| `c5-ops-q2` | „OPS-10 ff.“ | OPS-10 bis OPS-17 | alle „Protokollierung und Überwachung“ |
| `c5-kry-q1` bis `c5-kry-q3` | KRY-01 bis KRY-04 | CRY-01; CRY-04; CRY-02, CRY-03 | Der Bereich heißt CRY; „KRY“ gibt es nicht |
| `c5-sim-q2` | BCM-01, BCM-03 | BCM-03 | Planung der Betriebskontinuität |
| `c5-sim-q3` | SIM-04, SIM-05 | SIM-05 | Auswertung und Lernprozess |
| `c5-dev-q1` | DEV-01, DEV-02 | DEV-01 | DEV-02 ist „Auslagerung der Entwicklung“ |
| `c5-dev-q2` | SSO-01, SSO-03 | SSO-01, SSO-02 | Steuerung und Überwachung Dritter; Risikobeurteilung der Dienstleister und Lieferanten |
| `c5-dev-q3` | „COM“ | COM-02, COM-03, OPS-19 | Audits; Penetrationstests |

**Erklärtexte:** Alle 25 nennen jetzt nur Kennung und amtlichen Titel der Kriterien. Die früheren Inhaltsaussagen waren überwiegend nicht belegt. Beispiele ohne Treffer im Kriterientext: BSI TR-02102, Lebenszyklusphasen der Schlüssel in CRY-04, Manipulationsschutz in OPS-12, „Verantwortlicher je Asset“ in AM-01.

**Hilfe- und Stufentexte:** Die Zuschreibung „C5 verlangt/fordert …“ (23 Stellen im deutschen Text) ist entfernt; die Sätze stehen jetzt als Empfehlung („Sie brauchen …“, „Sorgen Sie dafür, dass …“). „gemäß C5:2020 <Kennung>“ ist aus den Stufentexten gestrichen. Zahlen ohne Beleg sind entfernt: „mindestens drei Schutzstufen“, „mindestens halbjährlich“ (IDM-05 nennt mindestens jährlich; steht jetzt so da), „jährlich für symmetrische Schlüssel“, „vorzugsweise Gaslösch“, „mindestens jährlich“ für die Leitlinie (OIS-02 nennt keinen Turnus). Der Hilfetext zu `c5-dev-q3` ist neu gefasst: belegt sind die Berichterstattung nach C5:2020 durch einen Wirtschaftsprüfer (Auswertungsleitfaden), mindestens jährliche Penetrationstests (OPS-19) und mindestens jährliche interne Audits (COM-03).

**Außerhalb der Fragen:** In `c5/recommendations.ts`, `c5/categories.ts` und einer Empfehlungsbeschreibung ist „KRY“ zu „CRY“ korrigiert. Die übrigen Kennungen der Empfehlungen sind nicht geprüft; `IDM-10` (Empfehlung `idm3`) gibt es im C5:2020 nicht (siehe TODO).

**Nicht geprüft:** Die englischen Erklärtexte nennen die deutschen Titel, weil keine englische Fassung abgerufen wurde. Beispiele in den Hilfetexten (BSI TR-02102, NIST SP 800-131A, AES-256) sind als Beispiele stehen geblieben und nicht nachgeschlagen. Die Zusatzkriterien des C5 sind nicht ausgewertet. Die übrigen Sätze der Hilfe- und Stufentexte sind Empfehlungen des Tools, keine Wiedergabe des C5.

## TISAX (VDA ISA): Befunde und Änderungen

**Quelle:** VDA ISA, Fassung 6.0.2 vom 4.4.2024 (so im Deckblatt der Datei), deutsche und englische Tabellenfassung vom ENX-Portal (`portal.enx.com/isa6-de.xlsx`, `isa6-en.xlsx`), abgerufen am 14.11.2026. Ausgelesen wurden die Module Informationssicherheit (46 Controls), Prototypenschutz (22) und Datenschutz (12) mit Kontrollfrage und der katalogeigenen Zuordnung zu ISO 27001:2022. Ob es eine neuere Fassung als 6.0.2 gibt, ist nicht geprüft.

**Wichtigster Befund:** Die Control-Nummern im Tool waren je Bereich durchgezählt (1.1.1, 1.2.1, 1.3.1, …, 12.1.3) und trafen den Katalog nur bei 3 von 36 Fragen (`org-q1`, `per-q1`, `phy-q1`). Nummern wie 10.1.1, 11.1.1 oder 12.1.1 gibt es im VDA ISA 6.0.2 nicht. Beispiele: `tech-q1` (Asset-Inventar) verwies auf 4.1.1 „Umgang mit Identifikationsmitteln“, `proto-q1` (Prototypenschutz) auf 5.1.1 „kryptografische Verfahren“, `ds-q1` (Datenschutz) auf 6.1.1 „Auftragnehmer und Kooperationspartner“.

**Bezüge jetzt (alle 36 Fragen)**

| Fragen | Controls |
|---|---|
| `org-q1`, `org-q2`, `org-q3` | 1.1.1; 1.2.2; 1.4.1 |
| `per-q1`, `per-q2`, `per-q3` | 2.1.1; 2.1.3; 2.1.2 und 6.1.2 |
| `phy-q1`, `phy-q2`, `phy-q3` | 3.1.1; 3.1.3 und 3.1.4; 1.6.3 und 5.2.8 |
| `tech-q1`, `tech-q2`, `tech-q3` | 1.3.1 und 1.3.2; 1.3.2; 3.1.3 und 3.1.4 |
| `proto-q1`, `proto-q2`, `proto-q3` | 8.1.1; 8.2.4 und 8.2.6; 8.2.1 und 8.2.2 |
| `ds-q1`, `ds-q2`, `ds-q3` | 7.1.2 und 9.1.1; 9.5.2; 9.6.2 |
| `zk-q1`, `zk-q2`, `zk-q3` | 4.2.1; 4.1.3 und 4.2.1; 4.1.2 und 4.2.1 |
| `kry-q1`, `kry-q2`, `kry-q3` | 5.1.1; 5.1.1 und 5.1.2; 5.1.1 |
| `bs-q1`, `bs-q2`, `bs-q3` | 5.2.5; 5.2.3; 5.2.5 |
| `kom-q1`, `kom-q2`, `kom-q3` | 5.2.7; 5.2.7 und 5.3.2; 5.1.2 |
| `lief-q1`, `lief-q2`, `lief-q3` | 6.1.1 |
| `comp-q1`, `comp-q2`, `comp-q3` | 7.1.1; 1.5.1 und 1.5.2; 1.5.1 und 1.5.2 |

Zwei Fragen haben kein eigenes Control; das steht im Erklärtext: `phy-q3` (Umweltbedrohungen; das frühere Control 3.1.2 ist im Katalog als „Ersetzt durch 1.6.3, 5.2.8 und 5.2.9“ geführt) und `bs-q1` (das Wort „Härtung“ kommt in den Controls der deutschen Fassung nicht vor).

**ISO-27001-Zeile:** Sie gibt jetzt wörtlich die Zuordnung „ISO 27001:2022“ aus dem VDA ISA wieder, mit dem Zusatz „laut VDA ISA“. Wo der Katalog keine Zuordnung zur Fassung 2022 nennt (4.2.1, 2.1.3, Prototypenschutz, Datenschutz), steht das so da. Auffälligkeiten des Katalogs sind unverändert übernommen (5.2.3 nennt „A.8.1“, 4.1.2 nennt „A.5.15, 8.5“); am ISO-Text ließ sich das nicht prüfen.

**Erklärtexte:** Alle 36 geben jetzt die Kontrollfrage des Katalogs wörtlich wieder, deutsch aus der deutschen, englisch aus der englischen Fassung.

**Hilfetexte:** „TISAX verlangt …“ (20 Stellen je Sprache) steht jetzt als Empfehlung. „TISAX-Assessoren prüfen, ob …“ ist zu „Klären Sie, ob …“ geändert. Entfernt: „jährlich alle VDA-ISA-Kapitel“ (`comp-q2`) und „Pflichtdokument, das bei jedem Assessment geprüft wird“ (`org-q1`).

**Nicht geprüft:** Einschätzungen wie „zentrales Thema bei TISAX-Assessments“, „häufiger Befund“, „TISAX-Assessoren prüfen die Netzwerkarchitektur“ (`kom-q1`), „fragen gezielt nach Nachweisen“ (`proto-q3`) sind Erfahrungsaussagen ohne Quelle und stehen noch in den Hilfetexten. Die Zahlen in den Stufentexten (zum Beispiel „kritisch: 48h, hoch: 7 Tage“, „halbjährlich“) beschreiben Umsetzungsstände des Tools und stammen nicht aus dem Katalog. Die Anforderungstexte (muss, sollte, hoher und sehr hoher Schutzbedarf) der Controls sind nicht Satz für Satz gegen die Hilfetexte gelegt.

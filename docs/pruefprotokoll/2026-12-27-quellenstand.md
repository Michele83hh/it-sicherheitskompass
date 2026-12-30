# Quellenstand am 27.12.2026

KI-erstellt. Geprüft wurde, ob sich die Quellen der [Wortlautprüfung vom 14.11.2026](2026-11-14-wortlautpruefung.md) seitdem geändert haben. Alle Angaben stammen aus Abrufen vom 27.12.2026.

## Ergebnis

| Quelle | Stand am 27.12.2026 | Seit 14.11. |
|---|---|---|
| OWASP ASVS | GitHub-Releases von OWASP/ASVS: jüngste stabile Fassung `v5.0.0_release` (30.5.2025); „latest“ ist weiter „Bleeding Edge“ | unverändert |
| BSI C5 | bsi.bund.de: C5:2026 „seit Ende März 2026 als finale Version“; Empfehlung für Prüfzeiträume mit Ende ab 1.6.2027 steht weiter da. Kreuzreferenztabelle zum C5:2026 ist angekündigt („zeitnah“), noch nicht da | unverändert |
| IT-Grundschutz-Kompendium | bsi.bund.de: „Edition 2023“; keine Nachfolge genannt | unverändert |
| VDA ISA | enx.com: „ISA2027.1 (DE)“ vom 1.10.2026, gleiche Datei; keine Berichtigung genannt | unverändert |
| NIST CSF | nist.gov: CSF 2.0; nur Entwürfe von Profilen | unverändert |
| BSI-KritisV | gesetze-im-internet.de: zuletzt geändert durch Art. 3 Abs. 1 G v. 15.5.2026; in den Verzeichnissen B und K steht keine Verordnung nach dem KRITIS-Dachgesetz | unverändert |
| KRITIS-Dachgesetz | geändert durch Art. 8 G v. 21.7.2026 | unverändert |
| DSGVO, DORA, NIS-2-Richtlinie, CRA | Datenbank des Publikationsamts der EU (SPARQL): kein ändernder oder berichtigender Rechtsakt mit Datum nach dem 9.10.2026 | unverändert |
| AO § 147, HGB § 257 | gesetze-im-internet.de: zehn, acht und sechs Jahre | unverändert, siehe unten |
| **BSIG** | zuletzt geändert durch Art. 2 G v. 30.11.2026 (BGBl. 2026 I Nr. 364), davor durch G v. 20.11.2026 (BGBl. 2026 I Nr. 355) | **geändert** |

## BSIG: was sich geändert hat

**Gesetz zur Stärkung der Cybersicherheit vom 30.11.2026** (BGBl. 2026 I Nr. 364, in Kraft am Tag nach der Verkündung am 2.12.2026), Art. 2. Von den im Tool zitierten Paragrafen sind zwei betroffen:

- **§ 31:** Absatz 2 ist durch die Absätze 2 bis 6 ersetzt. Die Pflicht zu Systemen zur Angriffserkennung steht weiter in Absatz 2 Satz 1 und 2 mit dem Wortlaut, den der Erklärtext von `kritis rm-q3` wiedergibt. Neu ist Absatz 3: Betreiber kritischer Anlagen müssen dem BSI Verfügbarkeits- und Angriffsindikatoren automatisiert übermitteln, innerhalb von zwölf Monaten, „jedoch nicht früher als zwölf Monate nach der Veröffentlichung der Anforderungen gemäß Absatz 6“. Dazu gibt es im Tool keine Frage.
- **§ 39 Abs. 1 Satz 1:** Der Verweis auf § 31 Abs. 2 Satz 1 ist gestrichen. Der Nachweis gegenüber dem BSI erstreckt sich nur noch auf die Maßnahmen nach § 30 Abs. 1 Satz 1 in Verbindung mit § 31 Abs. 1.

**Folge im Tool:** Im Hilfetext von `kritis rm-q3` ist der Satz „KRITIS-Betreiber müssen den Einsatz von SzA im Rahmen der BSI-Nachweispflicht belegen.“ gestrichen (deutsch und englisch). Die Erklärtexte von `au-q1` bis `au-q4` und `lk-q4` nennen die Angriffserkennung nicht und bleiben.

Die übrigen Änderungen dieses Gesetzes (§§ 4, 8, 11, 15, 16, 16a, 17, 50, 57, 60, Bußgeldvorschrift, Anlage 1) betreffen Befugnisse des BSI und Verweise auf das Energiewirtschaftsgesetz. Sie sind nicht gegen die Texte des Tools gelegt, weil das Tool diese Stellen nicht zitiert.

**Gesetz zur Durchführung der Verordnung (EU) 2024/2847 vom 20.11.2026** (BGBl. 2026 I Nr. 355), Art. 1: fügt in das BSIG einen neuen Teil 8 ein und nummeriert um; die Bußgeldvorschrift § 65 wird § 68. Das gilt nach Art. 4 Abs. 2 erst ab dem **11.12.2027**. Bis dahin stimmen die Angaben „§ 65 BSIG“ im Tool (am 27.12.2026 lautet die Überschrift „§ 65 Bußgeldvorschriften“).

## Nebenbefunde

- **BDSG:** Der Kopfvermerk lautet „Zuletzt geändert durch Art. 3 G v. 3.7.2026 I Nr. 199“. Das Protokoll vom 14.11. nennt den 12.5.2026. Das Gesetz vom 3.7.2026 ändert § 62 Abs. 6 und § 70 Abs. 1; diese zitiert das Tool nicht.
- **CRA:** Die Verordnung (EU) 2025/327 vom 11.2.2025 ändert die Verordnung (EU) 2024/2847 (unter anderem Art. 13 Abs. 4 und Art. 31 Abs. 3). Das ist älter als die Prüfung vom 14.11., steht aber nicht im Protokoll. Das Tool zitiert diese beiden Absätze nicht.
- **AO und HGB:** Das Gesetz vom 21.12.2026 (BGBl. 2026 I Nr. 412) ändert AO und HGB. Der Wortlaut auf gesetze-im-internet.de nennt am 27.12. weiter zehn, acht und sechs Jahre.

## Nicht geprüft

- Ob gesetze-im-internet.de das Gesetz vom 21.12.2026 schon eingearbeitet hat und ab wann dessen Änderungen an § 147 AO und § 257 HGB gelten.
- EUR-Lex selbst war nicht erreichbar („temporarily not fully available“); der Stand der EU-Rechtsakte stammt aus der Datenbank des Publikationsamts.
- Errata zur Edition 2023 des Grundschutz-Kompendiums und die englische Seite zum C5.
- Ob sich Dateien geändert haben, deren Seite kein Datum nennt (C5-Auswertungsleitfaden, ISA-Tabelle): Die Dateien vom 14.11. liegen nicht mehr vor, ein Vergleich Byte für Byte war nicht möglich.
- ISO 27001, ISO 22301, PCI DSS, CIS Controls, SOC 2: weiter ohne Normtext.

## Nachtrag: unbelegte Aussagen in TISAX-, DSGVO- und CIS-Texten

**Quellen (Abruf 27.12.2026):** VDA ISA 2027.1, deutsche und englische Tabellenfassung (enx.com), je Control Kontrollfrage, Muss- und Sollte-Anforderungen und Zusatzanforderungen bei hohem und sehr hohem Schutzbedarf. TISAX-Teilnehmerhandbuch, Version 2.8 vom 13.3.2025, deutsch und englisch (enx.com). DSGVO, deutsche Fassung vom Publikationsamt der EU. Seite „CIS Critical Security Control 11: Data Recovery“ (cisecurity.org, CIS Controls v8.1).

### TISAX: Hilfetexte von 18 Fragen, 20 Stellen je Sprache

Aussagen darüber, was Prüfer tun oder was „häufig“ vorkommt, standen ohne Quelle da. Jede ist jetzt durch den Wortlaut des Katalogs oder des Handbuchs ersetzt oder gestrichen.

| Frage | Vorher (Kern) | Jetzt | Beleg |
|---|---|---|---|
| `org-q1` | „Ohne freigegebene Leitlinie kann kein Assessment Level bestanden werden“ | Muss-Anforderung: von der Geschäftsleitung genehmigte Richtlinie | 1.1.1 muss |
| `org-q3` | „für TISAX zentral“; „Der Assessor prüft …“ | Risiken angemessen bewertet, dokumentiert, Risikoeigner zugeordnet | 1.4.1 muss |
| `per-q1` | „haben Mitarbeiter häufig Zugang …“ | Control betrifft sensible Tätigkeitsbereiche | 2.1.1 Kontrollfrage |
| `per-q2` | „Schulungsnachweise müssen … beim Assessment vorgelegt werden können“ | Teilnahme sollte dokumentiert werden | 2.1.3 sollte |
| `per-q3` | „besonders wichtig, da OEM-Partner häufig …“ | Verpflichtung zur Geheimhaltung; gültige Vereinbarungen vor der Weitergabe | 2.1.2 muss, 6.1.2 muss |
| `phy-q1` | „Der Assessor prüft die Wirksamkeit der Zonierung vor Ort“ | Im Assessment-Level 3 betrachtet der Prüfer die örtlichen Gegebenheiten | Handbuch 4.3.3.5 |
| `phy-q2`, `proto-q2` | „häufig“ | als Möglichkeit bzw. Aufzählung formuliert | keine Normaussage mehr |
| `tech-q1` | „erfordern häufig eine erhöhte Klassifizierung“ | gestrichen | kein Beleg |
| `tech-q2` | „Kernthema bei TISAX-Assessments“ | einheitliches Klassifizierungsschema für Vertraulichkeit | 1.3.2 muss |
| `proto-q3` | „Assessoren fragen gezielt nach Nachweisen“ | Einhaltung der Kundenanforderungen sicherstellen („Nachweis wird eingeholt“) | 8.1.6 muss |
| `ds-q2` | „geben Sie häufig … weiter“ | als Bedingung formuliert | keine Normaussage mehr |
| `zk-q2` | „häufiger Befund … verwaiste Konten“ | Konten unmittelbar nach dem Ausscheiden sperren | 4.1.3 muss |
| `bs-q2` | „Grundanforderung bei TISAX-Assessments“ | Maßnahmen gegen Schadsoftware definiert und umgesetzt | 5.2.3 muss |
| `kom-q1` | „zentrale Anforderung“; „Assessoren prüfen …“; „häufiger Hauptbefund“ | Anforderungen an Segmentierung ermittelt, festgelegt, erfüllt; zwei Aspekte der Sollte-Liste; Rest als Empfehlung | 5.2.7 muss und sollte |
| `kom-q3` | „zentrales Thema“; „typischer Befund“ | Schutz übertragener Inhalte; Transport- bzw. Inhaltsverschlüsselung je Schutzbedarf | 5.1.2 muss, hoch, sehr hoch |
| `comp-q2`, `comp-q3` | „Befunde müssen nachverfolgt und Maßnahmen auf Wirksamkeit geprüft werden“ | Korrekturmaßnahmen einleiten und verfolgen | 1.5.1 muss, 1.5.2 muss |

Das Handbuch stützt die alten Aussagen nicht: Im Assessment-Level 2 macht der Prüfdienstleister eine Plausibilitätsprüfung mit Nachweisen und Interview, „in der Regel als Webkonferenz“; vor Ort ist er nur im Assessment-Level 3. Zur Häufigkeit einzelner Feststellungen sagt es nichts.

**Nicht geprüft:** Die übrigen Sätze der TISAX-Hilfetexte (zum Beispiel was Schulungen „abdecken müssen“ oder was ein NDA „regeln muss“) und alle Stufentexte sind nicht Satz für Satz gegen die Anforderungen gelegt.

### DSGVO `tom-q3`

Die Angabe „24-48 Stunden“ stand schon nicht mehr im Text. Gestrichen ist „‚Rasch‘ bedeutet: innerhalb von Stunden, nicht Wochen“. Das Wort „rasch“ kommt in der Verordnung viermal vor (Erwägungsgründe 86, 100, 119 und Art. 32 Abs. 1 Buchst. c), an keiner Stelle mit einer Frist. Jetzt steht: „Eine Frist nennt die DSGVO nicht.“

### CIS `cis-rn-q1`

Die Frage selbst nennt die 3-2-1-Regel nicht mehr; sie stand noch in der Empfehlung `rn1`. Die Seite des CIS zu Control 11 zeigt öffentlich nur Titel und Kurzbeschreibung; dort kommt „3-2-1“ nicht vor. In der Empfehlung ist „monatlichen“ zu „regelmäßigen“ geändert und ergänzt: „Die 3-2-1-Regel ist eine Faustregel und kein Zitat aus den CIS Controls.“

**Nicht geprüft:** der Wortlaut der Schutzmaßnahmen 11.1 bis 11.5 (nur nach Anmeldung beim CIS abrufbar) und damit der Bezug „CIS Control 11.1-11.4“ der Empfehlung. Die 3-2-1-Regel steht außerdem in Texten zu SOC 2, IT-Grundschutz und auf den Wissensseiten; die sind nicht angefasst.

## Nachtrag 2: TISAX-Hilfetexte und Empfehlungen ganz gegen den VDA ISA 2027.1 gelegt

**Quelle:** VDA ISA 2027.1, deutsch und englisch (enx.com, Abruf 27.12.2026), Muss- und Sollte-Anforderungen und Zusatzanforderungen von 42 Controls. Gelesen wurden alle 36 Hilfetexte und alle 24 Empfehlungen (deutsch); die englischen Texte wurden an denselben Stellen mit dem englischen Wortlaut des Katalogs geändert.

**Maßstab:** Ein Satz mit „muss“, „verlangt“, „fordert“ oder einer Zuschreibung an TISAX, den VDA ISA oder OEMs braucht eine Fundstelle im Katalog. Steht dort eine Sollte-Anforderung oder nichts, heißt es jetzt „sollte“ oder „sinnvoll ist“. Sätze mit „Sie brauchen“, „Sorgen Sie dafür“ und „Klären Sie“ sind Empfehlungen des Tools und bleiben.

### Hilfetexte: 21 Fragen, 23 Stellen je Sprache

| Frage | Vorher (Kern) | Jetzt | Beleg |
|---|---|---|---|
| `org-q2` | Rollen „müssen … gegenüber OEM-Partnern nachgewiesen werden können“ | Zuständigkeiten definiert, dokumentiert, zugewiesen; Ansprechpartner bei Geschäftspartnern bekannt | 1.2.2 muss |
| `per-q2` | Schulungen „müssen“ vier Themen abdecken | Inhalte laut Katalog als Sollte-Anforderung, übrige Themen als Empfehlung | 2.1.3 sollte |
| `per-q3` | Vereinbarungen „müssen“ Umfang, Dauer, Sanktionen regeln | Inhalte laut Katalog als Sollte-Anforderung | 6.1.2 sollte |
| `phy-q2` | „Mobile Geräte müssen verschlüsselt sein“ | Aspekte Verschlüsselung, Zugangsschutz, Kennzeichnung | 3.1.4 muss |
| `phy-q3`, `bs-q1`, `kom-q3` | „muss“ ohne Fundstelle | „sollte“ | kein Beleg |
| `tech-q1` | „Jedes Asset muss einem Verantwortlichen zugeordnet … sein“ | Sollte-Anforderung; Klassifizierung ist Muss | 1.3.1 sollte, 1.3.2 muss |
| `tech-q2` | Schema „muss“ zu OEM-Klassifizierungen passen; alles „muss“ gekennzeichnet werden | OEM-Bezug als Empfehlung; Vorgaben für den Umgang je Klassifizierung | 1.3.2 muss |
| `tech-q3` | „Viele OEMs fordern ein vollständiges USB-Verbot …“ | gestrichen | kein Beleg |
| `proto-q1` | „zentrales Differenzierungsmerkmal gegenüber ISO 27001“; „OEMs verlangen …“; Konzept „muss“ Tarnung, Fotoverbot, Transport umfassen | eigenes Modul; Richtlinie und Sicherheitskonzept mit den sechs Aspekten des Katalogs; Verweis auf 8.1.2 und 8.1.10 | 8.1.1, 8.2.1, 8.1.2, 8.1.10 muss |
| `proto-q3` | „OEMs fordern …“; Anforderungen „müssen“ weitergegeben und geprüft werden | Freigabe des Auftraggebers und Geheimhaltungsvereinbarungen | 8.1.6 muss |
| `ds-q1` | „Datenschutzanforderungen, die über die reine Informationssicherheit hinausgehen“ | eigenes Modul Datenschutz | Aufbau des Katalogs |
| `zk-q3` | „Shared-Admin-Konten müssen vermieden werden“ | Nutzung von Sammel-Konten muss geregelt sein; Vermeiden als Empfehlung | 4.1.3 muss |
| `kry-q1` | Richtlinie „muss“ vier Bereiche umfassen; alte Algorithmen „dürfen nicht“ | Konzept als Sollte-Anforderung; Muss ist die Sicherheit nach anerkannter Industrienorm | 5.1.1 muss und sollte |
| `kry-q2` | OEM-Daten „müssen verschlüsselt gespeichert und übertragen werden“ | Übertragung bei hohem Schutzbedarf; Speicherung als Empfehlung | 5.1.2 hoch |
| `kry-q3` | Schlüssel „müssen“ erzeugt, rotiert, widerrufen werden | „sollten“; Lebenszyklus als Sollte-Anforderung | 5.1.1 sollte |
| `bs-q2` | Schutzsoftware „muss“ überall laufen; „besondere Anforderungen“ für Produktionsnetze | Sollte-Anforderungen des Katalogs; alternative Maßnahmen für Systeme ohne Schutzsoftware | 5.2.3 sollte |
| `bs-q3` | „essentiell für TISAX-Compliance“; Scans und Fristen als Pflicht | Schwachstellen sammeln, bewerten, behandeln; Patch-Management als Sollte; Scans als Empfehlung | 5.2.5 muss und sollte |
| `kom-q2` | MFA, WPA3, getrenntes Gäste-WLAN als Pflicht | Aspekte für Fernzugriffe laut Katalog; Rest als Empfehlung | 5.1.2 sollte |
| `lief-q1` | „Ohne vertragliche Absicherung haften Sie …“ | gestrichen; Weitergabe vertraglicher Vereinbarungen mit Fundstelle | 6.1.1 muss |

### Empfehlungen: 6 von 24

- `org1`: „Die Leitlinie muss Prototypenschutz … abdecken“ steht jetzt als „sollte“.
- `phy2`: Titel und Text sprachen von Videoüberwachung „gemäß VDA ISA“. Control 8.2.6 verlangt ein Einbruchmeldesystem mit Weiterleitung an Sicherheitsdienst oder Leitstelle oder eine 24/7-Bewachung; so steht es jetzt da.
- `proto1`: „Dies umfasst … Verschrottung“ ist als Empfehlung gefasst.
- `zk1`, `zk2`, `bs1`: Die im Text genannte ISO-Nummer stand nicht in der Zuordnung des Katalogs. Jetzt A.5.18 (`zk1`), A.8.5 (`zk2`); bei `bs1` ist die ISO-Angabe gestrichen, weil der Katalog für 5.2.3 „A.8.1“ nennt (schon am 14.11. als Auffälligkeit vermerkt).
- Bei 15 der übrigen 18 Empfehlungen stimmt die ISO-Nummer im Text mit der Zuordnung des Katalogs überein, bei 3 steht keine.

### Stufentexte

Die 144 Stufentexte beschreiben Umsetzungsstände, die das Tool festlegt. Durchgesehen sind die 35 Stufentexte, die TISAX, den VDA ISA, OEMs oder Assessments nennen. Keiner schreibt dem Katalog eine Anforderung zu; geändert ist nichts.

**Nicht geprüft:** die übrigen 109 Stufentexte; die Abstufung selbst (was Stufe 1, 2 oder 3 ist) stammt nicht aus dem Katalog. Die Texte „firstStep“ der Empfehlungen enthalten Zahlen des Tools (zum Beispiel „mindestens monatlich“, „quartalsweise“), die als Empfehlung stehen. Die Empfehlungsanzeige auf der Ergebnisseite ist im Browser nicht angesehen.

## Nachtrag 3: Empfehlungstexte der übrigen neun Regelwerke gegen die Quellen gelegt

Geprüft am 27.12.2026: alle 198 Empfehlungen von NIS2, KRITIS, DSGVO, DORA, CRA, NIST CSF, OWASP ASVS, BSI IT-Grundschutz und C5 (Titel, Text, erster Schritt, angezeigte Fundstelle und BSI-Bezug). Maßstab wie bei TISAX: „muss“, „verlangt“, „fordert“, „gemäß“ bleibt nur stehen, wo die Fundstelle es trägt; sonst steht die Aussage als Empfehlung („sollte“, „zum Beispiel“) oder ist gestrichen.

Geändert sind 101 Empfehlungen im Text (de und en) und 93 Fundstellenfelder. Wortlaut vorher/jetzt je Stelle: `2026-12-27-empfehlungen-wortlaut-1.md` (NIS2, KRITIS, DSGVO) und `2026-12-27-empfehlungen-wortlaut-2.md` (DORA, CRA, NIST CSF, OWASP ASVS, IT-Grundschutz, C5).

| Regelwerk | Texte geändert | Fundstellen geändert | Quelle (abgerufen 27.12.2026) |
|---|---|---|---|
| NIS2 | 4 von 30 | 8 | BSIG §§ 30, 32, 38 (gesetze-im-internet.de), RL (EU) 2022/2555 |
| KRITIS | 24 von 24 | 24 | BSIG §§ 2, 30–33, 39; KRITIS-Dachgesetz § 8 |
| DSGVO | 18 von 30 | 14 | VO (EU) 2016/679, BDSG |
| DORA | 8 von 18 | 11 | VO (EU) 2022/2554, DelVO (EU) 2025/301 |
| CRA | 23 von 24 | 23 | VO (EU) 2024/2847 |
| NIST CSF 2.0 | 0 von 12 | 6 | NIST CSWP 29 |
| OWASP ASVS | 1 von 12 | 1 | ASVS 5.0.0 (CSV des Projekts) |
| IT-Grundschutz | 22 von 30 | 6 | Kompendium Edition 2023, BSI-Standards 200-1, 200-3 |
| C5 | 1 von 18 | 0 | C5:2026, Auswertungsleitfaden |

### Die wichtigsten Befunde

- **NIS2 `ih3`:** Es standen „drei gesetzliche Meldestufen“ mit „Abschlussbericht (1 Monat)“. § 32 Abs. 1 BSIG nennt frühe Erstmeldung (24 Stunden), Meldung (72 Stunden), Zwischenmeldung auf Ersuchen des Bundesamtes und Abschlussmeldung spätestens einen Monat nach der Meldung. `ih2`: Die E-Mail-Adresse einer Meldestelle war nicht belegt und ist gestrichen. `ch3`, `ea3`: § 38 BSIG verlangt Umsetzen und Überwachen (Abs. 1) und Schulungen (Abs. 3), nicht „genehmigen“.
- **KRITIS:** Für Betreiber kritischer Anlagen verweist § 33 Abs. 2 BSIG auf die Registrierung nach § 8 KRITIS-Dachgesetz; `bsi1`–`bsi3` nennen das jetzt. Unbelegt und gestrichen: „Test-Meldevorgang über das BSI-Webportal“, „Teilnahme an Lagebildern“, „anerkannte Prüfstellen (BSI-Portal)“, „BSI-Kritisverordnungen“, „BSI SiSyPHuS-Richtlinien“ für Linux-Server. Wo Einzelmaßnahmen „gemäß § 30 Abs. 1“ zugeschrieben waren, steht jetzt die passende Nummer des § 30 Abs. 2 oder keine Zuschreibung. § 32 ist die Meldepflicht, nicht die Vorfallbewältigung. `au3`: Angriffserkennung ist Pflicht nach § 31 Abs. 2, nicht nach § 39.
- **DSGVO:** Sieben Fundstellen nannten §§ aus Teil 3 des BDSG (§§ 62, 64, 65, 67, 70, 71, 78–80). Teil 3 gilt nach § 45 BDSG nur für Behörden der Strafverfolgung und Gefahrenabwehr; die Angaben sind gestrichen. Im Text berichtigt unter anderem: Frist „unverzüglich und möglichst binnen 72 Stunden“ (`dv1`), Schwelle des § 38 Abs. 1 BDSG (`dsb1`), Angemessenheitsbeschluss ist Art. 45 und keine Garantie nach Art. 46 (`dt2`), Verschlüsselung lässt nur die Benachrichtigung der Betroffenen entfallen, nicht die Meldung (`tom2`), Art. 30 Abs. 4 regelt die Vorlage an die Behörde, nicht die Aktualisierung (`vv3`). Gestrichen: „in Deutschland nicht veröffentlicht“ (`dsfa2`).
- **DORA:** Erstmeldung „binnen 4h“ ist jetzt mit beiden Fristen der DelVO (EU) 2025/301 angegeben. TLPT trifft nur die von der Behörde ermittelten Unternehmen (Art. 26 Abs. 8). TLP steht nicht in DORA. Der Informationsaustausch nach Art. 45 ist freiwillig. Falsche Fundstellen: Art. 23, Art. 24 Abs. 6, Art. 45 Abs. 3–4 (den Absatz 4 gibt es nicht), Art. 29 für Ausstiegsstrategien (richtig Art. 28 Abs. 8).
- **CRA:** Die Fundstellenfelder folgten der Nummerierung des Entwurfs (Art. 10, 11, 24–28) und sind auf die verkündete Fassung umgestellt (Art. 13, 14, 28, 30–32). Im Text berichtigt unter anderem: Der CRA schreibt weder „keine Standardpasswörter“ noch security.txt noch VEX vor; die SBOM gehört zur technischen Dokumentation und muss nicht mitgeliefert werden; Fristen des Art. 14 Abs. 2; Unterstützungszeitraum mindestens fünf Jahre (Art. 13 Abs. 8). Unbelegt und gestrichen: „Vorlage … (BSI oder EU-Kommission)“, „Registrieren Sie sich im ENISA-Meldesystem“, „CSIRT (BSI)“, „CE-Logo herunterladen“.
- **NIST CSF:** Alle zitierten Unterkategorien gibt es. Bei fünf Empfehlungen passten sie nicht zum Text (zum Beispiel PR.DS-01 bei Awareness, DE.CM-02 bei System-Monitoring) und sind ersetzt.
- **OWASP ASVS `au1`:** „NIST-konform, Mindestlänge 12 Zeichen“ war nicht belegt. ASVS V6.2.1 verlangt 8 Zeichen und empfiehlt 15.
- **IT-Grundschutz:** Alle zitierten Bausteine gibt es. APP.1.1.A1 ist entfallen (jetzt A2). SPS stehen in IND.2.2, nicht in IND.2.1. Bei 16 Empfehlungen war eine Maßnahmenliste dem Baustein zugeschrieben („nach Baustein X: …“); eine Stichwortsuche im Bausteintext fand mehrere Punkte nicht, die Listen stehen jetzt als Beispiele. Fünf Sätze „Der Baustein fordert …“ geben jetzt den Wortlaut der Basis-Anforderung wieder.
- **C5:** Alle 33 zitierten Kriterien gibt es in C5:2026 und passen dem Titel nach. Die Texte schreiben dem Katalog nichts zu. Geändert ist nur `dev2` (de): „Wirtschaftsprüfer“ war nicht belegt, jetzt „unabhängiger Prüfer“.

### Checks

`npx tsc --noEmit -p .` ohne Ausgabe, `npx vitest run` 134 bestanden. Im Browser nach Neustart des Dev-Servers: KRITIS-Ergebnisseite deutsch und englisch mit Testantworten geladen, neue Texte sichtbar, alte nicht, kein `MISSING_MESSAGE`.

**Nicht geprüft:** die nicht angezeigten Felder `rtaReference`, `dsbReference`, `standardReference`, `owaspReference`; die Aussagen zu Standardvertragsklauseln und Einzelfallprüfung (`dt2`, `dt3`) gegen EDSA-Empfehlungen 01/2020 und Beschluss (EU) 2021/914; BSI-Standard 200-4 und TR-02102 inhaltlich (nur ihre Existenz); die Grundschutz-Beispiellisten Punkt für Punkt; die C5-Kriterien im Volltext (nur ID und Titel); Zahlen des Tools in „Erster Schritt“ (zum Beispiel „halbjährlich“, „Top 5“); Ergebnisseiten der anderen acht Regelwerke im Browser. Die Empfehlungen zu ISO 27001, ISO 22301, PCI DSS, CIS und SOC 2 bleiben ungeprüft, weil die Normtexte fehlen.

**Nachgeholt am 30.12.2026:** nicht angezeigte Felder, `dt2`/`dt3`, Grundschutz-Listen, C5 im Volltext und die Ergebnisseiten – siehe `2026-12-30-nachpruefung-empfehlungen.md`.

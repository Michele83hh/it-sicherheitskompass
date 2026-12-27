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

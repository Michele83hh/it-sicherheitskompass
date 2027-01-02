# Entscheidungen vom 2.1.2027 (von der KI getroffen)

Auftrag des Nutzers am 2.1.2027: „entscheide du nach gründlicher recherche zusätzliche validierung und dann nach bestem wissen und gewissen“. Die Entscheidungen sind KI-Entscheidungen mit Beleg; jede lässt sich zurücknehmen. Quellen am 2.1.2027 abgerufen, soweit nicht anders genannt.

## 1. Die gekennzeichneten NIS2-Fragen bleiben in der Wertung

**Entscheidung:** `ea-q5`, `cr-q5`, `mc-q4` (und `sc-q4`, ebenfalls gekennzeichnet) gehen weiter in den Wert ein. Keine Änderung.

**Begründung:**
- Der Wert ist ein Reifegrad, kein Rechtsurteil. Die Ergebnisseite sagt das selbst („Ein hoher Score bedeutet nicht automatisch volle Compliance“). Auch Stufe 3 jeder anderen Frage beschreibt mehr als das gesetzliche Minimum. Nur diese Fragen herauszunehmen wäre uneinheitlich.
- Gemessen: NIS2 hat 10 Bereiche mit je 5 Fragen, gleich gewichtet. Eine Frage bewegt den Gesamtwert um höchstens 2 Prozentpunkte. Alle vier stehen in der Vertiefung; wer nur die 30 Kernfragen beantwortet, ist nicht betroffen.
- Art. 21 Abs. 1 NIS2-Richtlinie verlangt Maßnahmen nach dem Stand der Technik; Abs. 2 ist eine Mindestliste („zumindest“). Die Maßnahmen können im Einzelfall geboten sein (Protokoll vom 14.11.2026, Abschnitt 3.4).
- Der Hinweis „Im Regelwerk nicht ausdrücklich verlangt – gute Praxis.“ steht an jeder der Fragen.
- Herausnehmen hieße, die Wertung an sieben Aufrufstellen (Ergebnisseite, PDF, Excel, Dashboard, Säulen) zu ändern.

## 2. Die 3-2-1-Regel bleibt, aber nicht als Normzitat

**Entscheidung:** Die Regel bleibt auf den Wissensseiten und in Empfehlungen als Faustregel stehen. Geändert sind fünf Stellen, die sie einer Norm zuschrieben oder mehr versprachen, als belegt ist.

**Belege:**
- US-CERT/CISA, „Data Backup Options“ (cisa.gov): „follow the 3-2-1 rule“ – 3 Kopien, 2 verschiedene Medientypen, 1 Kopie außer Haus.
- IT-Grundschutz-Kompendium Edition 2023: Die Zeichenfolge „3-2-1“ kommt im ganzen Kompendium nicht als Backup-Regel vor. CON.3 verlangt, Speichermedien „räumlich getrennt von den gesicherten IT-Systemen“ aufzubewahren, und beschreibt in 2.10, dass viele Ransomware-Varianten nach Netzlaufwerken mit Schreibzugriff suchen.

| Stelle | Vorher | Jetzt |
|---|---|---|
| Mythen & Fakten, Mythos 8 | „Die 3-2-1-Regel ist Minimum.“, Quelle nur CON.3 | Regel als Faustregel mit Quelle US-CERT; Aussagen zu Ransomware und getrennter Aufbewahrung am Wortlaut von CON.3 |
| Säule 3, Nutzen | „macht Sie immun gegen Ransomware-Erpressung … Cyber-Versicherungen fordern diese Strategie als Mindeststandard“ | Nur noch: Eine externe, vom Netz getrennte Kopie bleibt erhalten; der Restore-Test zeigt, ob die Wiederherstellung funktioniert |
| Säule 3, Szenario | „verhindert genau dieses Szenario“ | „setzt genau hier an“ |
| IT-Grundschutz `conQ2`, Stufe 3 | „nach CON.3 mit … 3-2-1-Regel“ | mehrere Kopien, verschiedene Medien, räumlich getrennt; 3-2-1 als Beispiel mit dem Zusatz, dass sie nicht aus CON.3 stammt |
| Awareness-Quiz, Frage 8 | „Täglich für geschäftskritische Daten, wöchentlich als Minimum“ als Teil der Regel | Häufigkeit richtet sich nach dem verkraftbaren Datenverlust; die Regel getrennt genannt |

Nicht geändert: SOC 2 `avlQ2`, `avl1` und die übrigen Wissensseiten nennen die Regel, ohne sie einer Norm zuzuschreiben. Die Seite zur Cyber-Versicherung ist nicht geprüft.

## 3. `cis-vm-q3` und `nist-pr-q3` werden nicht geteilt

**Entscheidung:** Keine neuen Fragen. `nist-pr-q3` ist auf den Gegenstand ihrer Fundstelle zugeschnitten; `cis-vm-q3` hat einen Auswahlhinweis.

**Begründung:**
- `nist-pr-q3` steht unter PR.DS-01, -02, -10. NIST CSF 2.0 (nist.gov, abgerufen 27.12.2026): PR.DS schützt „data-at-rest“, „data-in-transit“ und „data-in-use“. Endgeräteschutz gehört nicht zu PR.DS, sondern zu Platform Security (PR.PS). Die Frage fragt jetzt nur noch nach dem Schutz der Daten; Titel, Hilfetext und alle vier Stufen sind neu. Der Endgeräteschutz entfällt an dieser Stelle. NIST CSF bleibt bei drei Fragen je Funktion.
- `cis-vm-q3` fasst CIS Control 9 und 10 zusammen (Titel auf cisecurity.org geprüft). Die Stufentexte führen durch beide Teile. Neu im Hilfetext: Bei unterschiedlichem Stand gilt die Stufe des schwächeren Teils. Der alte Hilfetext („E-Mail und Browser sind die häufigsten Einfallstore für Malware“) war unbelegt und ist ersetzt.
- Teilen hätte je Frage vier Stufentexte in zwei Sprachen, neue Empfehlungen und eine geänderte Zuordnung gleicher Fragen verlangt.

## 4. § 31 Abs. 3 BSIG bekommt keine eigene Frage

**Entscheidung:** Keine bewertete Frage. Im Hilfetext von KRITIS `rm-q3` steht jetzt ein Hinweis auf die Pflicht.

**Begründung:** Nach § 31 Abs. 3 BSIG (gesetze-im-internet.de) greift die Übermittlung „nicht früher als zwölf Monate nach der Veröffentlichung der Anforderungen gemäß Absatz 6“; nach Abs. 6 legt das BSI die Anforderungen fest und veröffentlicht sie. Solange sie fehlen, kann niemand die Pflicht erfüllen; eine Stufe ließe sich nicht wählen. Eine Suche auf bsi.bund.de am 2.1.2027 fand kein Dokument mit Anforderungen an Anbindung und Ausleitung nach § 31 Abs. 6; das ist ein Suchergebnis, kein Nachweis, dass es keines gibt. Sobald sie vorliegen: Frage ergänzen.

## 5. Gemeinsamer Fragenkern: Weg B verworfen, Weg A zurückgestellt

**Entscheidung:** Es bleibt beim heutigen Vorschlag je Frage. Kein Kern aus 49 Fragen (Weg B), vorerst kein Knopf „alle Vorschläge übernehmen“ (Weg A).

**Begründung:**
- Weg B: Die Stufen der Regelwerke bedeuten nicht dasselbe; von 49 Themen sind nur 4 als „exact“ eingestuft, 44 als „high“, 1 als „approximate“. Die Abdeckung schwankt (CIS 16 von 18, DSGVO 4 von 50, CRA 1 von 24). Dazu 49 neue Fragen mit eigenen Stufentexten.
- Weg A: Ein Sammelknopf überträgt viele Antworten auf einmal und vervielfacht Fehler der KI-erstellten Zuordnung. Es gibt keine Daten, dass Anwender mehrere Regelwerke bearbeiten. Anlass zur erneuten Prüfung: Die 49 Themen sind vom Nutzer gegengelesen, oder es gibt Hinweise auf Nutzung mehrerer Regelwerke.

## 6. Design: Ansatz C, beginnend mit der Startseite

**Entscheidung:** Seite für Seite, zuerst die Startseite. Nicht begonnen.

**Begründung:** Die App hat 57 Seiten. Ansatz B (alle Seiten plus neue Start- und Über-mich-Seite) ist der größte Umbau in einem Schritt; Ansatz A endet nach der Startseite. C beginnt wie A und lässt den Rest offen. Eine Über-mich-Seite braucht Angaben des Nutzers; die KI-erstellten Inhalte dürfen nicht als seine Expertise erscheinen. Vor der Umsetzung stehen Design-Dokument und Plan.

## Nicht entschieden

- PCI DSS `ac-q2` (Req. 7.2 oder 7.3): Der Normtext liegt nicht vor.
- Ausrichtung auf ISO-27001-Audits (TODO Abschnitt 3): Zielgruppe und Umfang sind Sache des Nutzers.
- Auswahl der 21 „trifft nicht zu“-Fragen: nicht neu geprüft.

## Checks

`npx tsc --noEmit -p .` ohne Ausgabe, `npx vitest run` 134 bestanden. Im Browser nach Neustart des Dev-Servers: Mythen & Fakten, Mythos 8 zeigt den neuen Text und die neue Quelle. NIST CSF, Gap-Analyse, Bereich Protect: neuer Titel und neue Stufe 0 von `nist-pr-q3` sichtbar, „Endpoint-Protection“ nicht mehr; Testdaten entfernt. Nachtrag: Säule-3-Seite (Nutzen, Szenario), Hilfetexte von `cis-vm-q3` und `rm-q3` und Stufe 3 von `con-q2` in Deutsch und Englisch sichtbar, alte Fassungen nicht; `nist-pr-q3` auch englisch (Titel, Hilfetext, Stufe 3); kein `MISSING_MESSAGE`; Testdaten entfernt. Nachgeholt am lokalen Produktions-Build: Quizfrage 8 zeigt die neue Erklärung, die englische Seite „Mythen & Fakten“ den neuen Text mit Quelle US-CERT.

# Neue Startseite – Design (2.1.2027)

Stand: Entwurf, vom Nutzer noch nicht freigegeben. Grundlage ist der lokale Prototyp `public/prototyp/hell.html` (nicht im Repo).

## Warum

Die Ausrichtung des Projekts ist „Sichtbarkeit zuerst, Beratungsangebot später“. Die heutige Startseite sagt nicht, wer das Projekt macht und warum, und ihr Einstieg („IT-Sicherheitskompass für KMU“) nennt keinen Nutzen. Die neue Seite soll einem Besucher in wenigen Sekunden sagen, was er bekommt, und das Projekt ehrlich als KI-gestütztes Projekt eines Quereinsteigers zeigen.

## Ziele

- Einstieg als Frage des Besuchers: „Welche IT-Sicherheitsregeln gelten für Ihren Betrieb?“
- Ein Hauptknopf, der in den vorhandenen Navigator führt (`/navigator`), ein Nebenknopf zu den 15 Regelwerken (Sprung zum Abschnitt auf der Seite).
- Abschnitt „Über das Projekt“ mit kurzem Text in Ich-Form.
- Deutsch und Englisch, wie bisher über `platform.hub` in `src/messages/{de,en}.json`.

## Nicht-Ziele

- Keine Sofort-Einschätzung („Kurz eingeschätzt“ im Prototyp). Ihre Aussagen je Branche und Größe sind ungeprüft; der Navigator leistet dasselbe. Entscheidung des Nutzers vom 2.1.2027.
- Keine Änderung an den übrigen 56 Seiten, an der gemeinsamen Kopfzeile oder an der Fußzeile. Die Kopfzeile des Prototyps („Check · Regelwerke · Wissen · Über das Projekt“) wird nicht übernommen. (Festlegung der KI: Ansatz C heißt Seite für Seite.)
- Keine eigene Über-mich-Seite.
- Kein dunkles Design.

## Was die Seite nicht tun darf

- Den Kompass als Nachweis der Fachkompetenz des Nutzers darstellen. Die Inhalte sind KI-generiert. Der Satz dazu steht sichtbar im Abschnitt „Über das Projekt“.
- Beraterstimme („wir beraten“, Kundenanfragen). Ich-Form aus Projektsicht.
- Aussagen treffen, die nicht belegt sind: keine Zahlen zu Nutzern, keine Versprechen zur Rechtssicherheit.
- Prüfungen oder Abschlüsse nennen, die der Nutzer nicht bestätigt hat.

## Ansätze

| Ansatz | Was | Nachteil | Gewählt |
|---|---|---|---|
| Heller Prototyp ohne Sofort-Einschätzung | Einstieg, Ablauf, Regelwerke, Über das Projekt | Der auffälligste Teil des Prototyps fehlt | ja (Nutzer, 2.1.2027) |
| Heller Prototyp mit Sofort-Einschätzung | zusätzlich 5 Branchen × 3 Größen × 5 Regelwerke | 75 Aussagen, jede an der Quelle zu prüfen; doppelt zum Navigator | nein |
| Dunkler Prototyp | dunkle Startseite | Die übrigen 56 Seiten sind hell; Bruch beim ersten Klick | nein |

## Aufbau der Seite

1. **Einstieg.** Überschrift „Welche IT-Sicherheitsregeln gelten für Ihren Betrieb?“. Darunter: „NIS2, DSGVO, ISO 27001, TISAX und elf weitere Regelwerke, übersetzt in konkrete Fragen. Sie sehen, was fehlt und womit Sie anfangen.“ (Der Prototyp sagt zusätzlich „was Pflicht ist“; das entfällt, weil der Check keine Rechtsberatung ist.) Knöpfe: „Vollständigen Check starten“ → `/navigator`; „Alle 15 Regelwerke ansehen“ → Abschnitt 3. Darunter drei Hinweise: „Kostenlos und ohne Anmeldung“, „Anonym, Daten bleiben im Browser“, Rechtsstand. Die Zahl 15 kommt aus der Regelwerksliste, nicht fest aus dem Text.
2. **Ablauf.** Drei Schritte wie im Prototyp: Betroffenheit klären, Lücken finden, Maßnahmen planen. Der Satz „Ergebnis als PDF mitnehmen“ bleibt nur, wenn er für jeden Schritt stimmt; sonst auf das Ergebnis der Gap-Analyse beschränken.
3. **Regelwerke.** Die 15 Kacheln wie heute (Name, Zahl der Prüffragen, Verweis), im neuen Stil.
4. **Über das Projekt.** Text des Prototyps („Aus einem Hobby wurde eine Berufung“), einschließlich des Satzes „Gebaut ist der Kompass mit KI-Unterstützung; die Inhalte werden gegen Gesetzestexte und Normen geprüft.“ Stationen: nur „Spedition und Logistik, rund 20 Jahre Berufserfahrung“. Die Zeilen zu IT-Grundschutz-Praktiker und ISO-27001-Auditor kommen erst hinein, wenn der Nutzer ihren Stand bestätigt. Ohne Foto wird der Abschnitt ohne Bild gebaut; ein Platzhalter erscheint nicht.

Der bisherige Block „Ein Projekt von …“ am Seitenende geht in Abschnitt 4 auf.

## Gestaltung

Aus dem Prototyp: Farben `--ink #12233f`, `--signal #1f5bd8`, `--mist #eef2f7`, `--line #d7dee8`, `--slate #5a6b85`; Überschriften in „Schibsted Grotesk“, Fließtext in „Public Sans“; Radien 6 px und 14 px. Die Schriften werden über `next/font` eingebunden, damit der Browser des Besuchers keine Verbindung zu einem Schriftanbieter aufbaut. Farben und Schriften gelten nur auf der Startseite; globale Vorgaben bleiben unangetastet, damit die übrigen Seiten gleich aussehen.

## Offen, nur vom Nutzer zu klären

- Ausgang der Prüfung zum IT-Grundschutz-Praktiker und Stand der Auditor-Ausbildung.
- Foto.
- Ob der Text „Über das Projekt“ so stimmt (Berufsjahre, Wortwahl „Berufung“).
- Der Name im Prototyp ist mit Bindestrich geschrieben („André-Michele“), auf der heutigen Seite ohne. Die heutige Schreibweise bleibt, bis der Nutzer anderes sagt.

## Dem Umsetzenden überlassen

Aufteilung in Komponenten, Abstände und Umbrüche auf kleinen Bildschirmen, englische Fassung der Texte, Angabe des Rechtsstands (eine Stelle, kein Datum fest im Fließtext).

## Prüfung

`npx tsc --noEmit -p .`, `npx vitest run`, danach `/de` und `/en` im Browser: kein `MISSING_MESSAGE`, beide Knöpfe führen ans Ziel, Seite bei 375 px Breite lesbar, eine andere Seite (z. B. `/de/wissen`) sieht aus wie vorher.

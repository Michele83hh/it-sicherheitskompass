# Neue Startseite – Umsetzungsplan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Die Startseite (`/de`, `/en`) nach dem hellen Prototyp neu bauen: Einstieg als Frage, Ablauf in drei Schritten, 15 Regelwerke, Abschnitt „Über das Projekt“.

**Architecture:** Nur `src/app/[locale]/page.tsx` und die Texte unter `platform.hub` ändern sich. Farben und Schriften des Prototyps hängen an einem Wrapper-Element dieser Seite (CSS-Variablen und `next/font`-Variablen), nicht an globalen Vorgaben. Kopf- und Fußzeile bleiben.

**Tech Stack:** Next.js 16.3, next-intl 4, Tailwind 4, vitest.

**Spec:** `docs/superpowers/specs/2027-01-02-startseite-design.md`. Vorlage für Maße und Farben: `public/prototyp/hell.html` (nur lokal, wird nicht committet).

## Global Constraints

- Keine Sofort-Einschätzung, kein dunkles Design, keine eigene Über-mich-Seite.
- Keine Änderung an anderen Seiten, an `src/components/layout/*` oder an globalem CSS.
- `platform.hub.hero.title` und `platform.hub.hero.subtitle` bleiben unverändert: Drei Layouts nutzen sie als Seitentitel und Beschreibung.
- Der Rechtsstand kommt aus dem vorhandenen Schlüssel `footer.legalDate`; kein neues Datum im Text (`src/lib/rechtsstand.test.ts` prüft die Stellen).
- Die Zahl der Regelwerke kommt aus der Liste (`regulations.length`), nicht fest aus dem Text.
- Texte in Ich-Form, ohne Beraterstimme. Keine Zeile zu IT-Grundschutz-Praktiker oder ISO-27001-Auditor. Kein Foto, kein Platzhalter dafür.
- Farben: `--ink #12233f`, `--signal #1f5bd8`, `--signal-dark #1747ad`, `--mist #eef2f7`, `--line #d7dee8`, `--slate #5a6b85`. Radien 6 px und 14 px. Überschriften „Schibsted Grotesk“ (Gewicht 650), Fließtext „Public Sans“, beide über `next/font/google` (wird beim Build lokal abgelegt).
- Nach Massenänderungen an `src/messages/*.json` per Skript den Dev-Server neu starten.
- Commit mit `git add -A -- src docs`; `public/prototyp/` bleibt unversioniert.

## Review Focus

- **Schmaler Bildschirm (375 px):** Überschrift und Knöpfe brechen um, nichts läuft seitlich heraus. Geprüft in Task 3.
- **Englische Fassung:** Jeder neue Schlüssel existiert in `en.json`; kein `MISSING_MESSAGE`. Test in Task 1, Browser in Task 3.
- **Andere Seiten:** `/de/wissen` und `/de/nis2` sehen aus wie vorher (Schrift, Farben). Geprüft in Task 3.
- **Seitentitel im Browser-Tab:** bleibt „IT-Sicherheitskompass für KMU“. Test in Task 1.
- **Tastatur:** Beide Knöpfe und alle Kacheln sind mit Tab erreichbar und zeigen einen sichtbaren Fokus. Geprüft in Task 3.

---

### Task 1: Texte und Test

**Files:**
- Modify: `src/messages/de.json`, `src/messages/en.json` (Objekt `platform.hub`)
- Test (neu): `src/lib/startseite-texte.test.ts`

**Interfaces:**
- Produces: Schlüssel unter `platform.hub`: `hero.heading`, `hero.lead`, `hero.ctaPrimary`, `hero.ctaSecondary` (Parameter `count`), `facts.free`, `facts.anonymous`, `steps.title`, `steps.intro`, `steps.s1|s2|s3.title|desc`, `about.title`, `about.p1`, `about.p2`, `about.p3`, `about.cvTitle`, `about.cvDesc`. Unverändert weiter genutzt: `hero.title`, `hero.subtitle`, `directAccessTitle`, `regulationQuestions`.

- [ ] **Step 1: Test schreiben**

```ts
import { describe, it, expect } from 'vitest';
import de from '../messages/de.json';
import en from '../messages/en.json';

const KEYS = ['hero.heading','hero.lead','hero.ctaPrimary','hero.ctaSecondary','facts.free','facts.anonymous',
  'steps.title','steps.intro','steps.s1.title','steps.s1.desc','steps.s2.title','steps.s2.desc','steps.s3.title','steps.s3.desc',
  'about.title','about.p1','about.p2','about.p3','about.cvTitle','about.cvDesc'];
const get = (o: unknown, k: string) => k.split('.').reduce<any>((x, p) => x?.[p], o);

describe('Texte der Startseite', () => {
  it.each([['de', de], ['en', en]])('alle Schlüssel vorhanden (%s)', (_l, m) => {
    for (const k of KEYS) expect(get(m.platform.hub, k), k).toEqual(expect.any(String));
  });
  it('Seitentitel bleibt', () => {
    expect(de.platform.hub.hero.title).toBe('IT-Sicherheitskompass für KMU');
  });
  it('Einstieg verspricht keine Rechtsauskunft', () => {
    expect(de.platform.hub.hero.lead).not.toMatch(/Pflicht/);
  });
  it('KI-Hinweis steht im Abschnitt Über das Projekt', () => {
    expect(de.platform.hub.about.p3).toContain('KI-Unterstützung');
    expect(en.platform.hub.about.p3).toMatch(/AI/);
  });
  it('nennt keine unbestätigten Abschlüsse und kein festes Datum', () => {
    const s = JSON.stringify([de.platform.hub.about, en.platform.hub.about, de.platform.hub.hero, en.platform.hub.hero]);
    expect(s).not.toMatch(/Praktiker|Auditor|TÜV|20\d\d/);
  });
  it('Zahl der Regelwerke ist ein Parameter', () => {
    expect(de.platform.hub.hero.ctaSecondary).toContain('{count}');
    expect(en.platform.hub.hero.ctaSecondary).toContain('{count}');
  });
});
```

- [ ] **Step 2: Test laufen lassen, er schlägt fehl**

Run: `npx vitest run src/lib/startseite-texte.test.ts` — Expected: FAIL (Schlüssel fehlen).

- [ ] **Step 3: Texte eintragen** (in `platform.hub`, bestehende Schlüssel `hero.title`, `hero.subtitle`, `directAccessTitle`, `regulationQuestions` stehen lassen)

Deutsch:

| Schlüssel | Text |
|---|---|
| `hero.heading` | Welche IT-Sicherheitsregeln gelten für Ihren Betrieb? |
| `hero.lead` | NIS2, DSGVO, ISO 27001, TISAX und elf weitere Regelwerke, übersetzt in konkrete Fragen. Sie sehen, was fehlt und womit Sie anfangen. |
| `hero.ctaPrimary` | Vollständigen Check starten |
| `hero.ctaSecondary` | Alle {count} Regelwerke ansehen |
| `facts.free` | Kostenlos und ohne Anmeldung |
| `facts.anonymous` | Anonym, Daten bleiben im Browser |
| `steps.title` | Vom ersten Überblick zum Maßnahmenplan |
| `steps.intro` | Der Check läuft in drei Schritten. Sie können nach jedem Schritt aufhören. |
| `steps.s1.title` / `desc` | Betroffenheit klären / Vier Fragen zu Branche und Größe. Danach wissen Sie, welche Regelwerke für Sie in Frage kommen. |
| `steps.s2.title` / `desc` | Lücken finden / Je Regelwerk beantworten Sie Fragen mit vier Reifegraden. Die Fragen nennen ihre Fundstelle im Gesetz oder in der Norm. |
| `steps.s3.title` / `desc` | Maßnahmen planen / Sie erhalten eine Liste nach Priorität, mit Aufwand und erstem Schritt. |
| `about.title` | Aus einem Hobby wurde eine Berufung |
| `about.p1` | Ich bin André Michele Joannou. Rund 20 Jahre habe ich in Spedition und Logistik gearbeitet. Dort kommen Anforderungen zur IT-Sicherheit meist als Fragebogen an: ohne Erklärung, mit Frist. |
| `about.p2` | Der Kompass begann als Hobby. Ich wollte verstehen, was NIS2 und Co. für solche Betriebe bedeuten. Aus dem Hobby wurde ein Projekt mit 15 Regelwerken, aus dem Projekt Neugier darauf, wie Informationssicherheit wirklich funktioniert. Und aus der Neugier eine Berufung: Ich wechsle in die Informationssicherheit. |
| `about.p3` | Gebaut ist der Kompass mit KI-Unterstützung; die Inhalte werden gegen Gesetzestexte und Normen geprüft. |
| `about.cvTitle` / `cvDesc` | Spedition und Logistik / rund 20 Jahre Berufserfahrung |

Hinweis zu `hero.lead`: „elf weitere“ ist 15 minus die vier genannten; ändert sich die Zahl der Regelwerke, fällt das nicht von selbst auf. `about.p2` nennt „15 Regelwerken“ ebenfalls fest.

Englisch: sinngleich übersetzen, gleiche Schlüssel, „Sie“ als „you“, `about.p3`: „The compass is built with AI support; its content is checked against the texts of the laws and standards.“

Danach ungenutzte Schlüssel löschen, aber erst nach Task 2 (siehe dort Step 4).

- [ ] **Step 4: Test läuft durch**

Run: `npx vitest run` — Expected: alle bestanden (bisher 134, jetzt mehr).

- [ ] **Step 5: Commit**

```bash
git add -A -- src && git commit -m "feat: Texte der neuen Startseite (de, en) mit Test"
```

### Task 2: Seite umbauen

**Files:**
- Modify: `src/app/[locale]/page.tsx` (ganz neu gefasst; `REG_ICON_MAP`, `REG_STYLE`, `REG_ORDER` und die Ermittlung von `regulations` bleiben)

**Interfaces:**
- Consumes: die Schlüssel aus Task 1; `footer.legalDate` über `useTranslations('footer')`.

- [ ] **Step 1: Schriften und Wrapper.** In `page.tsx` auf Modulebene `Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-display' })` und `Public_Sans({ subsets: ['latin'], variable: '--font-body' })` aus `next/font/google`. Das äußere `<div>` der Seite bekommt beide `variable`-Klassen, `style` mit den sechs Farbvariablen aus den Global Constraints und `font-family: var(--font-body)`. Überschriften nutzen `var(--font-display)`, Gewicht 650.

- [ ] **Step 2: Vier Abschnitte in dieser Reihenfolge**, Inhaltsbreite 1160 px, Seitenrand 24 px, Abschnitte durch eine Linie in `--line` getrennt:
  1. Einstieg, linksbündig: `<h1>` `hero.heading` (Größe `clamp(36px,5.2vw,60px)`, Zeilenhöhe 1.04, höchstens 15 Zeichen breit je Zeile), `hero.lead` in `--slate`, zwei Knöpfe (48 px hoch, Radius 6 px): primär in `--signal` als `Link` auf `/navigator`; sekundär mit Rahmen als `<a href="#regelwerke">` mit `hero.ctaSecondary` und `count: regulations.length`. Darunter eine Zeile: `facts.free`, `facts.anonymous`, `footer.legalDate`.
  2. Ablauf: `<h2>` `steps.title`, `steps.intro`, geordnete Liste `<ol>` mit drei Einträgen (oben 2 px Linie in `--ink`, Nummer in `--signal`, `<h3>` Titel, Text in `--slate`); drei Spalten ab 900 px, darunter eine.
  3. Regelwerke: `<section id="regelwerke">`, `<h2>` `directAccessTitle`, die 15 Kacheln wie bisher (gleiche Links, Symbole, `regulationQuestions`), Rahmen in `--line`, Radius 6 px.
  4. Über das Projekt: `<section id="ueber">`, `<h2>` `about.title`, drei Absätze `about.p1–p3` (höchstens 62 Zeichen breit), darunter `<dl>` mit einem Eintrag `about.cvTitle` / `about.cvDesc`. Einspaltig, kein Bild.
  Der alte Block „Ein Projekt von …“ entfällt.

- [ ] **Step 3: Fokus.** Links und Knöpfe zeigen bei Tastaturfokus einen 3 px breiten Rand in `--signal` (`focus-visible`).

- [ ] **Step 4: Ungenutzte Texte löschen.** In beiden Sprachdateien unter `platform.hub` entfernen: `hero.cta`, `hero.frameworkBasis`, `trustBar`, `howItWorks`, `showAllRegulations`, `startCheck`, `identity` — jeweils nur, wenn `grep -rn "<schlüssel>" src --include=*.ts --include=*.tsx` keinen Treffer außerhalb der alten `page.tsx` mehr hat.

- [ ] **Step 5: Prüfen**

Run: `npx tsc --noEmit -p .` — Expected: keine Ausgabe. Run: `npx vitest run` — Expected: alle bestanden.

- [ ] **Step 6: Commit**

```bash
git add -A -- src && git commit -m "feat: Startseite nach hellem Prototyp neu gebaut"
```

### Task 3: Gegenprobe im Browser und Unterlagen

**Files:**
- Modify: `docs/todo/naechste-session.md`

- [ ] **Step 1:** Dev-Server neu starten, `/de` und `/en` laden. Erwartet: kein `MISSING_MESSAGE`; Überschrift, beide Knöpfe, drei Schritte, 15 Kacheln, Abschnitt „Über das Projekt“ mit KI-Satz sichtbar; Tab-Titel unverändert.
- [ ] **Step 2:** Primärknopf führt auf `/navigator`; Sekundärknopf springt zum Abschnitt mit den Kacheln; eine Kachel (NIS2) führt auf `/nis2`.
- [ ] **Step 3:** Breite 375 px: `document.documentElement.scrollWidth <= window.innerWidth`; Screenshot ansehen.
- [ ] **Step 4:** `/de/wissen` und `/de/nis2`: `getComputedStyle(document.body).fontFamily` enthält weiter die bisherige Schrift (Inter), nicht „Public Sans“.
- [ ] **Step 5:** Mit Tab durch die Startseite: Fokus ist an Knöpfen und Kacheln sichtbar.
- [ ] **Step 6:** In `docs/todo/naechste-session.md` eintragen: Startseite umgesetzt; offen beim Nutzer: Prüfungsergebnis, Foto, Text „Über das Projekt“ gegenlesen, Schreibweise des Namens. Commit:

```bash
git add -A -- docs && git commit -m "docs: Startseite umgesetzt, offene Angaben des Nutzers vermerkt"
```

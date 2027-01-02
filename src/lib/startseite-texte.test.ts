import { describe, it, expect } from 'vitest';
import de from '../messages/de.json';
import en from '../messages/en.json';

const KEYS = ['hero.heading','hero.lead','hero.ctaPrimary','hero.ctaSecondary','facts.free','facts.anonymous',
  'steps.title','steps.intro','steps.s1.title','steps.s1.desc','steps.s2.title','steps.s2.desc','steps.s3.title','steps.s3.desc',
  'about.title','about.p1','about.p2','about.p3','about.cvTitle','about.cvDesc'];
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const get = (o: unknown, k: string) => k.split('.').reduce<any>((x, p) => x?.[p], o);
const hub = (m: unknown) => get(m, 'platform.hub');

describe('Texte der Startseite', () => {
  it.each([['de', de], ['en', en]])('alle Schlüssel vorhanden (%s)', (_l, m) => {
    for (const k of KEYS) expect(get(hub(m), k), k).toEqual(expect.any(String));
  });
  it('Seitentitel bleibt', () => {
    expect(hub(de).hero.title).toBe('IT-Sicherheitskompass für KMU');
  });
  it('Einstieg verspricht keine Rechtsauskunft', () => {
    expect(hub(de).hero.lead).not.toMatch(/Pflicht/);
  });
  it('KI-Hinweis steht im Abschnitt Über das Projekt', () => {
    expect(hub(de).about.p3).toContain('KI-Unterstützung');
    expect(hub(en).about.p3).toMatch(/AI/);
  });
  it('nennt keine unbestätigten Abschlüsse und kein festes Datum', () => {
    // Alles außer Seitentitel und Beschreibung (hero.title, hero.subtitle), die andere Seiten mitnutzen.
    const ohne = (m: unknown) => ({ ...hub(m), hero: { ...hub(m).hero, title: '', subtitle: '' } });
    const s = JSON.stringify([ohne(de), ohne(en)]);
    expect(s).not.toMatch(/Praktiker|Auditor|TÜV|20\d\d|Pflicht|mandatory/);
  });
  it('Zahl der Regelwerke ist ein Parameter', () => {
    expect(hub(de).hero.ctaSecondary).toContain('{count}');
    expect(hub(en).hero.ctaSecondary).toContain('{count}');
  });
});

import { Link } from '@/lib/i18n/routing';
import { useTranslations } from 'next-intl';
import { Schibsted_Grotesk, Public_Sans } from 'next/font/google';
import {
  ArrowRight,
  Shield,
  Lock,
  Landmark,
  Car,
  Cpu,
  BookOpen,
  Building2,
  Award,
  BadgeCheck,
  CreditCard,
  Cloud,
  ShieldCheck,
  LifeBuoy,
  Flag,
  Bug,
} from 'lucide-react';
import { getRegulation } from '@/lib/regulations/registry';
import '@/lib/regulations/init';

/* Schriften und Farben gelten nur auf dieser Seite (Design vom 2.1.2027, Ansatz C). */
const display = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-display' });
const body = Public_Sans({ subsets: ['latin'], variable: '--font-body' });

const THEME = {
  '--ink': '#12233f',
  '--signal': '#1f5bd8',
  '--signal-dark': '#1747ad',
  '--line': '#d7dee8',
  '--edge': '#7f8ca3', // Rahmen des Nebenknopfs: 3,4:1 auf Weiß
  '--slate': '#5a6b85',
  fontFamily: 'var(--font-body), system-ui, sans-serif',
} as React.CSSProperties;

const HEADING = 'font-[family-name:var(--font-display)] font-[650] text-[var(--ink)]';
const FOCUS = 'focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--signal)]';
const WRAP = 'mx-auto max-w-[1160px] px-6';

/* ─── Icon & Style Maps ─── */

const REG_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Shield, Lock, Building2, Landmark, Car, Cpu, BookOpen, Award, BadgeCheck, CreditCard, Cloud, ShieldCheck, LifeBuoy, Flag, Bug,
};

const REG_STYLE: Record<string, { text: string; bg: string }> = {
  nis2:              { text: 'text-blue-400',    bg: 'bg-blue-500/10' },
  dsgvo:             { text: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  kritis:            { text: 'text-red-400',     bg: 'bg-red-500/10' },
  dora:              { text: 'text-amber-400',   bg: 'bg-amber-500/10' },
  tisax:             { text: 'text-violet-400',  bg: 'bg-violet-500/10' },
  cra:               { text: 'text-cyan-400',    bg: 'bg-cyan-500/10' },
  'bsi-grundschutz': { text: 'text-slate-400',   bg: 'bg-slate-500/10' },
  iso27001:          { text: 'text-sky-400',     bg: 'bg-sky-500/10' },
  soc2:              { text: 'text-indigo-400',  bg: 'bg-indigo-500/10' },
  'pci-dss':         { text: 'text-orange-400',  bg: 'bg-orange-500/10' },
  c5:                { text: 'text-teal-400',    bg: 'bg-teal-500/10' },
  'cis-controls':    { text: 'text-sky-400',     bg: 'bg-sky-500/10' },
  iso22301:          { text: 'text-orange-400',  bg: 'bg-orange-500/10' },
  'nist-csf':        { text: 'text-indigo-400',  bg: 'bg-indigo-500/10' },
  'owasp-asvs':      { text: 'text-lime-400',   bg: 'bg-lime-500/10' },
};

/**
 * Sorted regulation order — grouped by category:
 * 1. Gesetzlich (EU/DE): NIS2, DSGVO, KRITIS, DORA, CRA
 * 2. Management-Frameworks: ISO 27001, BSI IT-Grundschutz, NIST CSF, ISO 22301
 * 3. Branchenstandards: TISAX, PCI DSS, SOC 2, C5
 * 4. Technische Baselines: CIS Controls, OWASP ASVS
 */
const REG_ORDER: string[] = [
  'nis2', 'dsgvo', 'kritis', 'dora', 'cra',
  'iso27001', 'bsi-grundschutz', 'nist-csf', 'iso22301',
  'tisax', 'pci-dss', 'soc2', 'c5',
  'cis-controls', 'owasp-asvs',
];

/* ─── Page ─── */

export default function HubPage() {
  const t = useTranslations('platform.hub');
  const tFooter = useTranslations('footer');
  const tReg = useTranslations();

  const regulations = REG_ORDER
    .map(id => getRegulation(id))
    .filter((r): r is NonNullable<typeof r> => r != null);

  return (
    <div className={`${display.variable} ${body.variable} bg-white text-[var(--ink)]`} style={THEME}>

      {/* Einstieg */}
      <section className={`${WRAP} pt-11 pb-16 lg:pt-[72px] lg:pb-[88px]`}>
        <h1 className={`${HEADING} max-w-[20ch] text-[clamp(36px,5.2vw,60px)] leading-[1.04] tracking-[-0.025em] hyphens-auto break-words`}>
          {t('hero.heading')}
        </h1>
        <p className="mt-5 max-w-[46ch] text-[19px] leading-relaxed text-[var(--slate)]">
          {t('hero.lead')}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/navigator"
            className={`inline-flex min-h-12 items-center rounded-[6px] bg-[var(--signal)] px-[22px] py-2 text-base font-semibold text-white hover:bg-[var(--signal-dark)] ${FOCUS}`}
          >
            {t('hero.ctaPrimary')}
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Link>
          <a
            href="#regelwerke"
            className={`inline-flex min-h-12 items-center rounded-[6px] border border-[var(--edge)] bg-white px-[22px] py-2 text-base font-semibold text-[var(--ink)] hover:border-[var(--slate)] ${FOCUS}`}
          >
            {t('hero.ctaSecondary', { count: regulations.length })}
          </a>
        </div>

        <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-2 text-[15px] text-[var(--slate)]">
          <li>{t('facts.free')}</li>
          <li>{t('facts.anonymous')}</li>
          <li>{tFooter('legalDate')}</li>
        </ul>
      </section>

      {/* Ablauf */}
      <section className="border-t border-[var(--line)]">
        <div className={`${WRAP} py-16 lg:py-[88px]`}>
          <h2 className={`${HEADING} max-w-[22ch] text-[clamp(28px,3.4vw,38px)] leading-[1.12] tracking-[-0.018em]`}>
            {t('steps.title')}
          </h2>
          <p className="mt-3.5 max-w-[60ch] text-[17px] text-[var(--slate)]">{t('steps.intro')}</p>

          <ol className="mt-11 grid gap-7 lg:grid-cols-3 lg:gap-10">
            {([1, 2, 3] as const).map((n) => (
              <li key={n} className="border-t-2 border-[var(--ink)] pt-[18px]">
                <span className="mb-2.5 block font-[family-name:var(--font-display)] text-[15px] font-[650] text-[var(--signal)]">{n}</span>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-[650] text-[var(--ink)]">{t(`steps.s${n}.title`)}</h3>
                <p className="mt-2 text-base text-[var(--slate)]">{t(`steps.s${n}.desc`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Regelwerke */}
      <section id="regelwerke" className="border-t border-[var(--line)]">
        <div className={`${WRAP} py-16 lg:py-[88px]`}>
          <h2 className={`${HEADING} text-[clamp(28px,3.4vw,38px)] leading-[1.12] tracking-[-0.018em]`}>
            {t('directAccessTitle')}
          </h2>

          <div className="mt-9 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {regulations.map((reg) => {
              const s = REG_STYLE[reg.id] || REG_STYLE.nis2;
              const Icon = REG_ICON_MAP[reg.icon] || Shield;
              return (
                <Link
                  key={reg.id}
                  // eslint-disable-next-line @typescript-eslint/no-explicit-any
                  href={`/${reg.id}` as any}
                  className={`group flex items-center gap-3 rounded-[6px] border border-[var(--line)] bg-white px-3.5 py-3 transition-colors hover:border-[var(--slate)] ${FOCUS}`}
                >
                  <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-[6px] ${s.bg}`}>
                    <Icon className={`size-[18px] ${s.text}`} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15.5px] font-semibold text-[var(--ink)]">
                      {tReg(reg.nameKey)}
                    </p>
                    <p className="text-[13px] text-[var(--slate)]">
                      {t('regulationQuestions', { count: reg.questions.length })}
                    </p>
                  </div>
                  <ArrowRight className="size-4 flex-shrink-0 text-[var(--slate)] opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Über das Projekt */}
      <section id="ueber" className="border-t border-[var(--line)]">
        <div className={`${WRAP} py-16 lg:py-[88px]`}>
          <h2 className={`${HEADING} max-w-[22ch] text-[clamp(28px,3.4vw,38px)] leading-[1.12] tracking-[-0.018em]`}>
            {t('about.title')}
          </h2>
          <div className="mt-[18px] max-w-[62ch] space-y-3.5 text-[17px] leading-[1.55]">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>{t('about.p3')}</p>
          </div>
          <dl className="mt-[26px] text-[15px]">
            <dt className="font-semibold">{t('about.cvTitle')}</dt>
            <dd className="mt-0.5 text-[var(--slate)]">{t('about.cvDesc')}</dd>
          </dl>
        </div>
      </section>
    </div>
  );
}

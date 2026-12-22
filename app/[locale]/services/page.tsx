import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Link from 'next/link'
import LetterReveal from '@/components/LetterReveal'
import AnimateIn from '@/components/AnimateIn'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  return {
    title: locale === 'de' ? 'Leistungen' : 'Services',
    description: locale === 'de'
      ? 'Websites mit Betreuung, technische Leitung für Veranstaltungen und Genehmigungsunterlagen — aus einer Hand, in Berlin.'
      : 'Websites with ongoing care, technical management for events and permit documentation — from one person, in Berlin.',
    alternates: {
      canonical: `https://www.coodaa.de/${locale}/services`,
      languages: {
        'de': 'https://www.coodaa.de/de/services',
        'en': 'https://www.coodaa.de/en/services',
      },
    },
  }
}

const KEYS = ['web', 'events', 'permits'] as const

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'services' })

  return (
    <div className="px-6 md:px-10 pt-28 pb-24 max-w-[1400px] mx-auto">
      <h1 className="display text-fg mb-8 max-md:!text-[14vw]">
        <LetterReveal text={t('heading')} delay={0.1} stagger={0.06} />
      </h1>

      <AnimateIn delay={0.5}>
        <p className="text-muted text-base md:text-xl max-w-2xl leading-relaxed mb-16">
          {t('description')}
        </p>
      </AnimateIn>

      <div className="grid gap-6 md:grid-cols-3">
        {KEYS.map((key, i) => (
          <AnimateIn key={key} delay={0.6 + i * 0.12}>
            <article className="h-full flex flex-col rounded-2xl bg-surface p-7 md:p-8">
              <span className="text-xs font-medium uppercase tracking-widest text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h2 lang={locale} className="text-2xl md:text-[1.7rem] leading-tight font-bold text-fg mt-4 mb-4 hyphens-auto break-words">{t(`${key}.title`)}</h2>
              <p className="text-fg/80 leading-relaxed mb-6">{t(`${key}.text`)}</p>
              <ul className="space-y-2 mb-8 text-sm text-fg/80">
                {(t.raw(`${key}.items`) as string[]).map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-accent" aria-hidden="true">—</span>
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-6 border-t border-fg/10">
                <p className="text-xs uppercase tracking-widest text-muted mb-1">{t('price_label')}</p>
                <p className="text-xl font-bold text-fg">{t(`${key}.price`)}</p>
                <p className="text-sm text-muted">{t(`${key}.price_note`)}</p>
              </div>
            </article>
          </AnimateIn>
        ))}
      </div>

      <AnimateIn delay={1}>
        <div className="mt-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <p className="heading-md font-bold text-fg max-w-xl">{t('cta_heading')}</p>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex items-center gap-3 group"
          >
            <span className="text-lg font-bold text-fg group-hover:text-accent transition-colors duration-300">
              {t('cta_link')}
            </span>
            <span className="text-2xl text-accent transition-transform duration-300 group-hover:translate-x-2" aria-hidden="true">→</span>
          </Link>
        </div>
      </AnimateIn>
    </div>
  )
}

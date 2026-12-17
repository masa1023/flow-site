import { Fragment } from 'react'
import { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { Link } from '@/i18n/navigation'

type Props = {
  params: Promise<{ locale: string }>
}

type Section = {
  title: string
  body: string
  items?: string[]
  note?: string
  link?: { label: string; href: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'PrivacyPolicy' })
  return {
    title: t('title'),
    description: t('intro'),
  }
}

function withLinks(text: string) {
  return text.split(/(https?:\/\/\S+)/).map((part, i) =>
    part.startsWith('http') ? (
      <a
        key={i}
        href={part}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all underline underline-offset-2 hover:text-foreground"
      >
        {part}
      </a>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  )
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'PrivacyPolicy' })
  const sections = t.raw('sections') as Section[]

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">{t('title')}</h1>
        <p className="text-muted-foreground leading-relaxed mb-10">
          {t('intro')}
        </p>

        <div className="space-y-8">
          {sections.map((section, i) => (
            <section key={section.title}>
              <h2 className="text-xl font-semibold mb-3">
                {i + 1}. {section.title}
              </h2>
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                {section.body}
              </p>
              {section.items && (
                <ul className="list-disc pl-5 mt-3 space-y-2 text-muted-foreground">
                  {section.items.map((item) => (
                    <li key={item} className="leading-relaxed">
                      {withLinks(item)}
                    </li>
                  ))}
                </ul>
              )}
              {section.note && (
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {section.note}
                </p>
              )}
              {section.link && (
                <p className="mt-3">
                  <Link
                    href={section.link.href}
                    className="underline underline-offset-2 hover:text-primary"
                  >
                    {section.link.label}
                  </Link>
                </p>
              )}
            </section>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t text-sm text-muted-foreground">
          <p>{t('enactedOn')}</p>
          <p className="mt-1">{t('company')}</p>
          <p>{t('representative')}</p>
        </div>
      </div>
    </div>
  )
}

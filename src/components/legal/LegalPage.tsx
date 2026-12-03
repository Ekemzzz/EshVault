import { type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { Container } from '@/components/ui/Container'
import { LEGAL_LAST_UPDATED } from '@/constants/legal'

// One layout for both legal documents so the two pages stay visually
// identical and only differ in content. Paragraphs accept ReactNode because
// the contact section needs a live mailto link rather than plain text.

export interface LegalSection {
  heading: string
  paragraphs?: ReactNode[]
  bullets?: ReactNode[]
}

export interface LegalRelated {
  label: string
  to: string
}

interface LegalPageProps {
  /** Optional: pages that lead with the H1 simply omit it. */
  eyebrow?: string
  title: string
  summary: string
  intro: ReactNode
  sections: LegalSection[]
  related: LegalRelated[]
}

export function LegalPage({
  eyebrow,
  title,
  summary,
  intro,
  sections,
  related,
}: LegalPageProps) {
  return (
    <Container className="py-6 xs:py-8 sm:py-10 lg:py-14">
      {/* Centered article column: the narrow measure is intentional for
          long-form reading, so the whitespace is balanced on both sides. */}
      <div className="mx-auto max-w-3xl">
        <PageHeader eyebrow={eyebrow} title={title} description={summary} />

        <p className="-mt-2 text-sm text-muted-foreground">Last updated: {LEGAL_LAST_UPDATED}</p>

        <div className="mt-8 space-y-9">
          <p className="leading-relaxed text-muted-foreground">{intro}</p>

          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-semibold xs:text-xl">{section.heading}</h2>
              {section.paragraphs?.map((paragraph, index) => (
                <div key={index} className="mt-3 leading-relaxed text-muted-foreground">
                  {paragraph}
                </div>
              ))}
              {section.bullets && (
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-muted-foreground marker:text-muted-foreground/70">
                  {section.bullets.map((bullet, index) => (
                    <li key={index}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-border/60 pt-6">
            {related.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm font-medium text-primary hover:underline"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </Container>
  )
}

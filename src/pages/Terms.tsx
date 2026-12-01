import { LegalPage, type LegalSection } from '@/components/legal/LegalPage'
import { usePageMeta } from '@/lib/seo'
import { LEGAL_CONTACT_EMAIL } from '@/constants/legal'

// The terms stay short and specific to this site: it lists other people's
// software, it moderates what the community submits, and it charges nothing.
// Anything broader than that would be boilerplate nobody reads.

const sections: LegalSection[] = [
  {
    heading: 'What this site is',
    paragraphs: [
      'EshVault is an independent directory that helps you find and compare browser extensions built by other people. We do not develop, host, operate or test the extensions listed here, and an entry in the catalogue is not a recommendation that a tool is safe for your particular situation.',
      'Install links point to the official store for each browser, or to the developer’s own site. Once you leave this domain, you are dealing with them, not us.',
      'We are not affiliated with or endorsed by the browsers, stores or developers mentioned.',
    ],
  },
  {
    heading: 'Using the site',
    paragraphs: [
      'Browsing the catalogue needs nothing from you. Creating an account means you agree to give a real email address, keep your password safe, and accept responsibility for what happens under your account.',
    ],
    bullets: [
      'Do not share your credentials or let someone else use your account.',
      'Do not impersonate another person or a company, including in a display name.',
      'Do not submit malware, links to malware, or extensions whose purpose is to harm visitors.',
      'Do not scrape the catalogue in bulk or run automated requests that work the service down.',
      'Do not probe, test or bypass the access rules that protect other people’s data. Reporting a problem you found is welcome, and the contact address below is the right way to do it.',
      'Do not post reviews that are invented, paid for, or written about software you have not used.',
    ],
  },
  {
    heading: 'Content you submit',
    paragraphs: [
      'Reviews, ratings, suggestions and profile details stay yours. You give us a licence to display them on EshVault, which is what makes the directory worth having, and nothing more than that.',
      'Submissions are read by a moderator before they appear publicly. We can publish, edit, reject or remove anything without owing an explanation, usually because a listing is out of date, a claim is wrong, or a submission breaks the rules above.',
      'Please say so in a review if you built the extension or have a stake in it. Disclosure is not required by a law that applies to us, it is required because readers are relying on you.',
    ],
  },
  {
    heading: 'Accuracy of listings',
    paragraphs: [
      'Extension details change without notice: pricing shifts, features are dropped, stores take listings down, and developers stop maintaining their work. We correct what we can when someone reports it, but we do not promise that a page reflects the state of a tool today.',
      'Check the official store page before installing anything, and read the permissions it asks for.',
    ],
  },
  {
    heading: 'No warranty',
    paragraphs: [
      'The site is provided as it is and as it is available. To the fullest extent the law allows, we disclaim all implied warranties about it, including that it will be uninterrupted, error free, or suitable for any particular purpose.',
    ],
  },
  {
    heading: 'Limitation of liability',
    paragraphs: [
      'You decide which extensions to install and what access to grant them. We are not liable for loss or damage arising from software listed here, from a broken install link, or from your reliance on any page in the catalogue.',
    ],
  },
  {
    heading: 'Names and logos',
    paragraphs: [
      'Extension names, icons and trademarks belong to their owners and are shown to identify the products being described. That is descriptive use, not a claim of ownership or a statement of partnership.',
    ],
  },
  {
    heading: 'Suspension and changes',
    paragraphs: [
      'Accounts that break these rules can be suspended or removed, and listings can be added, corrected or withdrawn at any time. If the terms change in a way that matters to you, this page is updated and the date at the top moves with it. Keep using the site afterwards and we take that as acceptance.',
    ],
  },
  {
    heading: 'Contact',
    paragraphs: [
      <>
        Report a problem with a listing, a review, or these terms at{' '}
        <a
          href={`mailto:${LEGAL_CONTACT_EMAIL}`}
          className="font-medium text-primary underline underline-offset-2"
        >
          {LEGAL_CONTACT_EMAIL}
        </a>
        . Requests to remove a listing that is wrong or outdated are usually the fastest thing to handle.
      </>,
    ],
  },
]

export function Terms() {
  usePageMeta({
    title: 'Terms of Service',
    description:
      'The rules for using EshVault: what the directory does and does not promise, what you may submit, and how listings are moderated.',
  })

  return (
    <LegalPage
      title="Terms of Service"
      summary="The agreement between you and this directory, written to be read."
      intro={
        <>
          These terms are simple because the site is simple. Nothing here costs money, nothing here is sold, and the whole job of EshVault is to point
          you at other people’s software. What follows is what we expect of each other.
        </>
      }
      sections={sections}
      related={[
        { label: 'Privacy Policy', to: '/privacy' },
        { label: 'About EshVault', to: '/about' },
      ]}
    />
  )
}

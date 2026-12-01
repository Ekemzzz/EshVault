import { LegalPage, type LegalSection } from '@/components/legal/LegalPage'
import { usePageMeta } from '@/lib/seo'
import { LEGAL_CONTACT_EMAIL } from '@/constants/legal'

// Written against what this application actually does, not a generic template:
// no advertising, no analytics scripts, three localStorage keys, and a short
// list of named processors. Every claim here can be checked in the source.

const sections: LegalSection[] = [
  {
    heading: 'What we collect',
    bullets: [
      'Your email address, the display name you choose, and your password. Passwords are stored only as a cryptographic hash by our authentication provider, never as readable text, and we cannot recover it.',
      'The content you create: reviews and ratings, helpful votes, extension suggestions with whatever details you submit, and the entries on your saved list.',
      'Anything you add to your profile page, such as a bio or links you choose to share.',
    ],
  },
  {
    heading: 'What stays on your device',
    paragraphs: [
      'Three small items are kept in your browser using localStorage: your light or dark theme choice, the extensions in your compare tray, and the session token that keeps you signed in. None of it leaves your machine except when the site needs it to load your data.',
      'We do not set advertising cookies or cross-site tracking cookies. Clearing site data for this domain signs you out, resets your theme, and empties the compare tray.',
    ],
  },
  {
    heading: 'How we use your information',
    bullets: [
      'To sign you in and keep your session active.',
      'To show your reviews, votes and suggestions alongside the display name you chose.',
      'To review submissions before they appear in the catalogue.',
      'To respond to reports, questions and removal requests.',
      'To protect the service, using rate limits and access rules on the authentication and data endpoints.',
    ],
  },
  {
    heading: 'What we do not do',
    bullets: [
      'We do not sell or rent your personal information, and we do not share it with advertisers.',
      'We do not run advertising on this site, so there is nothing to target with.',
      'We do not send marketing emails or newsletters. The only messages we send are the ones you ask for: confirmations, sign-in links and password resets.',
      'We do not ask for payment details, a phone number, a date of birth or a location. There is nothing to buy here.',
    ],
  },
  {
    heading: 'The services behind the site',
    paragraphs: [
      'EshVault is a small project that runs on a short list of providers, each of which handles some of your data on our behalf:',
    ],
    bullets: [
      'Vercel hosts the pages you load and records standard request details such as IP address, browser type and the path requested.',
      'Supabase provides the database, authentication, file storage and the emails we send.',
      'Google Fonts delivers the typeface used here, so your browser contacts fonts.googleapis.com when a page loads.',
    ],
  },
  {
    heading: 'No trackers, by design',
    paragraphs: [
      'There are no analytics scripts, advertising pixels, embedded social widgets or third-party comment platforms on this site. If that ever changes, this page is rewritten first and the date at the top moves with it.',
    ],
  },
  {
    heading: 'Your choices',
    bullets: [
      'Change most of what we hold about you yourself: your profile and display name on the profile page, your saved list in your dashboard, and your submissions on the submissions page.',
      'Edit or ask us to take down reviews you no longer stand behind.',
      'Use the sign-in code instead of your password on a shared or borrowed machine, so nothing you type is left behind in a form.',
    ],
  },
  {
    heading: 'Removing your account',
    paragraphs: [
      'There is no self-service delete button yet, so a removal is done by hand. Email us from the address on your account and ask, and we will delete the account along with your saved list, your votes and your submissions. Reviews you wrote are removed on request as well, so say so if you want those gone too.',
      'Requests like this are usually handled within a few days.',
    ],
  },
  {
    heading: 'How long we keep things',
    paragraphs: [
      'Your account and the content attached to it are kept while the account exists. Once you ask for removal, the personal data tied to it is deleted. Nothing else is archived.',
    ],
  },
  {
    heading: 'Security',
    paragraphs: [
      'Every page is served over HTTPS. Data access is filtered by row-level security rules in the database, so a signed-in visitor can read only what those policies allow and never another person’s private rows. Uploads to the image buckets can be written only by administrators, and new accounts must confirm their email address before they can be used.',
      'No arrangement is perfect, so please use a password you do not reuse elsewhere. If you think your account has been misused, email us and we will help you sort it out.',
    ],
  },
  {
    heading: 'Children',
    paragraphs: [
      'This site is not aimed at children, and we do not knowingly collect information from anyone under 16. If a parent or guardian believes a child has given us an email address, write to us and we will delete the account.',
    ],
  },
  {
    heading: 'Changes to this policy',
    paragraphs: [
      'If this site starts collecting anything it does not collect today, this page is updated before that begins. We do not send newsletters, so the page itself is the notice.',
    ],
  },
  {
    heading: 'Contact',
    paragraphs: [
      <>
        Questions, corrections and removal requests: email{' '}
        <a
          href={`mailto:${LEGAL_CONTACT_EMAIL}`}
          className="font-medium text-primary underline underline-offset-2"
        >
          {LEGAL_CONTACT_EMAIL}
        </a>
        . Say what you would like changed and we will follow up.
      </>,
    ],
  },
]

export function Privacy() {
  usePageMeta({
    title: 'Privacy Policy',
    description:
      'What EshVault collects, what stays on your device, which services help run the site, and how to ask for your data to be removed.',
  })

  return (
    <LegalPage
      title="Privacy Policy"
      summary="A plain account of what this site stores about you and what it does with it."
      intro={
        <>
          EshVault is a directory of browser extensions. Keeping that useful needs very little about you: an email address if you create an account, and
          the things you choose to write. This policy explains what is collected, where it goes, and how to get it removed.
        </>
      }
      sections={sections}
      related={[
        { label: 'Terms of Service', to: '/terms' },
        { label: 'About EshVault', to: '/about' },
      ]}
    />
  )
}

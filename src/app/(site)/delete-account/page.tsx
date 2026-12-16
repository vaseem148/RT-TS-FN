import type { Metadata } from 'next';
import Link from 'next/link';
import { Archive, Mail, MessageCircle, Phone, Trash2 } from 'lucide-react';
import { site, whatsappLink } from '@/lib/site';
import { PageHeader } from '@/components/layout/page-header';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Delete your Renderways account',
  description:
    'How to delete your account in the Renderways app or on www.renderways.in, what we delete, what we keep and how long it takes.',
};

/** Subject line for a deletion request by email; also the WhatsApp message. */
const REQUEST = 'Delete my Renderways account';

const STEPS: { title: string; body: React.ReactNode }[] = [
  {
    title: 'In the app',
    body: 'Open the Account tab, find Delete my account, enter your password and confirm.',
  },
  {
    title: 'On the website',
    body: (
      <>
        <Link href="/portal/profile" className="font-semibold text-brand hover:underline">
          Sign in
        </Link>{' '}
        at www.renderways.in, open Profile, find Delete my account, enter your password and confirm.
      </>
    ),
  },
  {
    title: 'Can’t sign in?',
    body: (
      <>
        <p>
          Email <span className="font-semibold text-fg">{site.email}</span> from your registered
          email address with the subject &ldquo;{REQUEST}&rdquo;, or call or WhatsApp{' '}
          <span className="font-semibold text-fg">{site.phones[0]}</span> from your registered
          mobile number.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button
            href={`mailto:${site.email}?subject=${encodeURIComponent(REQUEST)}`}
            variant="outline"
            size="sm"
          >
            <Mail className="size-3.5" />
            Email us
          </Button>
          <Button href={`tel:${site.primaryPhone}`} variant="outline" size="sm">
            <Phone className="size-3.5" />
            Call us
          </Button>
          <Button href={whatsappLink(REQUEST)} variant="outline" size="sm">
            <MessageCircle className="size-3.5" />
            WhatsApp us
          </Button>
        </div>
      </>
    ),
  },
];

const DELETED = [
  'Your name, email address, mobile number, company and address',
  'Your sign-in: your password stops working and you are signed out on every device',
  'Your saved devices',
  'Photos, videos and PDFs attached to your tickets and messages',
  'What you wrote on your tickets: subject, description, service address, landmark, preferred time slot and device serial numbers',
  'All messages on your tickets, including our staff’s replies and notes',
  'Your rating feedback, and your review on our website',
  'The delivery address, phone number, notes and old-device details on your orders',
  'Enquiries sent through our contact form with both your email address and your mobile number (ask us and we will delete any others)',
];

const KEPT = [
  'Ticket and order records with only the numbers, categories, status, dates, star ratings, device type, brand and model, items and amounts (no contact details, serial numbers or messages), for up to 7 years for tax, accounting and warranty reasons.',
  'Emails and WhatsApp messages sent before you deleted your account stay in the inboxes and chats they were sent to.',
  'Technical server logs (IP address, time and page requested), for a limited time, for security and troubleshooting.',
];

export default function DeleteAccountPage() {
  return (
    <>
      <PageHeader
        eyebrow="Account"
        breadcrumbs={[{ label: 'Delete account' }]}
        title="Delete your Renderways account"
        description={`This applies to the Renderways app for Android and the website www.renderways.in, both run by ${site.legalName}.`}
      />

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 app:py-6">
        <div className="flex flex-col gap-8">
          <section>
            <h2 className="text-lg font-bold text-fg">How to delete your account</h2>
            <ol className="mt-4 space-y-3">
              {STEPS.map((step, index) => (
                <li
                  key={step.title}
                  className="flex gap-4 rounded-2xl border border-line bg-surface p-5"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand-soft font-mono text-[13px] font-bold text-brand">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[15px] font-bold text-fg">{step.title}</h3>
                    <div className="mt-1 text-[14.5px] leading-relaxed text-fg-muted">
                      {step.body}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-lg font-bold text-fg">What we delete</h2>
            <ul className="mt-3 space-y-2">
              {DELETED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-fg-muted"
                >
                  <Trash2 className="mt-1 size-4 shrink-0 text-danger" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-fg">What we keep, and for how long</h2>
            <ul className="mt-3 space-y-2">
              {KEPT.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-fg-muted"
                >
                  <Archive className="mt-1 size-4 shrink-0 text-brand" />
                  {item}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-fg">How long it takes</h2>
            <p className="mt-2 text-[15px] leading-[1.75] text-fg-muted">
              In the app or on the website, your account is deleted straight away. If something
              interrupts it, your account stays closed and we finish deleting it automatically. If
              you ask by email, phone or WhatsApp, we delete it within 30 days. Files you opened
              earlier can stay in your browser or app cache for up to 7 days.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-fg">If a repair or order is in progress</h2>
            <p className="mt-2 text-[15px] leading-[1.75] text-fg-muted">
              If a repair ticket shows Assigned, In progress or Awaiting you, or an order shows
              Confirmed or Out for delivery, you can delete your account once it is finished, or
              contact us. Repair tickets that still show Open and orders that still show Placed are
              cancelled automatically when you delete your account.
            </p>
          </section>

          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-lg font-bold text-fg">Questions?</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">
              Write to{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-brand hover:underline">
                {site.email}
              </a>{' '}
              or call{' '}
              <a
                href={`tel:${site.primaryPhone}`}
                className="font-semibold text-brand hover:underline"
              >
                {site.phones[0]}
              </a>
              . Our{' '}
              <Link href="/privacy" className="font-semibold text-brand hover:underline">
                privacy policy
              </Link>{' '}
              explains how we handle your data.
            </p>
            <p className="mt-3 text-[14px] text-fg-muted">
              {site.legalName}
              <br />
              {site.offices[0].address}
            </p>
          </section>
        </div>
      </article>
    </>
  );
}

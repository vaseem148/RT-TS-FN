import type { Metadata } from 'next';
import Link from 'next/link';
import { site } from '@/lib/site';
import { PageHeader } from '@/components/layout/page-header';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${site.legalName} collects, uses and protects your personal data.`,
};

const SECTIONS: { id?: string; title: string; body: React.ReactNode }[] = [
  {
    title: 'Your account',
    body: 'To create an account you give us your name, your mobile number and a password. You can also add your email address, your company name and your address. When you sign in, a sign-in token is stored on your device to keep you signed in; it expires after a set time.',
  },
  {
    title: 'Repairs and saved devices',
    body: 'When you raise a repair ticket we store its subject, description and category, the device’s type, brand, model and serial number, your preferred time slot, the service address and landmark, and any photos, videos or PDFs you attach. You pick these files from your device — the app has no in-app camera. We also store the devices you save (nickname, type, brand, model, serial number, where it is kept and when you bought it), including the ones we add for you when we deliver a shop order, your messages with our staff on each ticket, and the ratings and feedback you leave.',
  },
  {
    title: 'Shop orders and enquiries',
    body: 'For a shop order we store the items, amounts, delivery address, phone number and any notes, whether you want installation, and any old device you want to exchange. You pay on delivery, so the app and website never ask for card or bank details. If you use our contact form we keep your enquiry and the details you send with it.',
  },
  {
    title: 'Search and server logs',
    body: 'Words you type into search are used to show results and are not saved with your account. Our servers keep technical logs (IP address, time and page requested, which can include search words) for a limited time, for security and troubleshooting.',
  },
  {
    title: 'Why we collect it',
    body: 'We use your information to sign you in, diagnose and repair your equipment, send a technician to the right address, deliver your orders, send you updates about your tickets and orders, raise invoices and honour warranty claims. The app and website show no ads and use no analytics or tracking tools, and we never sell your data. The only time we use your details to promote our business is when you choose to show your review on our website.',
  },
  {
    title: 'Data recovery and confidentiality',
    body: 'Data recovery work is carried out under strict confidentiality. We access recovered files only as far as needed to verify the recovery, we never copy them elsewhere, and drives and recovered data are returned or securely wiped once the job is closed and you have confirmed receipt.',
  },
  {
    title: 'CCTV footage',
    body: 'During installation or servicing our technicians may briefly view camera feeds to confirm the system is working. We do not retain, copy or export footage from your recorder, and we do not retain remote access to your system after a job is closed unless you ask us to as part of an AMC.',
  },
  {
    title: 'Who we share it with',
    body: 'We do not sell or rent your data. A few service providers help us run the app and website: Vercel Inc. hosts the website on its global network; our API, database and uploaded files run on a server in Germany rented from our hosting provider; an email provider sends our emails; and Meta’s WhatsApp Business Platform sends WhatsApp messages when those updates are switched on. Our pages load fonts from Google Fonts, so Google receives your IP address and browser details. Beyond that, we share information only where the law requires it, or where a component supplier needs a serial number to process a warranty claim.',
  },
  {
    title: 'What others can see',
    body: 'Your review appears on our website only if you tick “Show my review on the Renderways website”, and then only with your first name and last initial. Anyone with a ticket number can see that ticket’s status, category, priority, dates and whether a technician has been assigned on our Track page, but not its subject or any names.',
  },
  {
    title: 'How long we keep it',
    body: 'We keep your account data for as long as your account exists. When you delete your account we delete your attachments and the enquiries you sent with your email address and mobile number, and keep only anonymised ticket and order records (numbers, categories, status, dates, star ratings, device type, brand and model, items and amounts; no contact details, serial numbers or messages) for up to 7 years for tax, accounting and warranty reasons. Emails and WhatsApp messages sent before you deleted your account stay in the inboxes and chats they were sent to. Files you opened earlier can stay in your browser or app cache for up to 7 days. Server logs are kept only for a limited time, and backup copies, if we hold any, are deleted when those backups expire.',
  },
  {
    id: 'delete-account',
    title: 'Deleting your account',
    body: (
      <>
        In the app, open the Account tab and tap Delete my account; on the website, sign in, open
        Profile and choose Delete my account. You will need your password, and your account is
        deleted straight away. If you can&apos;t sign in, email, call or WhatsApp us from your
        registered email address or mobile number and we will delete it within 30 days. If a repair
        ticket shows Assigned, In progress or Awaiting you, or an order shows Confirmed or Out for
        delivery, you can delete your account once it is finished, or contact us.{' '}
        <Link href="/delete-account" className="font-semibold text-brand hover:underline">
          See the full steps and what we keep
        </Link>
        .
      </>
    ),
  },
  {
    title: 'Your rights',
    body: 'You can see your details in Profile and correct your name, mobile number, company and address there; to change your email address, contact us. You can switch email and WhatsApp updates on or off in Profile, and delete your account as described above. To take your review off our website, open the ticket and untick “Show my review on the Renderways website”, or contact us. You can also ask us for a summary of the personal data we hold about you and who we share it with, or name someone to use these rights for you if you die or can’t act yourself. Contact us from your registered email address or mobile number using the details below; we reply within 30 days. If you are not happy with our reply, you can complain to the Data Protection Board of India.',
  },
  {
    title: 'Security',
    body: 'All traffic to the app and website uses HTTPS. Passwords are stored hashed, never in plain text. Access depends on role: customers see only their own data, technicians see only the tickets assigned to them, and administrators see everything.',
  },
  {
    title: 'Children',
    body: 'The Renderways app and website are for people aged 18 and over.',
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        breadcrumbs={[{ label: 'Privacy Policy' }]}
        title="Privacy Policy"
        description="Plain-English summary of what we collect, why we need it, and what we will never do with it."
      />

      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 app:py-6">
        <p className="text-[13px] text-fg-subtle">Last updated 2 November 2026</p>
        <p className="mt-4 text-[15px] leading-[1.75] text-fg-muted">
          This policy covers the Renderways app for Android on Google Play and the website
          www.renderways.in, both run by {site.legalName}.
        </p>

        <div className="mt-8 flex flex-col gap-8">
          {SECTIONS.map((section) => (
            <section key={section.title} id={section.id}>
              <h2 className="text-lg font-bold text-fg">{section.title}</h2>
              <p className="mt-2 text-[15px] leading-[1.75] text-fg-muted">{section.body}</p>
            </section>
          ))}

          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="text-lg font-bold text-fg">Contact us about privacy</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">
              Questions, complaints, corrections or deletion requests — write to{' '}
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
              .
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

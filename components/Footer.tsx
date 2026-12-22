import Link from 'next/link';
import { Wordmark } from './Nav';

const socials = [
  { label: 'Instagram', href: 'https://instagram.com/roundu.in' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/roundu-in-4b4140402/?skipRedirect=true' },
  { label: 'X', href: 'https://twitter.com/roundu_in' },
  { label: 'Facebook', href: 'https://facebook.com/roundu.in' },
  { label: 'YouTube', href: 'https://youtube.com/@roundu' },
];

const columns = [
  {
    title: 'RoundU',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Safety', href: '/safety' },
      { label: 'For professionals', href: '/professionals' },
      { label: 'Early access', href: '/early-access' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Terms of service', href: '/terms' },
      { label: 'Privacy policy', href: '/privacy' },
      { label: 'Refund policy', href: '/refund' },
    ],
  },
];

export default function Footer() {
  // Apple-style footer: light grey, small type, columns, one hairline.
  return (
    <footer className="bg-paper text-[12px] text-muted">
      <div className="mx-auto max-w-[1080px] px-6 pb-8 pt-12">
        <div className="flex flex-col gap-10 border-b border-line pb-10 sm:flex-row sm:justify-between">
          <div className="max-w-[260px]">
            <Link href="/" aria-label="RoundU home">
              <Wordmark className="text-[1.3rem]" />
            </Link>
            <p className="mt-4 leading-[1.5]">Verified home services. Launching in Coimbatore in 2027.</p>
            <a href="mailto:admin@roundu.in" className="mt-2 inline-block text-ink hover:underline">
              admin@roundu.in
            </a>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 sm:gap-16">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="mb-3 font-semibold text-ink">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="hover:text-ink hover:underline">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h4 className="mb-3 font-semibold text-ink">Follow</h4>
              <ul className="space-y-2.5">
                {socials.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-2 pt-6 sm:flex-row">
          <p>Copyright © {new Date().getFullYear()} RoundU Technologies Private Limited. All rights reserved.</p>
          <p>Made in Chennai, Tamil Nadu</p>
          <p>
            Developed by{" "}
            <a href="https://techarnik.com" target="_blank" rel="noopener noreferrer" className="hover:text-ink hover:underline">
              Tech ARNIK
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { CtaBand, PageHeader } from '@/components/ui';

export const metadata = {
  title: 'Safety · RoundU',
  description: 'How RoundU checks every professional, and what happens if something goes wrong.',
};

const sections = [
  {
    title: 'Every professional is checked',
    points: [
      'Identity verified through DigiLocker (Aadhaar and PAN) before their first job.',
      'Met in person by our team in Coimbatore during onboarding.',
      'Each profile shows their name, photo, verified ID status, ratings and past work.',
    ],
  },
  {
    title: 'You know who is coming',
    points: [
      'You see the professional’s name and photo before they arrive.',
      'You can follow them on a live map to your door.',
    ],
  },
  {
    title: 'You stay in control of the price',
    points: [
      'The price is shown before you book, and nothing is charged at booking.',
      'Any extra work is quoted in the app first. Nothing starts without your approval.',
      'You pay only after the job is done.',
    ],
  },
  {
    title: 'If the job is not right',
    points: [
      'Report it in the app within 7 days, with photos.',
      'We send the same or another professional to fix it at no extra cost.',
      'If it cannot be fixed, you get a full refund for that job.',
    ],
  },
  {
    title: 'If something feels wrong',
    points: [
      'Report a professional from the booking screen at any time.',
      'Our team reviews every report, and can suspend a professional while it is checked.',
      'In an emergency, call 112 first.',
    ],
  },
];

export default function SafetyPage() {
  return (
    <main>
      <Nav />
      <PageHeader
        label="Safety"
        title={
          <>
            People you can <em className="text-navy-300">let in.</em>
          </>
        }
        lead="Letting someone into your home takes trust. This is how we earn it. RoundU launches in Coimbatore in 2027, and all of this applies from day one."
      />

      <section className="mx-auto max-w-[1280px] px-6 pb-24 lg:px-10 lg:pb-32">
        {sections.map((s) => (
          <Reveal key={s.title} className="grid gap-6 border-t border-line py-12 lg:grid-cols-12">
            <h2 className="font-serif text-2xl text-navy-700 lg:col-span-4">{s.title}</h2>
            <ul className="list-disc space-y-3 pl-5 text-[1.0625rem] leading-[1.7] text-muted marker:text-amber-700 lg:col-span-7 lg:col-start-6">
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Reveal>
        ))}
        <p className="border-t border-line pt-12 text-[1.0625rem] leading-[1.7] text-muted">
          Questions about safety? Email{' '}
          <a href="mailto:admin@roundu.in" className="text-ink underline">
            admin@roundu.in
          </a>
          . Full details are in our <Link href="/refund" className="text-ink underline">Refund Policy</Link> and{' '}
          <Link href="/terms" className="text-ink underline">Terms</Link>.
        </p>
      </section>

      <CtaBand />
      <Footer />
    </main>
  );
}

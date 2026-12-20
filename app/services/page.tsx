import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import TradeExplorer from '@/components/fixit/TradeExplorer';
import { CtaBand, PageHeader } from '@/components/ui';
import { services } from '@/lib/services';

export const metadata = {
  title: 'Services · RoundU',
  description: 'Plumbing, electrical, AC repair, cleaning, washing machine repair, car wash, acting drivers and expert services, from verified local professionals.',
};

// The four shown in the animated explorer above; the rest of the shared list goes underneath.
const animated = ['Plumber', 'Electrician', 'AC repair', 'Cleaning'];
const more = services.map((s) => s.name).filter((n) => !animated.includes(n));

export default function ServicesPage() {
  return (
    <main>
      <Nav />
      <PageHeader
        label="Services"
        title={
          <>
            Eight services. <em className="text-navy-300">One standard.</em>
          </>
        }
        lead="Launching in Coimbatore in 2027. Hover a service to see it being fixed."
      />

      <section className="mx-auto max-w-[1280px] px-6 pb-24 lg:px-10 lg:pb-32">
        <TradeExplorer />
      </section>

      <section className="mx-auto max-w-[1280px] px-6 pb-24 lg:px-10 lg:pb-32">
        <Reveal className="border-t border-line pt-12">
          <p className="eyebrow mb-8">Also on RoundU</p>
          <ul className="flex flex-wrap gap-3">
            {more.map((m) => (
              <li
                key={m}
                className="rounded-xl border border-line px-5 py-2.5 text-ink transition-colors duration-300 hover:border-navy-700 hover:bg-navy-700 hover:text-paper"
              >
                {m}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <CtaBand />
      <Footer />
    </main>
  );
}

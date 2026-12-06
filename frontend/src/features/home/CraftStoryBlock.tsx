import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/site';

const craftPillars = [
  {
    title: 'Baked at 5:00 AM Daily',
    description:
      'Every croissant, brioche loaf, and frosted cupcake is pulled warm from our stone-deck ovens before the doors open.',
  },
  {
    title: 'Cultured Butter & Real Vanilla',
    description:
      'We bake exclusively with Normandy-style cultured butter, Madagascar vanilla bean, and seasonal local fruit.',
  },
  {
    title: 'Small-Batch Espresso',
    description:
      'Paired with house-roasted single-origin espresso and velvety steamed milk for unhurried mornings.',
  },
];

export function CraftStoryBlock() {
  return (
    <section className="w-full py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-[var(--surface-secondary)]/70 border-y border-[var(--border-subdued)]">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)]">
              Our Craft
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--text-primary)] leading-tight">
              A neighborhood bakery built around warm ovens &amp; slow mornings.
            </h2>
            <p className="text-[var(--text-secondary)] leading-relaxed">
              At <span className="font-medium text-[var(--text-primary)]">{siteConfig.brandName}</span>,
              we believe the best moments happen over a flaky pastry and a quiet table. From classic
              buttercream cupcakes to laminated viennoiserie, everything is made from scratch in small batches.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[var(--brand-primary)] text-white text-sm font-medium hover:bg-[var(--brand-hover)] transition-colors"
              >
                Explore Daily Menu
              </Link>
              <Link
                to="/reservations/new"
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-full border border-[var(--border-normal)] text-[var(--text-primary)] text-sm font-medium hover:bg-[var(--surface-primary)] transition-colors"
              >
                Reserve a Table
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {craftPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl bg-[var(--surface-primary)] p-6 border border-[var(--border-subdued)] shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-2.5">
                  <div className="w-8 h-1 rounded-full bg-[var(--accent-gold)]" />
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

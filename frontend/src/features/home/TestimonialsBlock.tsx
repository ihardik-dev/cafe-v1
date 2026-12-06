const guestNotes = [
  {
    quote:
      'The vanilla bean cupcake and iced cortado are unmatched. Booking a Saturday morning table took thirty seconds.',
    author: 'Ananya R.',
    detail: 'Weekend Regular',
  },
  {
    quote:
      'Warm, sunlit, and smells like fresh butter the moment you walk in. Easily my favorite spot to work or catch up with friends.',
    author: 'Rohan M.',
    detail: 'Indiranagar',
  },
  {
    quote:
      'Their almond croissant is crisp on the outside and custardy inside. Worth every bit of the morning walk.',
    author: 'Meera K.',
    detail: 'Pastry Lover',
  },
];

export function TestimonialsBlock() {
  return (
    <section className="w-full py-16 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[var(--brand-primary)]">
            From Our Guests
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-[var(--text-primary)]">
            Loved by neighborhood regulars
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {guestNotes.map((item) => (
            <figure
              key={item.author}
              className="rounded-2xl bg-[var(--surface-primary)] p-6 border border-[var(--border-subdued)] shadow-sm flex flex-col justify-between space-y-4"
            >
              <blockquote className="text-sm md:text-base text-[var(--text-secondary)] leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="pt-2 border-t border-[var(--border-subdued)] flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--text-primary)]">{item.author}</span>
                <span className="text-[var(--text-tertiary)]">{item.detail}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { siteConfig } from '@/config/site';

export default function StoryPage() {
  return (
    <div className="kc-shell kc-editorial">
      <header className="kc-page-intro">
        <h1>Our <em>story.</em></h1>
        <p>{siteConfig.storyIntro}</p>
      </header>
      <img className="kc-editorial-cover" src="/kiln/workshop.webp" alt="Espresso being prepared at a café counter" />
      <section className="kc-editorial-copy" aria-labelledby="counter-story">
        <h2 id="counter-story">At the counter</h2>
        <p>Our house espresso leans towards cocoa and orange peel. On the filter bar there’s room for brighter coffees and a rotating single origin. If you’re unsure what to order, start with a flat white or ask for the day’s filter.</p>
        <p>The bakery keeps it simple: cultured butter croissants, chocolate pastries, and a slice of orange and almond cake when it’s on the counter.</p>
        <Link className="kc-text-link" to="/menu">Explore the menu <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </section>
    </div>
  );
}

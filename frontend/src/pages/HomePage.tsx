import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredMenu } from '@/data/houseMenu';
import { FeaturedCard } from '@/features/menu/HouseMenu';
import { useCatalogue } from '@/features/menu/useCatalogue';
import { siteConfig } from '@/config/site';
import { CursorSmoke } from '@/features/home/CursorSmoke';
import { CoffeeOrigin } from '@/features/home/CoffeeOrigin';

export function HomePage() {
  const { data } = useCatalogue();

  return (
    <>
      <section className="kc-hero" aria-labelledby="hero-heading">
        <img className="kc-hero-photo" src="/kiln/hero.webp" alt="" fetchPriority="high" />
        <span className="kc-hero-steam" aria-hidden="true" />
        <CursorSmoke />
        <div className="kc-shell kc-hero-inner">
          <div className="kc-hero-copy">
            <p className="kc-kicker"><span /> Espresso bar & bakery</p>
            <h1 id="hero-heading">Kiln <em>&amp; Crema</em></h1>
            <p className="kc-hero-intro">Speciality coffee, hand-thrown cups and pastries from the morning counter.</p>
            <div className="kc-hero-actions">
              <Link className="kc-button" to="/menu">
                View menu <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <Link className="kc-button kc-button-reserve" to="/reservations/new">
                Plan a visit <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <a className="kc-discover" href="#favourites"><ArrowDown size={17} aria-hidden="true" /> House favourites</a>
        </div>
      </section>

      <CoffeeOrigin />

      <section id="favourites" className="kc-section kc-shell" aria-labelledby="featured-heading">
        <div className="kc-section-heading">
          <h2 id="featured-heading">House <em>favourites</em></h2>
          <Link className="kc-text-link" to="/menu">
            Explore the full menu <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="kc-feature-grid">
          {featuredMenu.map((item) => (
            <FeaturedCard key={item.id} item={item} live={data?.find(({ id }) => id === item.id)} />
          ))}
        </div>
      </section>

      <section className="kc-story-band">
        <div className="kc-shell kc-split">
          <img src="/kiln/workshop.webp" alt="A barista holding a portafilter at an espresso machine" loading="lazy" />
          <div className="kc-split-copy">
            <h2>From the kiln <em>to the cup.</em></h2>
            <p>{siteConfig.storyIntro}</p>
            <Link className="kc-text-link" to="/story">Our story <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section id="visit" className="kc-section kc-shell kc-visit-teaser">
        <div>
          <h2>Come by <em>for a cup.</em></h2>
          <p>See opening details or reserve a table.</p>
        </div>
        <Link className="kc-button kc-button-outline" to="/visit">Plan a visit <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </section>
    </>
  );
}

export default HomePage;

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { featuredMenu } from '@/data/houseMenu';
import './coffeeOrigin.css';

const specialityCoffee = featuredMenu[0]!;

const chapters = [
  {
    label: 'The beans',
    title: 'It starts with the beans',
    description: 'Our house espresso starts with Arabica grown on the slopes of Huila, Colombia, at 1,700–1,900 metres above sea level. We chose these beans for their balance in a double shot: deep cocoa up front and a bright orange-peel finish.',
    image: '/kiln/counter.webp',
  },
  {
    label: 'The flavour',
    title: 'Cocoa & orange peel',
    description: 'Cocoa gives the shot its depth and orange peel lifts the finish. We chose it for the house because it has enough body to carry milk and enough brightness to drink on its own.',
    image: '/kiln/workshop.webp',
  },
  {
    label: 'The serve',
    title: 'Two shots, one cup',
    description: 'The House Double Espresso is our chef’s choice. Taste it straight, then take another sip as it cools and see how the finish changes.',
    image: specialityCoffee.image,
  },
];

const initialCardOrder: [number, ...number[]] = [0, 1, 2];

export function CoffeeOrigin() {
  const [cardOrder, setCardOrder] = useState(initialCardOrder);
  const chapter = cardOrder[0];

  function selectChapter(index: number) {
    setCardOrder(order => order[0] === index ? order : [index, ...order.filter(card => card !== index)]);
  }

  return (
    <section className="kc-origin" id="coffee-origin" aria-labelledby="coffee-origin-heading">
      <div className="kc-shell">
        <header className="kc-origin-heading">
          <div>
            <p className="kc-kicker"><span /> Chef’s choice</p>
            <h2 id="coffee-origin-heading">{specialityCoffee.name}</h2>
          </div>
          <Link className="kc-button kc-button-outline" to="/menu?category=espresso-bar">
            Find it on the menu <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </header>
        <div className="kc-origin-stack" data-interacted={cardOrder !== initialCardOrder}>
          {chapters.map(({ title, description, image }, index) => (
            <article
              key={title}
              className="kc-origin-slide"
              data-depth={cardOrder.indexOf(index)}
              aria-hidden={chapter !== index}
            >
              <img src={image} alt="" loading="lazy" />
              <div className="kc-origin-copy">
                <p className="kc-kicker">Chapter {index + 1} of {chapters.length}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="kc-origin-chapters" role="group" aria-label="Origin story chapters">
          {chapters.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              aria-pressed={chapter === index}
              onPointerEnter={event => {
                if (event.pointerType === 'mouse') selectChapter(index);
              }}
              onClick={() => selectChapter(index)}
            >
              {label}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">Chapter {chapter + 1} of {chapters.length}. {chapters[chapter]?.title}</p>
      </div>
    </section>
  );
}

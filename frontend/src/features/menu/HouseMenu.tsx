import { ArrowUpRight, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toCartItem } from '@/data/houseMenu';
import { useCartStore } from '@/features/cart/cartStore';
import { formatGBP } from '@/lib/money';
import type { MenuItem } from '@/types/api';

type DisplayItem = Pick<MenuItem, 'id' | 'name' | 'description' | 'price' | 'image'>;

export function AddToBasket({ item }: { item: DisplayItem }) {
  const add = useCartStore((state) => state.add);
  const quantity = useCartStore(
    (state) => state.items.find(({ menuItemId }) => menuItemId === item.id)?.quantity ?? 0,
  );

  return (
    <button
      className="kc-add"
      type="button"
      disabled={quantity >= 10}
      aria-label={quantity >= 10 ? `Maximum quantity of ${item.name} in basket` : `Add ${item.name} to basket`}
      onClick={() => add(toCartItem(item))}
    >
      {quantity > 0 && <span aria-hidden="true">{quantity}</span>}
      <Plus size={17} aria-hidden="true" />
    </button>
  );
}

export function FeaturedCard({ item, live }: { item: DisplayItem; live?: DisplayItem }) {
  const display = live ?? item;
  return (
    <article className="kc-card">
      <img src={display.image || item.image} alt="" loading="lazy" />
      <div className="kc-card-content">
        <div className="kc-card-top">
          <h3>{display.name}</h3>
          <span className="kc-price">{formatGBP(display.price)}</span>
        </div>
        <p>{display.description}</p>
        <div className="kc-card-actions">
          <Link className="kc-text-link" to={live ? `/menu/${live.id}` : '/menu'}>
            {live ? 'Details' : 'View menu'} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          {live && <AddToBasket item={live} />}
        </div>
      </div>
    </article>
  );
}

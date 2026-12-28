import { ArrowUpRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { calculateLineTotal, calculateTotalAmount, formatGBP } from '@/lib/money';
import { useCartStore } from './cartStore';

export function BasketContents() {
  const { items, remove, setQuantity } = useCartStore();

  if (!items.length) {
    return (
      <div className="kc-basket-empty">
        <ShoppingBag size={30} aria-hidden="true" />
        <p>Your basket is empty.</p>
        <Link className="kc-button" to="/menu">Explore the menu <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    );
  }

  return (
    <>
      <ul className="kc-basket-items">
        {items.map(({ menuItemId, image, name, price, quantity }) => (
          <li key={menuItemId}>
            {image && <img src={image} alt="" />}
            <div className="kc-basket-item">
              <div className="kc-basket-line"><strong>{name}</strong><span>{formatGBP(calculateLineTotal(price, quantity))}</span></div>
              <div className="kc-basket-controls">
                <div className="kc-stepper">
                  <button type="button" aria-label={`Decrease quantity of ${name}`} onClick={() => setQuantity(menuItemId, quantity - 1)}><Minus size={14} /></button>
                  <span aria-live="polite">{quantity}</span>
                  <button type="button" aria-label={`Increase quantity of ${name}`} disabled={quantity >= 10} onClick={() => setQuantity(menuItemId, quantity + 1)}><Plus size={14} /></button>
                </div>
                <button className="kc-icon-button" type="button" aria-label={`Remove ${name}`} onClick={() => remove(menuItemId)}><Trash2 size={16} /></button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="kc-basket-summary">
        <div className="kc-basket-line"><strong>Subtotal</strong><strong>{formatGBP(calculateTotalAmount(items))}</strong></div>
        <Link className="kc-button" to="/checkout">Go to checkout <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </>
  );
}

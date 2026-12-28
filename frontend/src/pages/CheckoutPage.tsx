import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useQueryClient } from '@tanstack/react-query';
import apiClient from '@/api/client';
import { useAuthStore } from '@/features/auth/authStore';
import { useCartStore } from '@/features/cart/cartStore';
import { calculateLineTotal, calculateTotalAmount, formatGBP, formatMoney } from '@/lib/money';
import type { Order } from '@/types/api';

export function CheckoutPage() {
  const queryClient = useQueryClient();
  const customerId = useAuthStore((state) => state.user?.id);
  const items = useCartStore((state) => state.items);
  const [order, setOrder] = useState<Order>();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const pending = useRef(false);

  async function placeOrder() {
    if (pending.current || items.length === 0) return;
    pending.current = true;
    setSubmitting(true);
    setError('');
    const requestedItems = items.map(({ menuItemId, quantity }) => ({ menuItemId, quantity }));
    try {
      const { order: confirmed } = await apiClient.post<unknown, { order: Order }>('/orders', { items: requestedItems });
      setOrder(confirmed);
      void queryClient.invalidateQueries({ queryKey: ['orders', customerId] });
      for (const { menuItemId, quantity } of requestedItems) {
        const cart = useCartStore.getState();
        const remaining = (cart.items.find((item) => item.menuItemId === menuItemId)?.quantity ?? 0) - quantity;
        cart.setQuantity(menuItemId, remaining);
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to submit the order.');
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }

  return (
    <div className="kc-shell kc-order-page">
      <h1>{order ? 'Demo order confirmed' : 'Collection checkout'}</h1>
      {order ? (
        <>
          <p className="kc-order-reference">Your order reference is <strong>{order.id}</strong>.</p>
          <p>Total {formatMoney(order.totalAmount, order.currency)}. No payment was taken.</p>
          <Link to={`/orders/${order.id}`} className="kc-button">View receipt <ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link to="/menu" className="kc-text-link">Back to menu</Link>
        </>
      ) : items.length ? (
        <>
          <ul className="kc-receipt-items">
            {items.map(({ menuItemId, name, quantity, price }) => (
              <li key={menuItemId} className="kc-basket-line">
                <span>{quantity} × {name}</span>
                <span>{formatGBP(calculateLineTotal(price, quantity))}</span>
              </li>
            ))}
          </ul>
          <div className="kc-basket-line">
            <strong>Estimated total</strong>
            <strong>{formatGBP(calculateTotalAmount(items))}</strong>
          </div>
          <p>This demo saves a collection order. No payment is taken.</p>
          {error && <p role="alert">{error}</p>}
          <div className="kc-visit-actions">
            <button className="kc-button" type="button" disabled={submitting} onClick={() => void placeOrder()}>
              {submitting ? 'Placing order…' : 'Place demo order'} <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <Link to="/cart" className="kc-text-link">Return to basket</Link>
          </div>
        </>
      ) : (
        <Link to="/menu" className="kc-text-link">Browse the menu to add items</Link>
      )}
    </div>
  );
}

export default CheckoutPage;

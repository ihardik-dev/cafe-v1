import { BasketContents } from '@/features/cart/BasketContents';

export function CartPage() {
  return (
    <div className="kc-shell kc-order-page">
      <h1>Your <em>basket.</em></h1>
      <BasketContents />
    </div>
  );
}

export default CartPage;

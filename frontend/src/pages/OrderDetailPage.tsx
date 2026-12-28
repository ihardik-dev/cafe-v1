import { useQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getOrder } from '@/api/orders';
import { useAuthStore } from '@/features/auth/authStore';
import { calculateLineTotal, formatMoney } from '@/lib/money';
import { formatCafeTime } from '@/lib/datetime';

export function OrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const customerId = useAuthStore((state) => state.user?.id);
  const { data: order, isPending, isError, refetch } = useQuery({
    queryKey: ['orders', customerId, id], queryFn: () => getOrder(id!), enabled: !!id,
  });

  return (
    <div className="kc-shell kc-order-page">
      <Link to="/orders" className="kc-text-link"><ArrowLeft size={16} aria-hidden="true" /> Order history</Link>
      <h1>Order <em>receipt.</em></h1>
      {isPending && <p role="status">Loading receipt…</p>}
      {isError && <p role="alert">The receipt could not be loaded. <button type="button" className="kc-text-link" onClick={() => void refetch()}>Try again</button></p>}
      {order && <>
        <p>{formatCafeTime(order.createdAt)} · {order.status === 'CONFIRMED' ? 'Confirmed' : 'Cancelled'}</p>
        <p className="kc-order-reference">Reference {order.id}</p>
        <ul className="kc-receipt-items">
          {order.items.map((item) => (
            <li className="kc-basket-line" key={item.id}>
              <span>{item.quantity} × {item.itemName}</span>
              <span>{formatMoney(calculateLineTotal(item.price, item.quantity), order.currency)}</span>
            </li>
          ))}
        </ul>
        <div className="kc-basket-line"><strong>Total</strong><strong>{formatMoney(order.totalAmount, order.currency)}</strong></div>
      </>}
    </div>
  );
}

export default OrderDetailPage;

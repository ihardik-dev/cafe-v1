import { useQuery } from '@tanstack/react-query';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getOrders } from '@/api/orders';
import { useAuthStore } from '@/features/auth/authStore';
import { formatCafeTime } from '@/lib/datetime';
import { formatMoney } from '@/lib/money';

export function OrdersPage() {
  const customerId = useAuthStore((state) => state.user?.id);
  const { data, isPending, isError, refetch } = useQuery({ queryKey: ['orders', customerId], queryFn: getOrders });

  return (
    <div className="kc-shell kc-order-page">
      <h1>Order <em>history.</em></h1>
      {isPending && <p role="status">Loading orders…</p>}
      {isError && <p role="alert">Orders could not be loaded. <button type="button" className="kc-text-link" onClick={() => void refetch()}>Try again</button></p>}
      {data?.length === 0 && <p>You haven’t placed an order yet.</p>}
      {!!data?.length && <ul className="kc-receipts">
        {data.map((order) => (
          <li key={order.id}>
            <Link to={`/orders/${order.id}`}>
              <div><strong>{formatCafeTime(order.createdAt)}</strong><p>{order.items.map((item) => `${item.quantity} × ${item.itemName}`).join(', ')}</p></div>
              <div><strong>{formatMoney(order.totalAmount, order.currency)}</strong><span>{order.status === 'CONFIRMED' ? 'Confirmed' : 'Cancelled'}</span></div>
            </Link>
          </li>
        ))}
      </ul>}
      <Link className="kc-text-link" to="/menu">Browse the menu <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </div>
  );
}

export default OrdersPage;

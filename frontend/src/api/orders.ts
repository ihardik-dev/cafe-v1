import apiClient from './client';
import type { Order } from '@/types/api';

export async function getOrders(): Promise<Order[]> {
  const data = await apiClient.get<{ orders: Order[] }>('/orders') as unknown as { orders: Order[] };
  return data.orders;
}

export async function getOrder(id: string): Promise<Order> {
  const data = await apiClient.get<{ order: Order }>(`/orders/${id}`) as unknown as { order: Order };
  return data.order;
}

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import apiClient from '@/api/client';
import { useCartStore } from '@/features/cart/cartStore';
import { CheckoutPage } from './CheckoutPage';

describe('demo checkout', () => {
  const item = { menuItemId: 'menu-item', name: 'Cappuccino', price: '3.50' };

  beforeEach(() => {
    vi.restoreAllMocks();
    useCartStore.getState().clear();
    useCartStore.getState().add(item, 2);
    render(
      <QueryClientProvider client={new QueryClient()}>
        <MemoryRouter>
          <CheckoutPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );
  });

  it('submits IDs and quantities and clears the confirmed items', async () => {
    const submit = vi.spyOn(apiClient, 'post').mockResolvedValue({
      order: { id: 'order-ref', totalAmount: '7.00' },
    });
    await userEvent.click(screen.getByRole('button', { name: 'Place demo order' }));

    expect(submit).toHaveBeenCalledWith('/orders', {
      items: [{ menuItemId: item.menuItemId, quantity: 2 }],
    });
    expect(
      await screen.findByRole('heading', { name: 'Demo order confirmed' }),
    ).toBeInTheDocument();
    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('keeps the cart when the café cannot confirm the order', async () => {
    vi.spyOn(apiClient, 'post').mockRejectedValue(new Error('Ordering is unavailable'));
    await userEvent.click(screen.getByRole('button', { name: 'Place demo order' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Ordering is unavailable');
    expect(useCartStore.getState().items[0]?.quantity).toBe(2);
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Place demo order' })).toBeEnabled(),
    );
  });
});

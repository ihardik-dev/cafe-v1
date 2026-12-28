import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Navbar } from './Navbar';
import { siteConfig } from '@/config/site';
import { useCartStore } from '@/features/cart/cartStore';
import { useAuthStore } from '@/features/auth/authStore';
import type { User } from '@/types/api';

const customer: User = {
  id: 'customer',
  name: 'Maya Sharma',
  email: 'maya@example.com',
  role: 'CUSTOMER',
  createdAt: '2026-01-01T00:00:00Z',
  updatedAt: '2026-01-01T00:00:00Z',
};

function renderNavbar() {
  return render(<MemoryRouter><Navbar /></MemoryRouter>);
}

describe('Kiln & Crema navigation', () => {
  beforeEach(() => {
    useAuthStore.getState().clearAuth();
    useCartStore.getState().clear();
  });

  it('links the wordmark to the home page', () => {
    renderNavbar();
    expect(screen.getByRole('link', { name: `${siteConfig.brandName} home` })).toHaveAttribute('href', '/');
  });

  it('lets keyboard users skip to the main content', () => {
    renderNavbar();
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main-content');
  });

  it('links directly to Menu, Story, and Visit', () => {
    renderNavbar();
    const nav = within(screen.getByRole('navigation', { name: 'Main navigation' }));
    expect(nav.getByRole('link', { name: 'Menu' })).toHaveAttribute('href', '/menu');
    expect(nav.getByRole('link', { name: 'Story' })).toHaveAttribute('href', '/story');
    expect(nav.getByRole('link', { name: 'Visit' })).toHaveAttribute('href', '/visit');
  });

  it('shows the live quantity on the basket drawer button', () => {
    useCartStore.getState().add({ menuItemId: 'espresso', name: 'Espresso', price: '2.60' }, 3);
    renderNavbar();
    expect(screen.getByRole('button', { name: 'Open basket (3 items)' })).toHaveAttribute('aria-haspopup', 'dialog');
  });

  it('links guests to login', () => {
    renderNavbar();
    expect(screen.getByRole('link', { name: 'Log in' })).toHaveAttribute('href', '/login');
  });

  it('links a signed-in customer to their profile', () => {
    useAuthStore.getState().setAuth(customer, 'customer-token');
    renderNavbar();
    expect(screen.getByRole('link', { name: 'Your account' })).toHaveAttribute('href', '/profile');
  });

  it('links a signed-in administrator to the admin dashboard', () => {
    useAuthStore.getState().setAuth({ ...customer, role: 'ADMIN' }, 'admin-token');
    renderNavbar();
    expect(screen.getByRole('link', { name: 'Admin dashboard' })).toHaveAttribute('href', '/admin');
  });
});

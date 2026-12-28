import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { HomePage } from './HomePage';

describe('Kiln & Crema home page', () => {
  it('shows the café heading and three featured dishes without the old media', () => {
    const { container } = render(
      <QueryClientProvider client={new QueryClient()}>
        <BrowserRouter>
          <HomePage />
        </BrowserRouter>
      </QueryClientProvider>,
    );

    expect(screen.getByRole('heading', { name: 'Kiln & Crema', level: 1 })).toBeInTheDocument();
    const hero = screen.getByRole('region', { name: 'Kiln & Crema' });
    expect(within(hero).getByRole('link', { name: 'View menu' })).toHaveAttribute('href', '/menu');
    const featured = screen.getByRole('region', { name: 'House favourites' });
    expect(within(featured).getAllByRole('article')).toHaveLength(3);
    expect(within(featured).getByRole('heading', { name: 'Almond Croissant' })).toBeInTheDocument();
    expect(container.querySelector('video')).toBeNull();
    expect(hero.querySelector('canvas')).toHaveAttribute('aria-hidden', 'true');
  });
});

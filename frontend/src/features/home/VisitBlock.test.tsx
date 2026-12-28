import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { VisitBlock } from './VisitBlock';
import { siteConfig } from '@/config/site';

function renderVisitBlock() {
  return render(
    <BrowserRouter>
      <VisitBlock />
    </BrowserRouter>,
  );
}

describe('VisitBlock component', () => {
  it('labels the visiting details region', () => {
    renderVisitBlock();
    const visitSection = screen.getByRole('region', { name: 'Visiting details' });
    expect(visitSection).toBeInTheDocument();
  });

  it('renders location address and opening hours from siteConfig', () => {
    renderVisitBlock();
    expect(screen.getByText(siteConfig.address || 'Address to be announced')).toBeInTheDocument();
    expect(screen.getByText(siteConfig.openingHours || 'Hours to be announced')).toBeInTheDocument();
  });

  it('renders "Reserve a Table" button linking to /reservations/new', () => {
    renderVisitBlock();
    const reserveBtn = screen.getByRole('link', { name: /reserve a table/i });
    expect(reserveBtn).toBeInTheDocument();
    const link = reserveBtn.closest('a');
    expect(link).toHaveAttribute('href', '/reservations/new');
  });
});

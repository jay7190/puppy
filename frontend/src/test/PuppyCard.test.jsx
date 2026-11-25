import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import PuppyCard from '../components/puppies/PuppyCard';

const mockPuppy = {
  id: 1,
  name: 'Milo',
  slug: 'milo-maltipoo-dubai',
  breed_name: 'Maltipoo',
  age_months: 2,
  gender: 'male',
  color: 'Cream Apricot',
  price_aed: 7500,
  origin: 'local',
  status: 'available',
  primary_image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800',
  description: 'Playful and hypoallergenic teddy-bear face.',
  has_video: true,
};

const renderWithRouter = (ui) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe('PuppyCard Component', () => {
  it('renders puppy details, name, breed, age, and formatted price', () => {
    renderWithRouter(<PuppyCard puppy={mockPuppy} />);

    expect(screen.getByText('Milo')).toBeInTheDocument();
    expect(screen.getByText('Maltipoo')).toBeInTheDocument();
    expect(screen.getByText(/2 Months/i)).toBeInTheDocument();
    expect(screen.getByText(/Boy/i)).toBeInTheDocument();
    expect(screen.getByText(/AED 7,500/i)).toBeInTheDocument();
  });

  it('displays status pill as Available and calls onEnquire on click', () => {
    const handleEnquire = vi.fn();
    renderWithRouter(<PuppyCard puppy={mockPuppy} onEnquire={handleEnquire} />);

    expect(screen.getByText('Available')).toBeInTheDocument();

    const enquireBtn = screen.getByRole('button', { name: /enquire about milo/i });
    expect(enquireBtn).not.toBeDisabled();
    fireEvent.click(enquireBtn);

    expect(handleEnquire).toHaveBeenCalledTimes(1);
    expect(handleEnquire).toHaveBeenCalledWith(mockPuppy);
  });

  it('disables enquire button and indicates unavailable when puppy status is sold', () => {
    const soldPuppy = { ...mockPuppy, status: 'sold' };
    renderWithRouter(<PuppyCard puppy={soldPuppy} />);

    expect(screen.getByText('Gone Home')).toBeInTheDocument();
    const btn = screen.getByRole('button');
    expect(btn).toBeDisabled();
    expect(btn).toHaveTextContent(/unavailable/i);
  });
});

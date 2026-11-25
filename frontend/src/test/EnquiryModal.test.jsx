import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import EnquiryModal from '../components/forms/EnquiryModal';
import * as client from '../api/client';

vi.mock('../api/client', () => ({
  createEnquiry: vi.fn(),
  default: {},
}));

const mockPuppy = {
  id: 2,
  name: 'Bella',
  breed_name: 'French Bulldog',
  price_aed: 9500,
  status: 'available',
};

describe('EnquiryModal Component', () => {
  it('renders modal with puppy details when isOpen is true', () => {
    render(<EnquiryModal puppy={mockPuppy} isOpen={true} onClose={vi.fn()} />);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/Adoption Enquiry for Bella/i)).toBeInTheDocument();
    expect(screen.getByText(/AED 9,500/i)).toBeInTheDocument();
  });

  it('does not render when isOpen is false', () => {
    const { container } = render(<EnquiryModal puppy={mockPuppy} isOpen={false} onClose={vi.fn()} />);
    expect(container.firstChild).toBeNull();
  });

  it('shows validation errors when submitting blank required fields', async () => {
    render(<EnquiryModal puppy={mockPuppy} isOpen={true} onClose={vi.fn()} />);

    // Clear any pre-filled message
    const msgInput = screen.getByLabelText(/Adoption Note/i);
    fireEvent.change(msgInput, { target: { value: '' } });

    const submitBtn = screen.getByRole('button', { name: /send adoption enquiry/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/Full name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Valid phone\/WhatsApp number is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Valid email address is required/i)).toBeInTheDocument();
    });
  });

  it('submits successfully and presents confirmation screen', async () => {
    client.createEnquiry.mockResolvedValueOnce({ data: { id: 101, status: 'new' } });

    render(<EnquiryModal puppy={mockPuppy} isOpen={true} onClose={vi.fn()} />);

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Sara Al-Maktoum' } });
    fireEvent.change(screen.getByLabelText(/Phone \/ WhatsApp/i), { target: { value: '+971501234567' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), { target: { value: 'sara@example.ae' } });
    fireEvent.change(screen.getByLabelText(/Adoption Note/i), { target: { value: 'We would love to arrange a viewing this weekend.' } });

    const submitBtn = screen.getByRole('button', { name: /send adoption enquiry/i });
    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(screen.getByText(/Enquiry Received!/i)).toBeInTheDocument();
    });
    expect(client.createEnquiry).toHaveBeenCalledTimes(1);
  });
});

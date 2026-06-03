import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { PriorityBadge } from '../components/PriorityBadge';

describe('PriorityBadge Component Tests', () => {
  it('should render Low priority badge with correct class and text', () => {
    const { container } = render(<PriorityBadge priority="low" />);
    
    // Check text content
    expect(screen.getByText('Low')).toBeInTheDocument();
    
    // Check class name
    const badgeElement = container.querySelector('.priority-badge');
    expect(badgeElement).toHaveClass('badge-low');
    expect(badgeElement).not.toHaveClass('badge-urgent');
  });

  it('should render Urgent priority badge with correct class and text', () => {
    const { container } = render(<PriorityBadge priority="urgent" />);
    
    expect(screen.getByText('Urgent')).toBeInTheDocument();
    
    const badgeElement = container.querySelector('.priority-badge');
    expect(badgeElement).toHaveClass('badge-urgent');
    expect(badgeElement).not.toHaveClass('badge-low');
  });
});

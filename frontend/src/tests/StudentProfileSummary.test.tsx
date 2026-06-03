import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import React from 'react';
import { StudentProfileSummary } from '../components/StudentProfileSummary';
import type { Student } from '../types';

describe('StudentProfileSummary Component Tests', () => {
  const mockStudent: Student = {
    id: 'stu_001',
    name: 'Maya Patel',
    email: 'maya.patel@school.edu',
    grade: 11,
    gpa: 3.2,
    counselorId: 'csl_001',
    enrollmentStatus: 'at_risk',
  };

  it('renders student profile details correctly', () => {
    render(<StudentProfileSummary student={mockStudent} />);

    // Validate details render
    expect(screen.getByText('Maya Patel')).toBeInTheDocument();
    expect(screen.getByText('Grade 11')).toBeInTheDocument();
    expect(screen.getByText('maya.patel@school.edu')).toBeInTheDocument();
    expect(screen.getByText('csl_001')).toBeInTheDocument();

    // Validate Status Badge
    const statusBadge = screen.getByText('At Risk');
    expect(statusBadge).toBeInTheDocument();
    expect(statusBadge).toHaveClass('status-risk');
  });

  it('displays correct GPA details and calculates progress bar width correctly', () => {
    const { container } = render(<StudentProfileSummary student={mockStudent} />);

    // Validate GPA text
    expect(screen.getByText('3.20')).toBeInTheDocument();

    // Validate progress bar width matches 80% (3.2 / 4.0)
    const progressBar = container.querySelector('.gpa-progress-bar');
    expect(progressBar).toBeInTheDocument();
    expect(progressBar).toHaveStyle({ width: '80%' });
  });
});

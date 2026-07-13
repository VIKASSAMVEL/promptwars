import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import OrganizerView from '@/components/OrganizerView/OrganizerView';
import React from 'react';

describe('OrganizerView', () => {
  it('renders the dashboard statistics', () => {
    render(<OrganizerView />);
    
    // Check if key metrics are present
    expect(screen.getByText('Total Attendance')).toBeInTheDocument();
    expect(screen.getByText('Congestion Alerts')).toBeInTheDocument();
    expect(screen.getByText('Energy Efficiency')).toBeInTheDocument();
    
    // Check for GenAI insight block
    expect(screen.getByText('GenAI Operational Insight')).toBeInTheDocument();
    expect(screen.getByText(/AI Recommendation:/)).toBeInTheDocument();
  });
});

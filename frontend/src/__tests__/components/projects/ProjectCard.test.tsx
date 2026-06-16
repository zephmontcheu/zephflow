import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import ProjectCard from '@/components/projects/ProjectCard';
import type { Database as DBType } from '@/types/supabase';

type Project = DBType['public']['Tables']['projects']['Row'];

// Security: All project data is rendered via JSX expressions (no dangerouslySetInnerHTML).
// Asserting via getByText / getByRole validates safe XSS-free rendering.

const baseProject: Project = {
  id: 'proj-1',
  name: 'Test Pipeline',
  status: 'Active',
  agents_assigned: [],
  efficiency: 85,
  last_modified: new Date('2026-06-01T10:00:00Z').toISOString(),
};

describe('ProjectCard', () => {
  describe('renders project identity', () => {
    it('displays the project name', () => {
      render(<ProjectCard project={baseProject} />);
      expect(screen.getByRole('heading', { name: 'Test Pipeline' })).toBeInTheDocument();
    });

    it('displays the efficiency percentage', () => {
      render(<ProjectCard project={baseProject} />);
      expect(screen.getByText('85%')).toBeInTheDocument();
    });

    it('defaults efficiency to 0% when null', () => {
      render(<ProjectCard project={{ ...baseProject, efficiency: null }} />);
      expect(screen.getByText('0%')).toBeInTheDocument();
    });
  });

  describe('status badge', () => {
    it('shows "Active" badge for Active status', () => {
      render(<ProjectCard project={{ ...baseProject, status: 'Active' }} />);
      expect(screen.getByText('Active')).toBeInTheDocument();
    });

    it('shows animated pulse dot for Active status', () => {
      const { container } = render(<ProjectCard project={{ ...baseProject, status: 'Active' }} />);
      // The pulse dot is a span with animate-pulse class
      const pulseDot = container.querySelector('span.animate-pulse');
      expect(pulseDot).toBeInTheDocument();
    });

    it('shows "Blocked" badge for Blocked status', () => {
      render(<ProjectCard project={{ ...baseProject, status: 'Blocked' }} />);
      expect(screen.getByText('Blocked')).toBeInTheDocument();
    });

    it('does not show pulse dot for Blocked status', () => {
      const { container } = render(<ProjectCard project={{ ...baseProject, status: 'Blocked' }} />);
      const pulseDot = container.querySelector('span.animate-pulse');
      expect(pulseDot).not.toBeInTheDocument();
    });
  });

  describe('agents_assigned', () => {
    it('shows "No agents" when agents_assigned is empty', () => {
      render(<ProjectCard project={{ ...baseProject, agents_assigned: [] }} />);
      expect(screen.getByText('No agents')).toBeInTheDocument();
    });

    it('shows "No agents" when agents_assigned is null', () => {
      render(<ProjectCard project={{ ...baseProject, agents_assigned: null as unknown as string[] }} />);
      expect(screen.getByText('No agents')).toBeInTheDocument();
    });

    it('renders agent icon divs for each assigned agent', () => {
      const { container } = render(
        <ProjectCard project={{ ...baseProject, agents_assigned: ['analytics-bot', 'search-agent'] }} />
      );
      // Each agent renders a div with a lucide icon inside
      const agentDivs = container.querySelectorAll('div.w-8.h-8.rounded-full');
      expect(agentDivs).toHaveLength(2);
    });
  });
});

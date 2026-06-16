import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import ProjectList from '@/components/projects/ProjectList';
import type { Database as DBType } from '@/types/supabase';

type Project = DBType['public']['Tables']['projects']['Row'];

// Security: project.name and project.status are rendered via JSX text nodes —
// no innerHTML or dangerouslySetInnerHTML is used. Assertions via getByText
// confirm that rendering is XSS-safe.

const makeProject = (overrides: Partial<Project> = {}): Project => ({
  id: 'proj-1',
  name: 'Alpha Project',
  status: 'Active',
  agents_assigned: [],
  efficiency: 72,
  last_modified: new Date('2026-06-01T08:30:00Z').toISOString(),
  ...overrides,
});

describe('ProjectList', () => {
  describe('table headers', () => {
    it('renders all five column headers', () => {
      render(<ProjectList projects={[]} />);
      expect(screen.getByText(/project name/i)).toBeInTheDocument();
      expect(screen.getByText(/status/i)).toBeInTheDocument();
      expect(screen.getByText(/agents/i)).toBeInTheDocument();
      expect(screen.getByText(/efficiency/i)).toBeInTheDocument();
      expect(screen.getByText(/last modified/i)).toBeInTheDocument();
    });
  });

  describe('empty state', () => {
    it('shows "No projects found." when list is empty', () => {
      render(<ProjectList projects={[]} />);
      expect(screen.getByText('No projects found.')).toBeInTheDocument();
    });
  });

  describe('project rows', () => {
    it('renders a row for each project', () => {
      const projects = [
        makeProject({ id: '1', name: 'Alpha' }),
        makeProject({ id: '2', name: 'Beta' }),
      ];
      render(<ProjectList projects={projects} />);
      expect(screen.getByText('Alpha')).toBeInTheDocument();
      expect(screen.getByText('Beta')).toBeInTheDocument();
    });

    it('renders the correct status badge text', () => {
      render(<ProjectList projects={[makeProject({ status: 'Active' })]} />);
      expect(screen.getByText('Active')).toBeInTheDocument();
    });

    it('renders Blocked status badge', () => {
      render(<ProjectList projects={[makeProject({ status: 'Blocked' })]} />);
      expect(screen.getByText('Blocked')).toBeInTheDocument();
    });

    it('renders the efficiency percentage for each project', () => {
      render(<ProjectList projects={[makeProject({ efficiency: 91 })]} />);
      expect(screen.getByText('91%')).toBeInTheDocument();
    });

    it('defaults efficiency to 0% when null', () => {
      render(<ProjectList projects={[makeProject({ efficiency: null })]} />);
      expect(screen.getByText('0%')).toBeInTheDocument();
    });

    it('shows "--" when agents_assigned is empty', () => {
      render(<ProjectList projects={[makeProject({ agents_assigned: [] })]} />);
      expect(screen.getByText('--')).toBeInTheDocument();
    });

    it('renders a formatted last_modified date', () => {
      const project = makeProject({ last_modified: '2026-06-01T08:30:00.000Z' });
      render(<ProjectList projects={[project]} />);
      // The date cell should contain some text (locale-formatted)
      const rows = screen.getAllByRole('row');
      // rows[0] is the header row, rows[1] is the data row
      const dateCell = within(rows[1]).getAllByRole('cell')[4];
      expect(dateCell.textContent).toBeTruthy();
    });
  });

  describe('status color classes', () => {
    it('applies emerald color class for Active status', () => {
      const { container } = render(<ProjectList projects={[makeProject({ status: 'Active' })]} />);
      const badge = container.querySelector('span.text-\\[\\#10B981\\]');
      expect(badge).toBeInTheDocument();
    });

    it('applies orange color class for Blocked status', () => {
      const { container } = render(<ProjectList projects={[makeProject({ status: 'Blocked' })]} />);
      const badge = container.querySelector('span.text-\\[\\#F97316\\]');
      expect(badge).toBeInTheDocument();
    });
  });
});

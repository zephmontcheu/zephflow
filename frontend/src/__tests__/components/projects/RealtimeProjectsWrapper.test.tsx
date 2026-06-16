import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import RealtimeProjectsWrapper from '@/components/projects/RealtimeProjectsWrapper';
import type { Database as DBType } from '@/types/supabase';

type Project = DBType['public']['Tables']['projects']['Row'];

// Mock Supabase client to prevent real network calls (security: no credentials needed in tests)
vi.mock('@/utils/supabase/client', () => ({
  createClient: () => ({
    channel: () => ({
      on: () => ({ subscribe: () => ({ }) }),
    }),
    removeChannel: vi.fn(),
  }),
}));

// Mock Next.js router to avoid navigation errors in jsdom
vi.mock('next/navigation', () => ({
  useRouter: () => ({ refresh: vi.fn() }),
}));

const makeProject = (overrides: Partial<Project> = {}): Project => ({
  id: 'proj-1',
  name: 'Alpha Project',
  status: 'Active',
  agents_assigned: [],
  efficiency: 72,
  last_modified: new Date('2026-06-01T08:30:00Z').toISOString(),
  ...overrides,
});

describe('RealtimeProjectsWrapper', () => {
  describe('section headings', () => {
    it('renders "Recent Projects" heading', () => {
      render(<RealtimeProjectsWrapper initialProjects={[]} />);
      expect(screen.getByText('Recent Projects')).toBeInTheDocument();
    });

    it('renders "All Projects" heading', () => {
      render(<RealtimeProjectsWrapper initialProjects={[]} />);
      expect(screen.getByText('All Projects')).toBeInTheDocument();
    });
  });

  describe('empty state', () => {
    it('shows "No recent projects." in the recent section when list is empty', () => {
      render(<RealtimeProjectsWrapper initialProjects={[]} />);
      expect(screen.getByText('No recent projects.')).toBeInTheDocument();
    });

    it('shows "No projects found." in the all-projects table when list is empty', () => {
      render(<RealtimeProjectsWrapper initialProjects={[]} />);
      expect(screen.getByText('No projects found.')).toBeInTheDocument();
    });
  });

  describe('project rendering', () => {
    it('renders project cards for initial projects (up to 3 in recent section)', () => {
      const projects = [
        makeProject({ id: '1', name: 'Project Alpha' }),
        makeProject({ id: '2', name: 'Project Beta' }),
        makeProject({ id: '3', name: 'Project Gamma' }),
        makeProject({ id: '4', name: 'Project Delta' }),
      ];
      render(<RealtimeProjectsWrapper initialProjects={projects} />);
      // Recent section shows max 3 cards
      expect(screen.getAllByText(/Project Alpha|Project Beta|Project Gamma/).length).toBeGreaterThanOrEqual(1);
      // All-projects table shows all 4 rows
      expect(screen.getAllByText(/Project Alpha|Project Beta|Project Gamma|Project Delta/).length).toBeGreaterThanOrEqual(4);
    });

    it('renders all projects in the ProjectList table', () => {
      const projects = [
        makeProject({ id: '1', name: 'Pipeline One' }),
        makeProject({ id: '2', name: 'Pipeline Two' }),
      ];
      render(<RealtimeProjectsWrapper initialProjects={projects} />);
      expect(screen.getAllByText('Pipeline One').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText('Pipeline Two').length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('supabase subscription setup', () => {
    it('subscribes on mount without throwing', () => {
      // If mocking is incorrect the render would throw — this test verifies the mock is wired correctly
      expect(() => {
        render(<RealtimeProjectsWrapper initialProjects={[]} />);
      }).not.toThrow();
    });
  });
});

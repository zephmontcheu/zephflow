import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CreateProjectPage from '@/app/projects/new/page';

// Mock the server action — it runs server-side, not in jsdom.
// Security: no real Supabase calls or auth tokens involved in unit tests.
const mockCreateProject = vi.fn();
vi.mock('@/app/projects/actions', () => ({
  createProject: (...args: unknown[]) => mockCreateProject(...args),
}));

// Mock Next.js router
const mockPush = vi.fn();
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: mockPush }),
}));

describe('CreateProjectPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockCreateProject.mockResolvedValue({ id: 'new-proj-1', name: 'Test' });
  });

  describe('initial render', () => {
    it('renders the "Create Project" heading', () => {
      render(<CreateProjectPage />);
      expect(screen.getByRole('heading', { name: /create project/i })).toBeInTheDocument();
    });

    it('renders the descriptive subtitle', () => {
      render(<CreateProjectPage />);
      expect(screen.getByText(/define your next intelligent workflow/i)).toBeInTheDocument();
    });

    it('renders the Project Name input field', () => {
      render(<CreateProjectPage />);
      expect(screen.getByPlaceholderText(/e\.g\. data pipeline refactor/i)).toBeInTheDocument();
    });

    it('renders the Description input field', () => {
      render(<CreateProjectPage />);
      expect(screen.getByPlaceholderText(/briefly describe the goal/i)).toBeInTheDocument();
    });

    it('renders the Task Definition textarea', () => {
      render(<CreateProjectPage />);
      expect(screen.getByPlaceholderText(/describe your task details/i)).toBeInTheDocument();
    });
  });

  describe('Start button state', () => {
    it('is disabled when both name and task are empty', () => {
      render(<CreateProjectPage />);
      const startBtn = screen.getByRole('button', { name: /start/i });
      expect(startBtn).toBeDisabled();
    });

    it('is disabled when only project name is filled', async () => {
      const user = userEvent.setup();
      render(<CreateProjectPage />);
      await user.type(screen.getByPlaceholderText(/e\.g\. data pipeline refactor/i), 'My Project');
      expect(screen.getByRole('button', { name: /start/i })).toBeDisabled();
    });

    it('is disabled when only task definition is filled', async () => {
      const user = userEvent.setup();
      render(<CreateProjectPage />);
      await user.type(screen.getByPlaceholderText(/describe your task details/i), 'Do the thing');
      expect(screen.getByRole('button', { name: /start/i })).toBeDisabled();
    });

    it('is enabled when both name and task definition are filled', async () => {
      const user = userEvent.setup();
      render(<CreateProjectPage />);
      await user.type(screen.getByPlaceholderText(/e\.g\. data pipeline refactor/i), 'My Project');
      await user.type(screen.getByPlaceholderText(/describe your task details/i), 'Do the thing');
      expect(screen.getByRole('button', { name: /start/i })).not.toBeDisabled();
    });
  });

  describe('form submission', () => {
    it('calls createProject with name, description, and taskDefinition on submit', async () => {
      const user = userEvent.setup();
      render(<CreateProjectPage />);
      await user.type(screen.getByPlaceholderText(/e\.g\. data pipeline refactor/i), 'Pipeline X');
      await user.type(screen.getByPlaceholderText(/briefly describe the goal/i), 'A test pipeline');
      await user.type(screen.getByPlaceholderText(/describe your task details/i), 'Refactor all things');
      await user.click(screen.getByRole('button', { name: /start/i }));

      await waitFor(() => {
        expect(mockCreateProject).toHaveBeenCalledWith('Pipeline X', 'A test pipeline', 'Refactor all things');
      });
    });

    it('navigates to /dashboard on successful submission', async () => {
      const user = userEvent.setup();
      render(<CreateProjectPage />);
      await user.type(screen.getByPlaceholderText(/e\.g\. data pipeline refactor/i), 'Pipeline X');
      await user.type(screen.getByPlaceholderText(/describe your task details/i), 'Refactor');
      await user.click(screen.getByRole('button', { name: /start/i }));

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith('/dashboard');
      });
    });

    it('shows "Starting..." text while submitting', async () => {
      // Make createProject hang briefly so we can catch the loading state
      mockCreateProject.mockImplementation(() => new Promise((resolve) => setTimeout(resolve, 100)));
      const user = userEvent.setup();
      render(<CreateProjectPage />);
      await user.type(screen.getByPlaceholderText(/e\.g\. data pipeline refactor/i), 'Pipeline X');
      await user.type(screen.getByPlaceholderText(/describe your task details/i), 'Task');
      await user.click(screen.getByRole('button', { name: /start/i }));

      expect(screen.getByText(/starting\.\.\./i)).toBeInTheDocument();
    });
  });

  describe('predefined workflow buttons', () => {
    it('renders the "Auto" workflow button', () => {
      render(<CreateProjectPage />);
      expect(screen.getByRole('button', { name: /auto/i })).toBeInTheDocument();
    });

    it('renders the "Fix a bug" workflow button', () => {
      render(<CreateProjectPage />);
      expect(screen.getByRole('button', { name: /fix a bug/i })).toBeInTheDocument();
    });

    it('renders the "Spec first" workflow button', () => {
      render(<CreateProjectPage />);
      expect(screen.getByRole('button', { name: /spec first/i })).toBeInTheDocument();
    });

    it('renders the "Requirements first" workflow button', () => {
      render(<CreateProjectPage />);
      expect(screen.getByRole('button', { name: /requirements first/i })).toBeInTheDocument();
    });

    it('renders the "Multi-model" workflow button with BETA badge', () => {
      render(<CreateProjectPage />);
      expect(screen.getByRole('button', { name: /multi-model/i })).toBeInTheDocument();
      expect(screen.getByText('BETA')).toBeInTheDocument();
    });
  });

  describe('security', () => {
    it('does not call console.log with user data objects', async () => {
      const consoleSpy = vi.spyOn(console, 'log');
      const user = userEvent.setup();
      render(<CreateProjectPage />);
      await user.type(screen.getByPlaceholderText(/e\.g\. data pipeline refactor/i), 'Pipeline X');
      await user.type(screen.getByPlaceholderText(/describe your task details/i), 'Task');
      await user.click(screen.getByRole('button', { name: /start/i }));
      await waitFor(() => expect(mockPush).toHaveBeenCalled());

      // No console.log calls should have leaked user data
      const sensitiveCallArgs = consoleSpy.mock.calls.filter(
        (args) => args.some((a) => typeof a === 'object' && a !== null)
      );
      expect(sensitiveCallArgs).toHaveLength(0);
      consoleSpy.mockRestore();
    });
  });
});

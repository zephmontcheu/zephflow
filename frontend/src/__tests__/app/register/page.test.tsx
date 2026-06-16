import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RegistrationPage from '@/app/register/page';

// Security: Supabase auth calls are mocked — no real credentials are sent.
// Assertions verify correct data is passed, not leaked via console or DOM.

const mockSignUp = vi.fn();

vi.mock('@/utils/supabase/client', () => ({
  createClient: () => ({
    auth: {
      signUp: (...args: unknown[]) => mockSignUp(...args),
    },
  }),
}));

describe('RegistrationPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockSignUp.mockResolvedValue({ error: null });
  });

  describe('initial render', () => {
    it('renders "Join Zephflow" heading', () => {
      render(<RegistrationPage />);
      expect(screen.getByRole('heading', { name: /join zephflow/i })).toBeInTheDocument();
    });

    it('renders the Full Name field', () => {
      render(<RegistrationPage />);
      expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    });

    it('renders the Work Email field', () => {
      render(<RegistrationPage />);
      expect(screen.getByLabelText(/work email/i)).toBeInTheDocument();
    });

    it('renders the Company field', () => {
      render(<RegistrationPage />);
      expect(screen.getByLabelText(/company/i)).toBeInTheDocument();
    });

    it('renders the Password field', () => {
      render(<RegistrationPage />);
      expect(screen.getByLabelText(/^password$/i)).toBeInTheDocument();
    });

    it('Company field does not have required attribute', () => {
      render(<RegistrationPage />);
      const companyInput = screen.getByLabelText(/company/i);
      expect(companyInput).not.toHaveAttribute('required');
    });

    it('Password field is type "password" by default', () => {
      render(<RegistrationPage />);
      expect(screen.getByLabelText(/^password$/i)).toHaveAttribute('type', 'password');
    });

    it('renders "Create Account" submit button', () => {
      render(<RegistrationPage />);
      expect(screen.getByRole('button', { name: /create account/i })).toBeInTheDocument();
    });

    it('renders "Log in" link pointing to /login', () => {
      render(<RegistrationPage />);
      const loginLink = screen.getByRole('link', { name: /log in/i });
      expect(loginLink).toHaveAttribute('href', '/login');
    });
  });

  describe('password visibility toggle', () => {
    it('reveals password when eye toggle is clicked', async () => {
      const user = userEvent.setup();
      render(<RegistrationPage />);
      const passwordInput = screen.getByLabelText(/^password$/i);
      // Find the toggle button (the Eye icon button)
      const toggleBtn = screen.getByRole('button', { name: '' }); // eye icon has no text
      await user.click(toggleBtn);
      expect(passwordInput).toHaveAttribute('type', 'text');
    });

    it('hides password when eye toggle is clicked twice', async () => {
      const user = userEvent.setup();
      render(<RegistrationPage />);
      const passwordInput = screen.getByLabelText(/^password$/i);
      const toggleBtn = screen.getByRole('button', { name: '' });
      await user.click(toggleBtn); // reveal
      await user.click(toggleBtn); // hide
      expect(passwordInput).toHaveAttribute('type', 'password');
    });
  });

  describe('form submission', () => {
    const fillAndSubmit = async (overrides: {
      fullName?: string;
      email?: string;
      password?: string;
      company?: string;
    } = {}) => {
      const user = userEvent.setup();
      render(<RegistrationPage />);
      await user.type(screen.getByLabelText(/full name/i), overrides.fullName ?? 'Jane Doe');
      await user.type(screen.getByLabelText(/work email/i), overrides.email ?? 'jane@example.com');
      if (overrides.company) {
        await user.type(screen.getByLabelText(/company/i), overrides.company);
      }
      await user.type(screen.getByLabelText(/^password$/i), overrides.password ?? 'Password1!');
      await user.click(screen.getByRole('button', { name: /create account/i }));
    };

    it('calls signUp with email, password, full_name, and company', async () => {
      await fillAndSubmit({ company: 'Acme' });
      await waitFor(() => {
        expect(mockSignUp).toHaveBeenCalledWith({
          email: 'jane@example.com',
          password: 'Password1!',
          options: {
            data: {
              full_name: 'Jane Doe',
              company: 'Acme',
            },
          },
        });
      });
    });

    it('shows "Creating Account…" loading text while submitting', async () => {
      mockSignUp.mockImplementation(() => new Promise((r) => setTimeout(r, 200)));
      const user = userEvent.setup();
      render(<RegistrationPage />);
      await user.type(screen.getByLabelText(/full name/i), 'Jane');
      await user.type(screen.getByLabelText(/work email/i), 'jane@example.com');
      await user.type(screen.getByLabelText(/^password$/i), 'Password1!');
      await user.click(screen.getByRole('button', { name: /create account/i }));
      expect(screen.getByText(/creating account/i)).toBeInTheDocument();
    });

    it('shows success state "Check your email" after sign-up', async () => {
      await fillAndSubmit();
      await waitFor(() => {
        expect(screen.getByText(/check your email/i)).toBeInTheDocument();
      });
    });

    it('shows verification link message in success state', async () => {
      await fillAndSubmit();
      await waitFor(() => {
        expect(
          screen.getByText(/verification link to your inbox/i)
        ).toBeInTheDocument();
      });
    });

    it('shows error message when signUp fails', async () => {
      mockSignUp.mockResolvedValue({ error: { message: 'Email already registered' } });
      await fillAndSubmit();
      await waitFor(() => {
        expect(screen.getByText('Email already registered')).toBeInTheDocument();
      });
    });

    it('does not show success state when signUp fails', async () => {
      mockSignUp.mockResolvedValue({ error: { message: 'Email already registered' } });
      await fillAndSubmit();
      await waitFor(() => expect(screen.getByText('Email already registered')).toBeInTheDocument());
      expect(screen.queryByText(/check your email/i)).not.toBeInTheDocument();
    });
  });

  describe('success state navigation', () => {
    it('renders "Back to registration" button in success state', async () => {
      const user = userEvent.setup();
      render(<RegistrationPage />);
      await user.type(screen.getByLabelText(/full name/i), 'Jane');
      await user.type(screen.getByLabelText(/work email/i), 'jane@example.com');
      await user.type(screen.getByLabelText(/^password$/i), 'Password1!');
      await user.click(screen.getByRole('button', { name: /create account/i }));
      await waitFor(() => expect(screen.getByText(/check your email/i)).toBeInTheDocument());
      expect(screen.getByRole('button', { name: /back to registration/i })).toBeInTheDocument();
    });

    it('clicking "Back to registration" restores the form', async () => {
      const user = userEvent.setup();
      render(<RegistrationPage />);
      await user.type(screen.getByLabelText(/full name/i), 'Jane');
      await user.type(screen.getByLabelText(/work email/i), 'jane@example.com');
      await user.type(screen.getByLabelText(/^password$/i), 'Password1!');
      await user.click(screen.getByRole('button', { name: /create account/i }));
      await waitFor(() => expect(screen.getByText(/check your email/i)).toBeInTheDocument());
      await user.click(screen.getByRole('button', { name: /back to registration/i }));
      expect(screen.getByRole('heading', { name: /join zephflow/i })).toBeInTheDocument();
    });
  });

  describe('security', () => {
    it('does not log the password to console.log', async () => {
      const logSpy = vi.spyOn(console, 'log').mockImplementation(() => {});
      const user = userEvent.setup();
      render(<RegistrationPage />);
      await user.type(screen.getByLabelText(/full name/i), 'Jane');
      await user.type(screen.getByLabelText(/work email/i), 'jane@example.com');
      await user.type(screen.getByLabelText(/^password$/i), 'top-secret-pw');
      await user.click(screen.getByRole('button', { name: /create account/i }));
      await waitFor(() => expect(screen.getByText(/check your email/i)).toBeInTheDocument());

      const leaked = logSpy.mock.calls.filter((args) =>
        args.some((a) => typeof a === 'string' && a.includes('top-secret-pw'))
      );
      expect(leaked).toHaveLength(0);
      logSpy.mockRestore();
    });
  });
});

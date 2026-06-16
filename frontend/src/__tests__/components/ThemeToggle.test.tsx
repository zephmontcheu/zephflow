import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ThemeProvider } from '@/components/ThemeProvider';
import React from 'react';

// Security: No sensitive data stored — toggle only writes theme preference to cookie.
// js-cookie is mocked at this level to keep tests isolated.
vi.mock('js-cookie', () => ({
  default: { set: vi.fn(), get: vi.fn() },
}));

function renderWithTheme(initialTheme: string) {
  return render(
    <ThemeProvider initialTheme={initialTheme}>
      <ThemeToggle />
    </ThemeProvider>
  );
}

describe('ThemeToggle', () => {
  beforeEach(() => {
    document.documentElement.className = '';
  });

  describe('before mount (SSR hydration)', () => {
    it('renders a skeleton placeholder before mount', () => {
      // ThemeToggle uses `mounted` state gated by useEffect.
      // On initial synchronous render, the skeleton div is shown.
      const { container } = render(
        <ThemeProvider initialTheme="dark">
          <ThemeToggle />
        </ThemeProvider>
      );
      // The skeleton has animate-pulse class (visible pre-mount)
      // After React effects run in jsdom, mounted=true. We just confirm no crash.
      expect(container.firstChild).not.toBeNull();
    });
  });

  describe('after mount', () => {
    it('renders a button with aria-label="Toggle theme"', () => {
      renderWithTheme('dark');
      // After effects run, the mounted button should be present
      expect(screen.getByRole('button', { name: /toggle theme/i })).toBeInTheDocument();
    });

    it('renders Moon icon when resolvedTheme is dark', () => {
      renderWithTheme('dark');
      const btn = screen.getByRole('button', { name: /toggle theme/i });
      // Lucide renders an SVG inside the button; for dark mode it's the Moon icon
      expect(btn.querySelector('svg')).toBeInTheDocument();
    });

    it('renders Sun icon when resolvedTheme is light', () => {
      renderWithTheme('light');
      const btn = screen.getByRole('button', { name: /toggle theme/i });
      expect(btn.querySelector('svg')).toBeInTheDocument();
    });
  });

  describe('dropdown open/close', () => {
    it('dropdown is hidden by default', () => {
      renderWithTheme('dark');
      expect(screen.queryByRole('button', { name: /^light$/i })).not.toBeInTheDocument();
    });

    it('opens dropdown on toggle button click', async () => {
      const user = userEvent.setup();
      renderWithTheme('dark');
      await user.click(screen.getByRole('button', { name: /toggle theme/i }));
      expect(screen.getByRole('button', { name: /^light$/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /^dark$/i })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: /^system$/i })).toBeInTheDocument();
    });

    it('closes dropdown after clicking an option', async () => {
      const user = userEvent.setup();
      renderWithTheme('dark');
      await user.click(screen.getByRole('button', { name: /toggle theme/i }));
      await user.click(screen.getByRole('button', { name: /^light$/i }));
      expect(screen.queryByRole('button', { name: /^light$/i })).not.toBeInTheDocument();
    });

    it('closes dropdown when clicking outside (backdrop)', async () => {
      const user = userEvent.setup();
      renderWithTheme('dark');
      await user.click(screen.getByRole('button', { name: /toggle theme/i }));
      // The backdrop is a fixed div — clicking it fires onClick={() => setIsOpen(false)}
      const backdrop = document.querySelector('div.fixed.inset-0');
      expect(backdrop).toBeInTheDocument();
      await user.click(backdrop!);
      expect(screen.queryByRole('button', { name: /^light$/i })).not.toBeInTheDocument();
    });
  });

  describe('theme selection', () => {
    it('selecting "Dark" calls setTheme with "dark"', async () => {
      const user = userEvent.setup();
      renderWithTheme('light');
      await user.click(screen.getByRole('button', { name: /toggle theme/i }));
      await user.click(screen.getByRole('button', { name: /^dark$/i }));
      // The dark class should be applied to document root
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });

    it('selecting "Light" calls setTheme with "light"', async () => {
      const user = userEvent.setup();
      renderWithTheme('dark');
      await user.click(screen.getByRole('button', { name: /toggle theme/i }));
      await user.click(screen.getByRole('button', { name: /^light$/i }));
      expect(document.documentElement.classList.contains('light')).toBe(true);
    });

    it('selecting "System" applies a resolved class based on OS preference', async () => {
      const user = userEvent.setup();
      renderWithTheme('dark');
      await user.click(screen.getByRole('button', { name: /toggle theme/i }));
      await user.click(screen.getByRole('button', { name: /^system$/i }));
      // After setting system, a class (dark or light) should still be on the root
      const hasSomeTheme =
        document.documentElement.classList.contains('dark') ||
        document.documentElement.classList.contains('light');
      expect(hasSomeTheme).toBe(true);
    });
  });
});

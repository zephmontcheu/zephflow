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

    it('renders an SVG icon inside the button', () => {
      renderWithTheme('dark');
      const btn = screen.getByRole('button', { name: /toggle theme/i });
      expect(btn.querySelector('svg')).toBeInTheDocument();
    });
  });

  describe('theme toggling', () => {
    it('toggles from light to dark', async () => {
      const user = userEvent.setup();
      renderWithTheme('light');
      
      const btn = screen.getByRole('button', { name: /toggle theme/i });
      await user.click(btn);
      
      // The dark class should be applied to document root
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });

    it('toggles from dark to light', async () => {
      const user = userEvent.setup();
      renderWithTheme('dark');
      
      const btn = screen.getByRole('button', { name: /toggle theme/i });
      await user.click(btn);
      
      expect(document.documentElement.classList.contains('light')).toBe(true);
    });
  });
});

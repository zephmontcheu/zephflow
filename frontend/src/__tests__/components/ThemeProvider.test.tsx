import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, useTheme } from '@/components/ThemeProvider';
import React from 'react';

// Security: Theme preference stored in cookie (not localStorage) — validated below.
// js-cookie is mocked to inspect cookie writes without browser storage.
const mockSet = vi.fn();
vi.mock('js-cookie', () => ({
  default: { set: (...args: unknown[]) => mockSet(...args), get: vi.fn() },
}));

// Helper component to read context values
function ThemeConsumer() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <span data-testid="resolved">{resolvedTheme}</span>
      <button onClick={() => setTheme('dark')}>Set Dark</button>
      <button onClick={() => setTheme('light')}>Set Light</button>
      <button onClick={() => setTheme('system')}>Set System</button>
    </div>
  );
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Reset html classes between tests
    document.documentElement.className = '';
  });

  afterEach(() => {
    document.documentElement.className = '';
  });

  describe('context values', () => {
    it('provides "system" as default theme', () => {
      render(
        <ThemeProvider>
          <ThemeConsumer />
        </ThemeProvider>
      );
      expect(screen.getByTestId('theme').textContent).toBe('system');
    });

    it('provides the initialTheme prop as current theme', () => {
      render(
        <ThemeProvider initialTheme="dark">
          <ThemeConsumer />
        </ThemeProvider>
      );
      expect(screen.getByTestId('theme').textContent).toBe('dark');
    });

    it('resolves "dark" initialTheme to resolvedTheme="dark"', () => {
      render(
        <ThemeProvider initialTheme="dark">
          <ThemeConsumer />
        </ThemeProvider>
      );
      expect(screen.getByTestId('resolved').textContent).toBe('dark');
    });

    it('resolves "light" initialTheme to resolvedTheme="light"', () => {
      render(
        <ThemeProvider initialTheme="light">
          <ThemeConsumer />
        </ThemeProvider>
      );
      expect(screen.getByTestId('resolved').textContent).toBe('light');
    });
  });

  describe('setTheme', () => {
    it('updates theme state when setTheme is called', async () => {
      const user = userEvent.setup();
      render(
        <ThemeProvider initialTheme="light">
          <ThemeConsumer />
        </ThemeProvider>
      );
      await user.click(screen.getByRole('button', { name: 'Set Dark' }));
      expect(screen.getByTestId('theme').textContent).toBe('dark');
    });

    it('adds "dark" class to documentElement when dark theme is set', async () => {
      const user = userEvent.setup();
      render(
        <ThemeProvider initialTheme="light">
          <ThemeConsumer />
        </ThemeProvider>
      );
      await user.click(screen.getByRole('button', { name: 'Set Dark' }));
      expect(document.documentElement.classList.contains('dark')).toBe(true);
    });

    it('adds "light" class to documentElement when light theme is set', async () => {
      const user = userEvent.setup();
      render(
        <ThemeProvider initialTheme="dark">
          <ThemeConsumer />
        </ThemeProvider>
      );
      await user.click(screen.getByRole('button', { name: 'Set Light' }));
      expect(document.documentElement.classList.contains('light')).toBe(true);
    });
  });

  describe('cookie persistence', () => {
    it('calls Cookies.set with the theme value on theme change', async () => {
      const user = userEvent.setup();
      render(
        <ThemeProvider initialTheme="light">
          <ThemeConsumer />
        </ThemeProvider>
      );
      await user.click(screen.getByRole('button', { name: 'Set Dark' }));
      expect(mockSet).toHaveBeenCalledWith('theme', 'dark', expect.objectContaining({ path: '/' }));
    });

    it('stores theme in cookie — NOT in localStorage (security)', async () => {
      const localStorageSpy = vi.spyOn(Storage.prototype, 'setItem');
      const user = userEvent.setup();
      render(
        <ThemeProvider initialTheme="light">
          <ThemeConsumer />
        </ThemeProvider>
      );
      await user.click(screen.getByRole('button', { name: 'Set Dark' }));
      // localStorage must never be used for theme/session data
      expect(localStorageSpy).not.toHaveBeenCalledWith('theme', expect.anything());
      localStorageSpy.mockRestore();
    });
  });

  describe('useTheme outside ThemeProvider', () => {
    it('throws an error when used outside ThemeProvider', () => {
      // Suppress React error boundary noise
      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
      expect(() => {
        render(<ThemeConsumer />);
      }).toThrow('useTheme must be used within a ThemeProvider');
      consoleSpy.mockRestore();
    });
  });
});

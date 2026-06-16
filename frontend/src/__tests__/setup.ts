import '@testing-library/jest-dom';

// jsdom does not implement window.matchMedia — stub it so ThemeProvider's
// system-theme detection works in tests without throwing.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false, // default: simulate a light-mode OS preference
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

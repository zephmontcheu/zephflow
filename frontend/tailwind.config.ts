import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      'colors': {
          'on-surface-variant': '#46464a',
          'emerald-pulse-start': '#10B981',
          'surface-bright': '#fdf8f8',
          'sunset-vibe-start': '#F97316',
          'outline-variant': '#c7c6ca',
          'tertiary-fixed-dim': '#cec4c2',
          'inverse-on-surface': '#f4f0ef',
          'primary': '#030304',
          'background': '#fdf8f8',
          'on-secondary-fixed': '#1b1c1a',
          'electric-aura-start': '#2A81FF',
          'surface': '#fdf8f8',
          'on-tertiary-fixed': '#1f1a19',
          'surface-container-highest': '#e5e2e1',
          'secondary-container': '#e0e0dc',
          'surface-container-lowest': '#ffffff',
          'on-surface': '#1c1b1b',
          'surface-dim': '#ddd9d9',
          'primary-container': '#1d1d1f',
          'error': '#ba1a1a',
          'tertiary': '#040302',
          'tertiary-container': '#211c1b',
          'surface-container-low': '#f7f3f2',
          'on-primary-container': '#868587',
          'secondary-fixed-dim': '#c7c7c3',
          'inverse-surface': '#313030',
          'on-secondary': '#ffffff',
          'on-secondary-fixed-variant': '#464744',
          'glass-surface': 'rgba(255, 255, 255, 0.7)',
          'on-tertiary-fixed-variant': '#4c4544',
          'tertiary-fixed': '#ebe0de',
          'on-background': '#1c1b1b',
          'muted-slate': '#6B7280',
          'glass-border': 'rgba(255, 255, 255, 0.4)',
          'primary-fixed': '#e4e2e4',
          'on-primary-fixed': '#1b1b1d',
          'error-container': '#ffdad6',
          'sunset-vibe-end': '#EC4899',
          'secondary-fixed': '#e3e2df',
          'emerald-pulse-end': '#14B8A6',
          'on-tertiary': '#ffffff',
          'primary-fixed-dim': '#c8c6c8',
          'on-error-container': '#93000a',
          'surface-tint': '#5f5e60',
          'on-primary': '#ffffff',
          'surface-container-high': '#ebe7e7',
          'electric-aura-end': '#A855F7',
          'surface-container': '#f1edec',
          'on-primary-fixed-variant': '#474649',
          'on-secondary-container': '#626360',
          'secondary': '#5e5f5c',
          'on-tertiary-container': '#8c8382',
          'on-error': '#ffffff',
          'outline': '#77767b',
          'inverse-primary': '#c8c6c8',
          'surface-variant': '#e5e2e1'
      },
      'borderRadius': {
          'DEFAULT': '0.25rem',
          'lg': '0.5rem',
          'xl': '0.75rem',
          'full': '9999px',
          '2xl': '1rem',
          '3xl': '2rem'
      },
      'spacing': {
          'xl': '64px',
          'sm': '12px',
          'container-max': '1200px',
          'md': '24px',
          'gutter': '24px',
          'lg': '40px',
          'base': '8px',
          'xs': '4px'
      },
      'fontFamily': {
          'headline-sm': ['Inter'],
          'display-mobile': ['Inter'],
          'body-lg': ['Inter'],
          'display': ['Inter'],
          'label-caps': ['Inter'],
          'caption': ['Inter'],
          'headline-md': ['Inter'],
          'headline-lg': ['Inter'],
          'body-md': ['Inter']
      },
      'fontSize': {
          'headline-sm': ['24px', {'lineHeight': '1.4', 'letterSpacing': '-0.02em', 'fontWeight': '600'}],
          'display-mobile': ['48px', {'lineHeight': '1.1', 'letterSpacing': '-0.04em', 'fontWeight': '800'}],
          'body-lg': ['18px', {'lineHeight': '1.6', 'letterSpacing': '-0.01em', 'fontWeight': '400'}],
          'display': ['80px', {'lineHeight': '1.1', 'letterSpacing': '-0.04em', 'fontWeight': '800'}],
          'label-caps': ['12px', {'lineHeight': '1', 'letterSpacing': '0.05em', 'fontWeight': '600'}],
          'caption': ['13px', {'lineHeight': '1.4', 'letterSpacing': '0', 'fontWeight': '500'}],
          'headline-md': ['32px', {'lineHeight': '1.3', 'letterSpacing': '-0.02em', 'fontWeight': '700'}],
          'headline-lg': ['48px', {'lineHeight': '1.2', 'letterSpacing': '-0.03em', 'fontWeight': '700'}],
          'body-md': ['16px', {'lineHeight': '1.6', 'letterSpacing': '0', 'fontWeight': '400'}]
      }
    }
  }
};

export default config;

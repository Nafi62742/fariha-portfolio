/**
 * Tailwind is used for occasional layout utilities only.
 * All colours resolve to the CSS custom properties defined in
 * src/styles/_tokens.scss, so utilities follow the active theme.
 *
 * @type {import('tailwindcss').Config}
 */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  // `.container` is defined in src/styles/_components.scss.
  corePlugins: { container: false },
  theme: {
    extend: {
      colors: {
        bg:          'var(--bg)',
        'bg-alt':    'var(--bg-alt)',
        surface:     'var(--surface)',
        'surface-2': 'var(--surface-2)',
        border:      'var(--border)',
        text:        'var(--text)',
        'text-2':    'var(--text-2)',
        'text-3':    'var(--text-3)',
        accent:      'var(--accent)',
        'accent-2':  'var(--accent-2)',
      },
      fontFamily: {
        display: ['"Host Grotesk"', 'system-ui', 'sans-serif'],
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        mono:    ['"Azeret Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        container: '1160px',
      },
    },
  },
  plugins: [],
};

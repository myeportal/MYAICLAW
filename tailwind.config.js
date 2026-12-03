export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        shell: '#08111f',
        shellSoft: '#0c1628',
        ink: '#e8eefc',
        muted: '#9fb1d1',
        brand: '#7c3aed',
        brand2: '#2563eb',
        gold: '#f0c96a',
      },
      boxShadow: {
        glow: '0 24px 80px rgba(0,0,0,.35)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        'hero-shell': 'radial-gradient(circle at top left, rgba(124,58,237,.24), transparent 28%), radial-gradient(circle at top right, rgba(37,99,235,.18), transparent 26%), linear-gradient(180deg, #08111f 0%, #0c1628 48%, #09101b 100%)',
      },
    },
  },
  plugins: [],
}

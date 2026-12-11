// Same config the original page passed to the Tailwind Play CDN at runtime.
// Compiled once to site/assets/tailwind.css instead (npm run build).
module.exports = {
  content: ['./site/index.html', './site/assets/*.js'],
  theme: {
    extend: {
      colors: {
        sand: '#F6F3EE',
        'sand-light': '#FAF8F5',
        'sand-dark': '#EFE9DE',
        stone: '#E8E2D7',
        'stone-muted': '#DCD5C9',
        moss: '#4F5A46',
        'moss-hover': '#3E4737',
        olive: '#707B5E',
        'olive-light': '#8E9979',
        ebony: '#242220',
        'ebony-soft': '#433E39',
        'dusty-blue': '#D4DDE4',
        'dusty-blue-dark': '#B5C4CF',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'serif'],
        script: ['"Pinyon Script"', '"Great Vibes"', 'cursive'],
        signature: ['"Great Vibes"', 'cursive'],
        sans: ['"Montserrat"', 'sans-serif'],
      },
      letterSpacing: {
        'ultra-wide': '0.28em',
        'mega-wide': '0.35em',
      },
      boxShadow: {
        paper: '0 8px 30px -4px rgba(79, 90, 70, 0.08), 0 2px 10px rgba(0,0,0,0.03)',
        'paper-lg': '0 20px 50px -10px rgba(36, 34, 32, 0.15)',
        soft: '0 4px 20px rgba(79, 90, 70, 0.05)',
      },
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')],
};

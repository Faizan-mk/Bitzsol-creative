/* Tailwind Play CDN config: brand tokens. Use bg-brand-purple, text-brand-neon, dark:... on new markup. */
tailwind.config = {
  darkMode: ['selector', '[data-theme="dark"]'],
  corePlugins: { preflight: false, container: false },
  theme: {
    extend: {
      colors: {
        brand: { black: '#000000', charcoal: '#414042', offwhite: '#F1F2F2', neon: '#D5FF27', purple: '#7F3AED', 'purple-light': '#A276FF' }
      },
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] }
    }
  }
};

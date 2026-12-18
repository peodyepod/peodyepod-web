if (window.tailwind) {
  tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          sans: ['"Plus Jakarta Sans"', 'sans-serif'],
          mono: ['"IBM Plex Mono"', 'monospace'],
        },
        colors: {
          accent: 'rgb(var(--accent-rgb) / <alpha-value>)',
        },
      },
    },
  };
}

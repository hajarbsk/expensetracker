import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "media", // ou 'class' si vous gérez manuellement le dark mode
  theme: {
    extend: {
      colors: {
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: "hsl(var(--primary))",
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
      },
    },
  },
};

module.exports = {
  content: [
    "./node_modules/flowbite/**/*.js",
    // vos autres chemins
  ],
  plugins: [
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('flowbite/plugin'),
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require('@tailwindcss/forms'),
  ],
}
module.exports = {
  theme: {
    extend: {
      spacing: {
        '128': '32rem',
      },
      maxWidth: {
        '8xl': '90rem',
      }
    }
  }
}

export default config;
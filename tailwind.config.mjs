// tailwind.config.mjs
import daisyui from 'daisyui'

export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx}'],
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        funrideDark: {
          name: "funride-dark",
          default: true,
          prefersdark: false,
          colorScheme: "dark",
          "--color-base-100": "#17364F",
          "--color-base-200": "#0D1A2F",
          "--color-base-300": "#17364F",
          "--color-base-content": "oklch(96% 0.044 156.743)",
          "--color-primary": "#0D1A2F",
          "--color-primary-content": "oklch(98% 0 0)",
          "--color-secondary": "#09D8C7",
          "--color-secondary-content": "oklch(27% 0.046 192.524)",
          "--color-accent": "#09D8C7",
          "--color-accent-content": "oklch(28% 0.091 267.935)",
          "--color-neutral": "#17364F",
          "--color-neutral-content": "oklch(98% 0.018 155.826)",
          "--color-info": "#411E3A",
          "--color-info-content": "oklch(97% 0.014 254.604)",
          "--color-success": "oklch(70% 0.14 182.503)",
          "--color-success-content": "oklch(98% 0.014 180.72)",
          "--color-warning": "oklch(76% 0.188 70.08)",
          "--color-warning-content": "oklch(98% 0.022 95.277)",
          "--color-error": "#BD0927",
          "--color-error-content": "oklch(97% 0.013 17.38)",
          "--radius-selector": "0rem",
          "--radius-field": "1rem",
          "--radius-box": "1rem",
          "--size-selector": "0.25rem",
          "--size-field": "0.25rem",
          "--border": "2px",
          "--depth": "0",
          "--noise": "1"
        }
      },
      {
        funrideLight: {
          name: "funride-light",
          default: false,
          prefersdark: false,
          colorScheme: "light",
          "--color-base-100": "oklch(98% 0 0)",
          "--color-base-200": "oklch(96% 0.001 286.375)",
          "--color-base-300": "oklch(92% 0.004 286.32)",
          "--color-base-content": "oklch(21% 0.006 285.885)",
          "--color-primary": "#FE8932",
          "--color-primary-content": "oklch(21% 0.006 285.885)",
          "--color-secondary": "oklch(58% 0.233 277.117)",
          "--color-secondary-content": "oklch(96% 0.018 272.314)",
          "--color-accent": "#FEE7B5",
          "--color-accent-content": "oklch(21% 0.006 285.885)",
          "--color-neutral": "oklch(21% 0.006 285.885)",
          "--color-neutral-content": "oklch(98% 0 0)",
          "--color-info": "oklch(60% 0.126 221.723)",
          "--color-info-content": "oklch(98% 0.019 200.873)",
          "--color-success": "oklch(59% 0.145 163.225)",
          "--color-success-content": "oklch(97% 0.021 166.113)",
          "--color-warning": "oklch(66% 0.179 58.318)",
          "--color-warning-content": "oklch(98% 0.022 95.277)",
          "--color-error": "#CD1A30",
          "--color-error-content": "oklch(97% 0.014 343.198)",
          "--radius-selector": "0.25rem",
          "--radius-field": "0.25rem",
          "--radius-box": "0rem",
          "--size-selector": "0.25rem",
          "--size-field": "0.25rem",
          "--border": "1px",
          "--depth": "0",
          "--noise": "0"
        }
      }
    ],
  },
}
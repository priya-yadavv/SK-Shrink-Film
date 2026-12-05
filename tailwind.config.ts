import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: { extend: { colors: { brand: { blue: '#1456B8', deep: '#073B83', charcoal: '#414347' } } } },
  plugins: [],
};
export default config;

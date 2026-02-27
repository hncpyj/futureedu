import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#3d56a6',
          purple: '#b15ea5',
          teal: '#45bd9e',
          dark: '#080818',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #3d56a6 0%, #b15ea5 100%)',
      },
      fontFamily: {
        sans: ['Pretendard', 'Noto Sans KR', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config

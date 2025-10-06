/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'Poppins', 'Segoe UI', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#3699FF',
          dark: '#187DE4',
          light: '#E1F0FF',
          muted: '#EEF6FF',
        },
        success: {
          DEFAULT: '#1BC5BD',
          dark: '#0BB7AF',
          light: '#E6FFFB',
        },
        warning: {
          DEFAULT: '#FFA800',
          dark: '#F79E02',
          light: '#FFF4DE',
        },
        danger: {
          DEFAULT: '#F64E60',
          dark: '#E03D52',
          light: '#FFE2E5',
        },
        info: {
          DEFAULT: '#8950FC',
          dark: '#6135C4',
          light: '#EEE5FF',
        },
        neutral: {
          50: '#F9FAFB',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
        },
      },
      boxShadow: {
        'floating': '0 18px 45px -20px rgba(54, 153, 255, 0.45)',
        'card': '0 15px 30px -12px rgba(15, 23, 42, 0.16)',
        'glass': '0 12px 40px -18px rgba(15, 23, 42, 0.3)',
      },
      backgroundImage: {
        'theme-gradient': 'linear-gradient(135deg, rgba(54, 153, 255, 0.12) 0%, rgba(27, 197, 189, 0.12) 100%)',
        'theme-radial': 'radial-gradient(circle at top left, rgba(54, 153, 255, 0.2), rgba(54, 153, 255, 0))',
      },
      borderRadius: {
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
}



/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'refinance-blue': '#3B82F6', // Más suave, similar al azul de la imagen
        'terracotta': {
          50: '#FEF7F0',
          100: '#FDF2E9',
          200: '#FBE8D6',
          300: '#F8D9BE',
          400: '#F4C59A',
          500: '#EFAB6B',
          600: '#E8913C',
          700: '#D67A1F',
          800: '#B3651A',
          900: '#92541A',
        },
        'earth': {
          50: '#FDFCFA',  // Muy claro, casi blanco cremoso
          100: '#FAF8F3', // Blanco cremoso muy suave
          200: '#F5F2E9', // Beige muy claro
          300: '#EDE8DB', // Beige claro
          400: '#E2DBC8', // Beige medio claro
          500: '#D4CAB3', // Beige medio
          600: '#C2B69A', // Beige medio oscuro
          700: '#A99F7F', // Beige oscuro
          800: '#8A8168', // Beige más oscuro
          900: '#6B6551', // Beige muy oscuro
        },
        'warm-gray': {
          50: '#FAFAF9',
          100: '#F5F5F4',
          200: '#E7E5E4',
          300: '#D6D3D1',
          400: '#A8A29E',
          500: '#78716C',
          600: '#57534E',
          700: '#44403C',
          800: '#292524',
          900: '#1C1917',
        }
      }
    },
  },
  plugins: [],
} 
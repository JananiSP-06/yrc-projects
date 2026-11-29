/** DisasterReady design tokens. Palette comes from the project brief;
 *  the "deep" shades are darker text-safe companions (WCAG AA on white/cream). */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ocean: { DEFAULT: '#69B7D8', light: '#DDF3FA', deep: '#1F6F8F', edge: '#4A9BBE' },
        cream: { DEFAULT: '#FFF7E9', dark: '#F6E9CF' },
        sun: { DEFAULT: '#FFD66B', light: '#FFF1C7', deep: '#7A5A08', edge: '#E8B93F' },
        leaf: { DEFAULT: '#A8D68D', light: '#E6F4DC', deep: '#2D6A2A', edge: '#86BA68' },
        coral: { DEFAULT: '#F49B75', light: '#FDE6DB', deep: '#9A4320', edge: '#DB7C55' },
        rose: { DEFAULT: '#E97878', light: '#FDE4E4', deep: '#B03636', edge: '#CC5C5C' },
        ink: { DEFAULT: '#344054', soft: '#5B6577' },
      },
      fontFamily: {
        heading: ['Poppins', 'Nunito', 'system-ui', 'sans-serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      borderRadius: { '4xl': '2rem', '5xl': '2.5rem' },
      keyframes: {
        bob: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        wiggle: { '0%,100%': { transform: 'rotate(-4deg)' }, '50%': { transform: 'rotate(4deg)' } },
      },
      animation: { bob: 'bob 4s ease-in-out infinite', wiggle: 'wiggle 3s ease-in-out infinite' },
    },
  },
  plugins: [],
};

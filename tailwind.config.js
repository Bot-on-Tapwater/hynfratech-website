module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}", // Include all files in the app directory
    "./pages/**/*.{js,ts,jsx,tsx}", // Include all files in the pages directory
    "./components/**/*.{js,ts,jsx,tsx}", // Include all files in the components directory
  ],
  theme: {
    extend: {
      screens: {
        'tablet': '1024px', // iPad Pro portrait width
      },
    },
  },
  theme: {
    extend: {
      keyframes: {
        glide: {
          '0%': { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        glide: 'glide 10s linear infinite', // Adjust duration as needed
      },
    },
  },
  plugins: [],
}

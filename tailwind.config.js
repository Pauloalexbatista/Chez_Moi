/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#fdf8f6',
                    100: '#f2e8e5',
                    200: '#eaddd7',
                    300: '#e0cec7',
                    400: '#d2bab0',
                    500: '#a18072', // Warm Terracotta/Brown
                    600: '#8a6a5c',
                    700: '#725548',
                    800: '#5d453b',
                    900: '#4a372f',
                },
                secondary: {
                    50: '#f4f7f6',
                    100: '#e3ebe8',
                    200: '#c5dcd3',
                    300: '#9ebfb0',
                    400: '#759f8d',
                    500: '#558371', // Sage Green
                    600: '#426a5a',
                    700: '#345347',
                    800: '#2a4038',
                    900: '#22332d',
                },
                accent: {
                    500: '#d4af37', // Gold
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                serif: ['Playfair Display', 'serif'],
            }
        },
    },
    plugins: [],
}

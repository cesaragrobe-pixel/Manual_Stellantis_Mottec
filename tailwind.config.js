/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                mottec: {
                    orange: '#ff8500',
                    dark: '#1a3a52',
                    gray: '#d9d9d9',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Montserrat', 'sans-serif'], // Example, can change later
            }
        },
    },
    plugins: [],
}

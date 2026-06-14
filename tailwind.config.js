/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#ff6b35',
                accent: '#f7b801',
                secondary: '#004e89',
                dark: '#0a0e27',
                darker: '#060918',
            },
            fontFamily: {
                sans: ['Inter', 'Segoe UI', 'Tahoma', 'Geneva', 'Verdana', 'sans-serif'],
                grotesk: ['Space Grotesk', 'Archivo Black', 'sans-serif'],
            },
        },
    },
    plugins: [],
}

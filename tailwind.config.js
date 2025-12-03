/** @type {import('tailwindcss').Config} */
module.exports = {
    // NOTE: Update this to include the paths to all files that contain Nativewind classes.
    content: ["./App.tsx", "./components/**/*.{js,jsx,ts,tsx}", "./app/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                blue: {
                    500: '#410FA3',
                    400: '#4154FF',
                    300: '#5B7BFE',
                    200: '#3BC6F2',
                },
                purple: '#8941FF',
                red: '#D6185D',
                orange: {
                    500: '#F76400',
                    300: '#FFB341'
                },
                green: {
                    500: '#5BA890',
                    200: '#3EE358'
                },
                yellow: {
                    500: '#D7F43F',
                    200: '#E1FF41'
                },
                gray: {
                    800: '#1E1E1E',
                    700: '#515151',
                    600: '#383838',
                    400: '#9F9F9F',
                    200: '#EEEEEE'
                }
            }
        },
    },
    plugins: [],
}
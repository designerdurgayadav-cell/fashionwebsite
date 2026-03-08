/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx}',
        './src/components/**/*.{js,ts,jsx,tsx}',
        './src/app/**/*.{js,ts,jsx,tsx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#faf5f0',
                    100: '#f5ebe2',
                    200: '#e8d5c4',
                    300: '#dbbfa6',
                    400: '#cba88d',
                    500: '#b89174',
                    600: '#a0795d',
                    700: '#88614b',
                    800: '#70493a',
                    900: '#583028',
                },
                accent: {
                    50: '#fef5e7',
                    100: '#fdebd0',
                    200: '#f9d9a1',
                    300: '#f5c772',
                    400: '#f1b543',
                    500: '#ed9c14',
                    600: '#c27f10',
                    700: '#96620c',
                    800: '#6a4508',
                    900: '#3e2704',
                },
            },
            fontFamily: {
                sans: ['system-ui', 'sans-serif'],
                serif: ['Georgia', 'serif'],
            },
            fontSize: {
                xs: ['0.75rem', { lineHeight: '1rem' }],
                sm: ['0.875rem', { lineHeight: '1.25rem' }],
                base: ['1rem', { lineHeight: '1.5rem' }],
                lg: ['1.125rem', { lineHeight: '1.75rem' }],
                xl: ['1.25rem', { lineHeight: '1.75rem' }],
                '2xl': ['1.5rem', { lineHeight: '2rem' }],
                '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
                '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
            },
            spacing: {
                'safe-left': 'env(safe-area-inset-left)',
                'safe-right': 'env(safe-area-inset-right)',
                'safe-top': 'env(safe-area-inset-top)',
                'safe-bottom': 'env(safe-area-inset-bottom)',
            },
            screens: {
                xs: '320px',
                sm: '640px',
                md: '768px',
                lg: '1024px',
                xl: '1280px',
                '2xl': '1440px',
            },
        },
    },
    plugins: [],
};
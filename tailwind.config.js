import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.jsx',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['DM Sans', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                brand: {
                    navy: '#43240F',
                    red: '#FA5C46',
                    'red-light': '#FF7663',
                    paper: '#FBF6EC',
                    lime: '#DDF146',
                    olive: '#4E5D1A',
                },
            },
        },
    },

    plugins: [forms],
};

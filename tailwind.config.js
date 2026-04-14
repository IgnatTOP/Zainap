import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
        './resources/js/**/*.tsx',
    ],

    theme: {
        extend: {
            colors: {
                brand: {
                    DEFAULT: '#448694',
                    light: '#5a9fad',
                    dark: '#356a75',
                    muted: '#448694/20',
                },
                surface: {
                    DEFAULT: '#000000',
                    raised: '#1B1C1D',
                    overlay: '#111213',
                    subtle: '#0a0a0b',
                },
                foreground: {
                    DEFAULT: '#ffffff',
                    muted: 'rgba(255,255,255,0.55)',
                    subtle: 'rgba(255,255,255,0.35)',
                },
                border: {
                    DEFAULT: 'rgba(255,255,255,0.08)',
                    hover: 'rgba(255,255,255,0.15)',
                },
            },
            fontFamily: {
                serif: ['Cormorant', ...defaultTheme.fontFamily.serif],
                mono: ['"Roboto Mono"', ...defaultTheme.fontFamily.mono],
                sans: ['Inter', ...defaultTheme.fontFamily.sans],
            },
            fontSize: {
                'display': ['clamp(3rem, 6vw, 5.5rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
                'heading': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
                'subheading': ['clamp(1.25rem, 2vw, 1.75rem)', { lineHeight: '1.3' }],
            },
            borderRadius: {
                '4xl': '2rem',
                '5xl': '2.5rem',
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'hero-glow': 'radial-gradient(ellipse at 30% 20%, rgba(68,134,148,0.15), transparent 60%)',
            },
            animation: {
                'fade-in': 'fadeIn 0.6s ease-out',
                'fade-up': 'fadeUp 0.7s ease-out',
                'slide-in': 'slideIn 0.5s ease-out',
                'stagger': 'stagger-in 0.5s ease-out forwards',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                fadeUp: {
                    '0%': { opacity: '0', transform: 'translateY(20px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideIn: {
                    '0%': { opacity: '0', transform: 'translateX(-10px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                'stagger-in': {
                    '0%': { opacity: '0', transform: 'translateY(12px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
            },
            backdropBlur: {
                xs: '2px',
            },
        },
    },

    plugins: [forms],
};

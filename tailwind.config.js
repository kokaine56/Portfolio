/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#14141C',
          darker: '#0B0B10',
          surface: '#1A1A24',
          subtle: '#222230',
          muted: '#8A8A9E',
        },
        bone: {
          DEFAULT: '#ECE7DD',
          light: '#F5F2EB',
          dark: '#DBD5C7',
          surface: '#E2DCD0',
          muted: '#7A756C',
          ink: '#1A1A22',
        },
        cobalt: {
          DEFAULT: '#2F5DFF',
          hover: '#1B47EE',
          glow: 'rgba(47, 93, 255, 0.35)',
          muted: 'rgba(47, 93, 255, 0.15)',
        },
        chartreuse: {
          DEFAULT: '#C6FF3D',
          hover: '#B5F22B',
          glow: 'rgba(198, 255, 61, 0.4)',
          muted: 'rgba(198, 255, 61, 0.12)',
        },
        coral: {
          DEFAULT: '#FF5A36',
          hover: '#E84723',
          glow: 'rgba(255, 90, 54, 0.4)',
          muted: 'rgba(255, 90, 54, 0.15)',
        }
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Space Mono"', 'monospace'],
      },
      animation: {
        'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ticker': 'ticker 30s linear infinite',
        'blink': 'blink 1s step-start infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(1000%)' },
        }
      },
      boxShadow: {
        'glass-ink': '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
        'glass-bone': '0 8px 32px 0 rgba(100, 90, 75, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.6)',
        'glow-cobalt': '0 0 30px rgba(47, 93, 255, 0.35)',
        'glow-chartreuse': '0 0 25px rgba(198, 255, 61, 0.35)',
        'glow-coral': '0 0 35px rgba(255, 90, 54, 0.4)',
      }
    },
  },
  plugins: [],
}

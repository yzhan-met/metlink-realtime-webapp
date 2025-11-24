/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{ts,tsx}',
		'./components/**/*.{ts,tsx}',
		'./app/**/*.{ts,tsx}',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '1rem',
			screens: {
				sm: '768px',
				md: '1024px',
				lg: '1200px',
				xl: '1280px',
			},
		},
		extend: {
			fontFamily: {
				primary: ['SF Pro Text', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Helvetica Neue', 'sans-serif'],
				fallback: ['Inter', 'Roboto', 'sans-serif'],
			},
			colors: {
				// 背景色
				background: {
					page: '#FAFAFA',
					card: '#FFFFFF',
					input: '#FFFFFF',
				},
				// 主色调 - 系统蓝
				primary: {
					50: '#E6F0FF',
					100: '#CCE0FF',
					500: '#007AFF',
					600: '#0066CC',
					900: '#003D99',
					DEFAULT: '#007AFF',
				},
				// 中性色
				neutral: {
					50: '#FAFAFA',
					100: '#F5F5F5',
					200: '#E5E5E5',
					500: '#A3A3A3',
					700: '#404040',
					900: '#171717',
				},
				// 语义色
				success: {
					500: '#34C759',
					600: '#28A745',
				},
				error: {
					500: '#FF3B30',
					600: '#DC3545',
				},
				warning: {
					500: '#FF9500',
				},
				// 兼容性保留
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				foreground: 'hsl(var(--foreground))',
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))',
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))',
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))',
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))',
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))',
				},
			},
			spacing: {
				xs: '8px',
				sm: '12px',
				md: '16px',
				lg: '24px',
				xl: '32px',
				'2xl': '48px',
				'3xl': '64px',
				'4xl': '96px',
			},
			borderRadius: {
				sm: '8px',
				md: '12px',
				lg: '16px',
				xl: '24px',
				full: '9999px',
			},
			boxShadow: {
				card: '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
				'card-hover': '0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
				'input-focus': '0 0 0 4px rgba(0, 122, 255, 0.1)',
			},
			fontSize: {
				hero: ['48px', { lineHeight: '1.2', letterSpacing: '-0.02em', fontWeight: '700' }],
				title: ['28px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' }],
				subtitle: ['20px', { lineHeight: '1.4', fontWeight: '600' }],
				'body-large': ['18px', { lineHeight: '1.5', fontWeight: '400' }],
				body: ['16px', { lineHeight: '1.5', fontWeight: '400' }],
				small: ['14px', { lineHeight: '1.5', fontWeight: '400' }],
				caption: ['12px', { lineHeight: '1.4', letterSpacing: '0.01em', fontWeight: '400' }],
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
				'spin': {
					from: { transform: 'rotate(0deg)' },
					to: { transform: 'rotate(360deg)' },
				},
				'pulse': {
					'0%, 100%': { opacity: 1 },
					'50%': { opacity: 0.5 },
				},
				'fade-in-up': {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				spin: 'spin 1s linear infinite',
				pulse: 'pulse 1.5s ease-in-out infinite',
				'fade-in-up': 'fade-in-up 0.3s ease-out forwards',
			},
			transitionDuration: {
				'fast': '200ms',
				'normal': '250ms',
				'slow': '300ms',
			},
			transitionTimingFunction: {
				'ease-out': 'ease-out',
				'ease-in-out': 'ease-in-out',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
}
/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			fontFamily: {
				// Solo para acentos cortos: badges, números, etiquetas. No para párrafos.
				pixel: ['"Press Start 2P"', 'monospace'],
			},
		},
	},
	plugins: [],
}

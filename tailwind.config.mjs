/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
	darkMode: 'class',
	theme: {
		extend: {
			colors: {
				'ag-bg': '#15151e',
				'ag-bg-alt': '#1e1e2c',
				'ag-green': '#4ade80',
				'terracotta': '#c56a5c',
				'terracotta-dark': '#a85346',
			}
		},
	},
	plugins: [],
}

const removeScripts = (html) => {
	html = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
	return html
}

export default {
	// Target: https://go.nuxtjs.dev/config-target
	target: 'static',

	server: {
		port: 3333,
		host: '0.0.0.0' // default: localhost
	},

	// Global page headers: https://go.nuxtjs.dev/config-head
	head: {
		title: 'Allure Decking',
		meta: [
			{ charset: 'utf-8' },
			{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
			{ hid: 'description', name: 'description', content: 'Allure Decking - Branding Exploration' },
			{ name: 'format-detection', content: 'telephone=no' },
			{ itemprop: 'image', content: '/og.png' },
			{ property: 'og:image', content: '/og.png' },
			{ name: 'twitter:image', content: '/og.png' },
		]
	},

	// Global CSS: https://go.nuxtjs.dev/config-css
	css: [
	],

	// Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
	plugins: [
		{ src: '~/plugins/global.js', mode: 'client' }
	],

	// Auto import components: https://go.nuxtjs.dev/config-components
	components: true,

	// Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
	buildModules: [
		// https://go.nuxtjs.dev/eslint
		'@nuxtjs/eslint-module',
		'@nuxtjs/pwa'
	],

	// Modules: https://go.nuxtjs.dev/config-modules
	modules: [
		// https://go.nuxtjs.dev/pwa
		'@nuxtjs/pwa',
		'@nuxt/content'
	],

	// PWA module configuration: https://go.nuxtjs.dev/pwa
	pwa: {
		icon: true,
		manifest: {
			name: 'Allure Decking',
			short_name: 'alluredecking',
			lang: 'en',
			description: 'Allure Decking - Branding Exploration',
			theme_color: '#000',
			background_color: '#000'
		}
	},

	// Build Configuration: https://go.nuxtjs.dev/config-build
	build: {
	},

	generate: {
		// async routes () {
		// 	const { $content } = require('@nuxt/content')
		// 	const files = await $content({ deep: true }).only(['path']).fetch()

		// 	return files.map(file => file.path === '/index' ? '/' : file.path)
		// }
	},

	hooks: {
		'generate:page': (page) => {
			page.html = removeScripts(page.html)
		}
	}
}

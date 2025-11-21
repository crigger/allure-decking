<template>
	<Nuxt />
  </template>

<script>
import { mapState } from 'vuex'

export default {
	computed: {
		...mapState({
			colors: state => state.colors,
		}),
		colorIndexes() {
			if (this.colors.length === 0) {
				return Array(8).fill(0) // Fallback for empty colors array
			}

			const indexes = []
			const pool = this.colors.map((_, index) => index)

			// Randomly assign colors ensuring no duplicates
			for (let i = 0; i < Math.min(8, this.colors.length); i++) {
				const remainingPool = pool.filter(index => !indexes.includes(index))
				const randomIndex = this.getRandomArbitrary(0, remainingPool.length)
				indexes.push(remainingPool[randomIndex])
			}

			return indexes
		},
		colorVariables() {
			// Map indexes to corresponding colors in the array
			return this.colorIndexes.map(index => this.colors[index])
		},
	},

	methods: {
		getRandomArbitrary(min, max) {
			return Math.floor(Math.random() * (max - min) + min) // Ensure integer output
		},
	},
}
</script>

<style lang="scss">
	*,
	*:before,
	*:after {
		box-sizing: inherit; 
	}

	* {
		box-sizing: border-box
	}

	:root {

		--black: #3d6a46;
		--white: #fff;
		--dark-green: #002f25;
		--purple: #3c2550;

		--carta: "CartaNoir", sans-serif;
		--acumin: "Acumin Concept", sans-serif;

		--notchSize: 1.25rem;

		// clip-path: polygon(0% var(--notchSize), var(--notchSize) 0%, calc(100% - var(--notchSize)) 0%, 100% var(--notchSize), 100% calc(100% - var(--notchSize)), calc(100% - var(--notchSize)) 100%, var(--notchSize) 100%, 0% calc(100% - var(--notchSize)));

	}

	// @font-face {
	// 	font-family: "Optiker";
	// 	src: url("/fonts/Optiker-K.woff2") format("woff2");
	// 	font-weight: normal;
	// 	font-style: normal;
	// 	// font-display: swap;
	// }

	@font-face {
		font-family: "CartaNoir";
		src: url("/fonts/BNCartaNoir-Bold.woff2") format("woff2");
		font-weight: normal;
		font-style: normal;
		font-display: swap;
	}

	@font-face {
		font-family: 'Acumin Concept';
		src: url('/fonts/AcuminVariableConcept-ExtraBold-Condensed.woff2') format('woff2');
		font-weight: normal;
		font-style: normal;
		font-display: swap;
	}

	::selection {
		background: rgba(black, 1);
		color: #fff;
		isolation: isolate;
	}

	html {
		background: var(--black, #000);
		color: var(--white, #fff);
		box-sizing: border-box;
		scrollbar-width: none;
		scroll-behavior: smooth;
		-webkit-overflow-scrolling: touch;

		&::-webkit-scrollbar {
			display: none;
		}
	}

	body {
		color: var(--black, #000);
		font-family: monospace;
		font-size: 1rem;

		font-kerning: none;
		hyphens: auto;
		// letter-spacing: .25em;
		line-height: 1;
		margin: 0;
		-webkit-font-smoothing: antialiased;
		-webkit-text-rendering: optimizeSpeed;
		text-rendering: optimizeSpeed;

		scroll-behavior: smooth;
		-webkit-overflow-scrolling: touch;
	}

	.site {
		// overflow: hidden;
		position: relative;
		max-width: 100vw;
	}

	p {
		line-height: 1.5;
		margin: 0;
		hyphens: none;
	}

	.h0,
	.h1, h1,
	.h2, h2,
	.h3, h3,
	.h4, h4,
	.h5, h5,
	.h6, h6 {
		font-family: "CartaNoir", sans-serif;
		font-weight: normal;
		margin: 0;
		line-height: .9;
		// line-height: 1;
	}

	.h0 {
		font-size: clamp(3rem, 6.5vw, 150rem);
		text-transform: uppercase;
		letter-spacing: .1em;
	}

	.h1, h1 {
		font-size: clamp(2.375rem, 5.5vw, 100rem);
	}

	.h2, h2 {
		font-size: clamp(2.375rem, 5.5vw, 100rem);
	}

	.h3, h3 {
		font-size: clamp(1.75rem, 5vw, 100rem);
	}

	a {
		color: currentColor;
		text-decoration-thickness: 1px;
		text-underline-offset: .2em;
	}

	main {
		background: #000;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		position: relative;
		width: 100%;
		z-index: 1;
	}

	@keyframes onoff {
		0% {
			opacity: 0;
		} 50% {
			opacity: 1;
		} 100% {
			opacity: 0;
		}
	}

	.on-off {
		animation-name: onoff;
		animation-duration: 2s;
		animation-timing-function: steps(1);
		animation-delay: 0s;
		animation-iteration-count: infinite;
		animation-direction: normal;
		animation-fill-mode: both;
		animation-play-state: running;
		transform: translateZ(0);
		backface-visibility: visible;
		will-change: opacity;
	}

	.on-off--downbeat {
		animation-direction: reverse;
	}

	@keyframes spin {
		0% {
			transform: rotate(0deg);
		} 100% {
			transform: rotate(360deg);
		}
	}



	.site--logos {
		padding-top: 4rem;

		.header {
			color: #fff;
			mix-blend-mode: difference;
		}

		section {
		vertical-align: middle;
		}

		h1 {
		font-family: "Optician", sans-serif;
		font-size: clamp(4rem, 20vmin, 14rem);
		letter-spacing: -.025em;
		line-height: calc(26/39);
		max-width: 6em;
		}

		h2 {
		font-size: clamp(2rem, 8vmin, 4rem);
		line-height: calc(72/110);
		letter-spacing: .05em;
		}

		h3 {
		font-size: clamp(1.5rem, 5.5vmin, 3rem);
		line-height: 1;
		letter-spacing: .05em;
		}

		p, form {
		font-size: clamp(1rem, 4vmin, 2rem);
		line-height: calc(66/60);
		letter-spacing: .05em;
		}

		.intro {
		display: flex;
		gap: 2rem;
		justify-content: space-between;
		align-items: center;
		padding: 1rem;
		letter-spacing: .1em;
		}

		.icons {
		display: grid;
		// gap: 1rem;
		grid-template-columns: repeat(2, 1fr);

		@media screen and (min-width: 768px) {
			grid-template-columns: repeat(4, 1fr);
		}

		@media screen and (min-width: 1024px) {
			grid-template-columns: repeat(5, 1fr);
		}

		svg {
			// border: 1px solid currentColor;
			width: 100%;

			path {
			fill: currentColor;
			}
		}
		}

		.icons--small {
		grid-template-columns: repeat(4, 1fr);
		padding: 1rem;

		@media screen and (min-width: 768px) {
			grid-template-columns: repeat(5, 1fr);
			padding: 1.5rem;
		}

		@media screen and (min-width: 1024px) {
			grid-template-columns: repeat(10, 1fr);
			padding: 2.5rem;
		}
		}

		.icons--base {
		background: #fff;
		color: #000;
		}

		.icons--ko {
		background: #000;
		color: #fff;
		}
	}

	form:has(input[type="radio"][name="theme-color"][value="black"]:checked) + div {
		--black: #000;
		--white: #fff;
	}

	form:has(input[type="radio"][name="theme-color"][value="green"]:checked) + div {
		--black: #ffc300;
		--white: #196432;
	}

	form:has(input[type="radio"][name="theme-color"][value="blue"]:checked) + div {
		--black: #053282;
		--white: #ffc300;
	}

	form:has(input[type="radio"][name="theme-color"][value="red"]:checked) + div {
		--black: #fff;
		--white: #e10f1e;
	}

	@keyframes colorShift {
		0% {
			--black: #3d6a46;
			--white: #fff;
		} 25% {
			--black: #002f25 ;
			--white: #c9fac4;
		} 50% {
			--black: #003c5d;
			--white: #ffffe3;
		} 75% {
			--black: #2f003c;
			--white: #bdd462;
		}
	}

	// .site-wrapper {
	// 	animation: colorShift 48s steps(1) infinite;
	// }

</style>

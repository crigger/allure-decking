export const state = () => ({
	viewport: {
		width: 0,
		height: 0
	},
	windowScrollY: 0,
	colors: [
		'#053282',
		'#0537f0',
		'#1ea0ff',
		'#196432',
		'#328c1e',
		'#ffc300',
		'#ff6400',
		'#e10f1e'
	]
})

export const getters = {
	viewportHeight(state) {
		return state.viewport.height
	},
	viewportWidth(state) {
		return state.viewport.width
	},
	windowScrollY(state) {
		return state.windowScrollY
	}
}

export const mutations = {
	setViewport(state, values) {
		state.viewport = Object.assign(state.viewport, values)
	},
	setWindowScrollY(state, value) {
		state.windowScrollY = value
	}
}

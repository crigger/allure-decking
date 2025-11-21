<template>
	<div class="site">
		<the-header />
		<div class="message">
			<span>Thanks</span>
			<span>We'll be in touch</span>
		</div>
		<foot />
	</div>
</template>

<style scoped>
.site {
	background: var(--black, #000);
	color: var(--white, #fff);
	display: flex;
	flex-direction: column;
	justify-content: flex-end;
	min-height: 100vh;
	min-height: 100svh;
	overflow: hidden;
	position: relative;
}

.message {
	align-items: center;
	display: flex;
	flex: 1;;
	flex-direction: column;
	font-size: 12px;
	font-weight: bold;
	gap: 6px;
	justify-content: center;
	letter-spacing: .1em;
	text-transform: uppercase;
	padding: 51px 24px 60px;
	position: relative;
	z-index: 1;
}

.message span {
	padding: 12px;
}

.header {
	color: var(--white, #fff);
	mix-blend-mode: difference;
}
</style>
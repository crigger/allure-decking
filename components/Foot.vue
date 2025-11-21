<template>
	<footer>
		<span class="legal">
			<span>Allure Decking & Construction</span>
			<span>P.O. Box 1148 • Salem, VA 24153</span>
		</span>
	</footer>
</template>


<style scoped>
footer {
	align-items: center;
	background: var(--black);
	color: var(--white);
	display: flex;
	flex-direction: column;
	gap: 1rem;
	font-size: 10px;
	font-weight: bold;
	/* justify-content: space-between; */
	justify-content: center;
	padding: 2rem;
	position: relative;
	text-align: center;
	/* z-index: 101; */
}

.social,
.legal {
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	text-transform: uppercase;
	letter-spacing: .1em;
	word-spacing: -.2em;
	gap: .5rem;
	width: 100%;
	
	@media screen and (min-width: 1024px) {
		flex-direction: row;
		justify-content: space-between;
	}
}

.social {
	display: flex;
	gap: 1em;
}
.social a {
	color: currentColor;
	text-decoration: none;
}
</style>

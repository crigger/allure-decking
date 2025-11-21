<template>
	<div class="site">
		<!-- <the-color /> -->

		<div class="site-wrapper">
			<the-header />
			<hero />
			<what />
			<the-photo-gallery />
			<the-testimonials />
			
			<contact-form />
			
			<!-- <mmmarquee /> -->
			<foot />
		</div>

		<the-ruler />
	</div>
</template>

<script>
export default {
	head () {
		return {
			link: [
				{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
			]
		}
	}
}
</script>

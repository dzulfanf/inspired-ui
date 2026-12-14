<script setup>
import { ref } from 'vue'

defineProps({
	title: { type: String, default: 'Every bubble on this page is a sponsor' },
	text: {
		type: String,
		default:
			'This project is made possible thanks to our generous sponsors. They have been rising past you the whole way down.',
	},
	href: { type: String, default: 'https://vuejs.org/sponsor/' },
})

const goo = ref(null)
const pill = ref(null)
const button = ref(null)
defineExpose({ goo, pill, button })
</script>

<template>
	<section id="sponsors">
		<!-- Blur then sharpen: shapes that are close flow into each other like liquid. -->
		<svg width="0" height="0" style="position: absolute" aria-hidden="true">
			<filter id="liquid">
				<feGaussianBlur in="SourceGraphic" stdDeviation="11" />
				<feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11" />
			</filter>
		</svg>
		<div id="goo" ref="goo" aria-hidden="true"><i id="pill" ref="pill"></i></div>
		<a id="sponsor" ref="button" class="button" :href="href" target="_blank" rel="noopener">&#9829; Become a sponsor</a>
		<h2>{{ title }}</h2>
		<p>{{ text }}</p>
	</section>
</template>

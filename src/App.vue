<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SponsorSection from './components/SponsorSection.vue'
import { startBubbles } from './lib/bubbles'
import { sponsors } from './data/sponsors'

const topics = [
	{ title: 'Type < and watch the list appear', text: 'Tags and your own components are suggested as you type, before you run anything.' },
	{ title: 'Mistakes get underlined', text: 'A misspelled name gets a red underline right away. Hover to read why.' },
	{ title: 'Jump to where it is defined', text: 'Hold Ctrl or Cmd and click a name to land on its definition. F2 renames it everywhere.' },
	{ title: 'Where to go from here', text: 'The official tutorial runs in your browser. Nothing to install.' },
]

const layer = ref(null)
const main = ref(null)
const section = ref(null)
let stop

onMounted(() => {
	stop = startBubbles({
		layer: layer.value,
		main: main.value,
		button: section.value.button,
		goo: section.value.goo,
		pill: section.value.pill,
		sponsors,
		calm: matchMedia('(prefers-reduced-motion: reduce)').matches,
	})
})
onBeforeUnmount(() => stop?.())
</script>

<template>
	<div id="bubbles" ref="layer" aria-hidden="true"></div>
	<main ref="main">
		<header>
			<h1>Welcome to <span>Vue</span>.</h1>
			<p class="lead">Scroll down. Every bubble rising behind this page is a sponsor.</p>
		</header>
		<section v-for="item in topics" :key="item.title" class="topic">
			<h2>{{ item.title }}</h2>
			<p>{{ item.text }}</p>
		</section>
		<SponsorSection ref="section" />
		<footer>
			<span>Demo recreation of the Vue (Official) welcome page</span>
			<nav>
				<a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a>
				<a href="https://github.com/vuejs/language-tools" target="_blank" rel="noopener">language-tools</a>
			</nav>
		</footer>
	</main>
</template>

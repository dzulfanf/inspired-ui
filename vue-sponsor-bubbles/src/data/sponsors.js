// Demo sponsors: generated avatars, no real people. The bubble engine only needs
// { name, url, src, size } where `size` encodes the tier (bigger = bigger sponsor).
// To use your own list, build the same shape from e.g. a sponsors.svg (see README).
const NAMES = [
	'Aurora', 'Bolt', 'Cedar', 'Delta', 'Ember', 'Flux', 'Garnet', 'Harbor', 'Ion', 'Juniper',
	'Kite', 'Lumen', 'Maple', 'Nova', 'Onyx', 'Pixel', 'Quartz', 'Ripple', 'Sable', 'Tidal',
	'Umbra', 'Vertex', 'Willow', 'Xenon', 'Yarrow', 'Zephyr', 'Atlas', 'Birch', 'Comet', 'Dune',
	'Echo', 'Fjord', 'Glacier', 'Helix', 'Iris', 'Jade', 'Koi', 'Lotus', 'Mosaic', 'Nimbus',
]
const HUES = [152, 168, 190, 215, 235, 255, 275]

function avatar(name, index) {
	const h = HUES[index % HUES.length]
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="hsl(${h} 70% 62%)"/><stop offset="1" stop-color="hsl(${h + 40} 65% 38%)"/>
</linearGradient></defs>
<rect width="100" height="100" fill="url(#g)"/>
<text x="50" y="50" dy=".35em" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif"
 font-size="46" font-weight="700" fill="#fff" fill-opacity=".92">${name[0]}</text></svg>`
	return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg)
}

// 3 top tier (size 180), 9 mid (80), the rest base (50): median 50 -> thresholds 125 / 60.
export const sponsors = NAMES.map((name, i) => ({
	name,
	url: `https://github.com/sponsors/${name.toLowerCase()}`,
	src: avatar(name, i),
	size: i < 3 ? 180 : i < 12 ? 80 : 50,
}))

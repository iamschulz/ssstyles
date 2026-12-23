const { readFileSync } = require("fs");
const { gzipSync } = require("zlib");

const files = ["dist/base.css", "dist/all.css"];

for (const file of files) {
	const css = readFileSync(file);
	const kB = (bytes) => `${(bytes / 1000).toFixed(1)}kB`;
	console.log(`${file}: ${kB(gzipSync(css).length)} gzipped (${kB(css.length)} minified)`);
}

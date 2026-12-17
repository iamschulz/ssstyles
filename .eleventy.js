const markdownIt = require("markdown-it");
const markdownItAnchor = require("markdown-it-anchor");
const pluginTOC = require("eleventy-plugin-toc");
const syntaxHighlight = require("@11ty/eleventy-plugin-syntaxhighlight");
const fs = require("fs");

const getSvgContent = function (file) {
	let relativeFilePath = `./page/assets/${file}`;
	let data = fs.readFileSync(relativeFilePath, function (err, contents) {
		if (err) return err;
		return contents;
	});

	// strip XML prolog and DOCTYPE
	return data
		.toString("utf8")
		.replace(/<\?xml[^>]*\?>\s*/g, "")
		.replace(/<!DOCTYPE[^>]*>\s*/gi, "");
};

// fix html ids (pure version nums are invalid)
const slugify = (s) => {
	const slug = markdownItAnchor.defaults.slugify(s);
	return /^[0-9]/.test(slug) ? `v${slug}` : slug;
};

module.exports = (eleventyConfig) => {
	eleventyConfig.addWatchTarget("./css/");
	eleventyConfig.addWatchTarget("./page/assets/");
	eleventyConfig.addPassthroughCopy({
		"./css/themes/*.css": "/",
		"./page/assets/icon.*": "/",
		"./page/assets/*.jpg": "/",
	});
	eleventyConfig.setLibrary(
		"md",
		markdownIt({
			html: true,
		}).use(markdownItAnchor, {
			slugify,
			permalink: markdownItAnchor.permalink.linkInsideHeader({
				placement: "before",
			}),
		})
	);
	eleventyConfig.addPlugin(pluginTOC, {
		ul: "ol",
		flat: true,
	});
	eleventyConfig.addPlugin(syntaxHighlight);
	eleventyConfig.addShortcode("svg", getSvgContent);

	return {
		dir: {
			input: "page",
			output: "dist_page",
		},
	};
};

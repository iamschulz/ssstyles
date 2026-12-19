---
layout: index.njk
title: Layout
nav:
    [
        { url: "/#components", text: "Back" },
        { url: "#basegrid", text: "Base grid" },
        { url: "#autogrid", text: "Auto grid" },
        { url: "#flexgrid", text: "Flex grid" },
    ]
permalink: "/{{ title | slugify }}/index.html"
---

The layout components don't style elements on itself, but provide a pattern for containers to arrange their children.

## Base grid

<a href="https://github.com/iamschulz/ssstyles/blob/main/css/basegrid.css" data-button>{% svg "github-mark.svg" %} Source</a>

The base grid is the basic layout of the site. It supports a header, a navigation below and a footer on the bottom. The rest of the viewport is taken up by the main content area, which can expand to accommodate its content.

On large viewports, the navigation snaps to the right side of the content area.

You don't need to add a data attribute to anything. As soon as you import the css file, it will automatically apply to the document.

```css
@import "ssstyles/css/basegrid.css" layer(layout);
```

<input type="checkbox" data-toggle id="base-grid-vis"> <label for="base-grid-vis">Visualize the base grid</label>

You can configure the basegrid yourself by editing the values of those variables:

```css
:root {
    --body-width: 45rem;
    --sidebar-width: 0rem;
    --breakpoint: 85rem;

    --basegrid-narrow: "header header header" ". nav ." ". side ." ". content ." "footer footer footer";
	--basegrid-narrow-cols: auto min(var(--body-width, 100%), 100%);
	--basegrid-narrow-rows: max-content max-content max-content 1fr max-content;

	--basegrid-wide: "header header header header" ". nav side ." ". content side ." "footer footer footer footer";
	--basegrid-wide-cols: 1fr var(--body-width, 100%) 0 1fr;
	--basegrid-wide-rows: max-content max-content 1fr max-content;
}
```

<aside data-callout>
<header><h3>Breakpoints are dangerous</h3></header>
<p>Please notice that the media query that breaks the navigation out to the side is set to <code>--breakpoint</code>. It needs to fit together with <code>--body-width</code>. Increasing <code>--body-width</code> without resetting <code>--breakpoint</code> might break things.</p>
<p>Here's a rule of thumb to follow:<br>
<pre><code>--breakpoint = 
    --body-width
    + sidebar navigation width
    + some safety distance</code></pre></p>
<p>If you are unsure about your <a href="{{ './nav' | url }}">sidebar navigation</a> width, you can set it to a fixed value by defining <code>--sidebar-width</code>
</aside>

<label><code>--body-width</code>: <input type="range" min="20" max="100" id="bodywidth"> <output></output></label> 

<label><code>--sidebar-width</code>: <input type="range" min="0" max="30" id="sidewidth"> <output></output></label> 

<label><code>--breakpoint</code>: <input type="range" min="1" max="100" id="breakpoint"> <output></output></label>

<script>
    document.querySelector('#base-grid-vis').addEventListener('change', (e) => {
        document.body.classList.toggle('demo-layout', e.target.checked);
    });

    const bwEl = document.querySelector('#bodywidth');
    const bw = getComputedStyle(document.documentElement).getPropertyValue('--body-width');
    bwEl.value = parseInt(bw);
    bwEl.nextElementSibling.value = bw;
    bwEl.addEventListener('input', (e) => {
        bwEl.nextElementSibling.value = e.target.value + 'rem';
    });
    bwEl.addEventListener('change', (e) => {
        document.documentElement.style.setProperty('--body-width', e.target.value + 'rem')
        bwEl.nextElementSibling.value = e.target.value + 'rem';
    });


    const swEl = document.querySelector('#sidewidth');
    const sw = getComputedStyle(document.documentElement).getPropertyValue('--sidebar-width');
    swEl.value = parseInt(sw);
    swEl.nextElementSibling.value = sw;
    swEl.addEventListener('input', (e) => {
        swEl.nextElementSibling.value = e.target.value + 'rem';
    });
    swEl.addEventListener('change', (e) => {
        document.documentElement.style.setProperty('--sidebar-width', e.target.value + 'rem')
        swEl.nextElementSibling.value = e.target.value + 'rem';
    });

    const bpEl = document.querySelector('#breakpoint');
    const bp = getComputedStyle(document.documentElement).getPropertyValue('--breakpoint');
    bpEl.value = parseInt(bp);
    bpEl.nextElementSibling.value = bp;
    bpEl.addEventListener('input', (e) => {
        bpEl.nextElementSibling.value = e.target.value + 'rem';
    });
    bpEl.addEventListener('change', (e) => {
        document.documentElement.style.setProperty('--breakpoint', e.target.value + 'rem')
        bpEl.nextElementSibling.value = e.target.value + 'rem';
    });
</script>

## Auto grid

<a href="https://github.com/iamschulz/ssstyles/blob/main/css/autogrid.css" data-button>{% svg "github-mark.svg" %} Source</a>

The auto grid divides its children into groups of 2, 3 or 4, depending on what you write into the data attribute. The children will be fitted into the viewport based on available space.

You need to import the CSS file and assign the data attribute to use it.

```css
@import "ssstyles/css/autogrid.css" layer(layout);
```

<br>

```html
<div data-autogrid="1/3">
	<div data-card>What</div>
	<div data-card>is</div>
	<div data-card>love?</div>
</div>
```

<div data-autogrid="1/3">
    <div data-card>What</div>
    <div data-card>is</div>
    <div data-card>love?</div>
</div>
<br>

```html
<div data-autogrid="1/4">
	<div data-card>Baby</div>
	<div data-card>don't</div>
	<div data-card>hurt</div>
	<div data-card>me</div>
</div>
```

<div data-autogrid="1/4">
    <div data-card>Baby</div>
    <div data-card>don't</div>
    <div data-card>hurt</div>
    <div data-card>me</div>
</div>
<br>

```html
<div data-autogrid="1/2">
	<div data-card>Oh</div>
	<div data-card>no</div>
</div>
```

<div data-autogrid="1/2">
    <div data-card>Oh</div>
    <div data-card>no</div>
</div>

## Flex grid

<a href="https://github.com/iamschulz/ssstyles/blob/main/css/flexgrid.css" data-button>{% svg "github-mark.svg" %} Source</a>

The flex grid will spread its children evenly across the availbale space. It will line-break if necessary and automatically fill up the next line.

You need to import the CSS file and assign the data attribute to use it.

```css
@import "ssstyles/css/flexgrid.css" layer(layout);
```

<br>

```html
<div data-flexgrid>
	<div data-card>What is love?</div>
	<div data-card>Baby don't hurt me</div>
	<div data-card>Oh no</div>
</div>
```

<div data-flexgrid>
    <div data-card>What is love?</div>
    <div data-card>Baby don't hurt me</div>
    <div data-card>Oh no</div>
</div>

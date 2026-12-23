---
layout: index.njk
permalink: /index.html
nav:
    [
        { url: "#install", text: "Install" },
        { url: "#configuration", text: "Configuration" },
        { url: "#themes", text: "Themes" },
        { url: "#base-styles", text: "Base Styles" },
        { url: "#components", text: "Components" },
        { url: "#tips-and-tricks", text: "Tips and Tricks" },
    ]
---

Ssstyles is a very simple CSS style system. It consists of a classless stylesheet as a base layer and some small, optional components on top.

It's supposed to be:

-   Lightweight
-   Configurable
-   Hackable
-   Accessible

You can use this as a quick start for simple websites and build your own stuff on top.

---

## Install

You have multiple options to install Ssstyles. I provide two packages:

-   The **[base styles](#base-styles)**, which include a classless stylesheet for simple HTML sites
-   The complete **[base+components](#components)** package, which you can use to build more advanced sites

### CDN

Use this snippet to insert the **base styles**:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/ssstyles/dist/base.css" />
```

Use this snippet to insert the base styles **and all components**:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/ssstyles/dist/all.css" />
```

### npm

```bash
npm install ssstyles
```

```css
@layer base, layout, components;
@import "ssstyles" layer(base);
@import "ssstyles/css/transition.css" layer(base);
@import "ssstyles/css/basegrid.css" layer(layout);
@import "ssstyles/css/headline.css" layer(components);
/* Whatever components you need */

/* Or the complete package: */
@import "ssstyles/css/all.css" layer(base);
```

### Manual installation

You can also simply download the CSS file and include it however you wish:

<a href="https://cdn.jsdelivr.net/npm/ssstyles/dist/base.css" target="_blank" data-button>Base Styles (3.0kB)</a>

<a href="https://cdn.jsdelivr.net/npm/ssstyles/dist/all.css" target="_blank" data-button>Base and Components (6.6kB)</a>

All file sizes are gzipped.

### Bookmarklet

You can save this link to your bookmarks and press it on any site to make it use this stylesheet:
<a data-button href="javascript:(function(){[Array.from(document.querySelectorAll('style')), Array.from(document.querySelectorAll('link[href$=\'css\']')), Array.from(document.querySelectorAll('link[rel=\'stylesheet\']'))].flat().forEach((x) => x.remove());document.querySelectorAll('[style]').forEach((x) => x.setAttribute('style', ''));var linkElement = document.createElement('link');linkElement.rel = 'stylesheet';linkElement.type = 'text/css';linkElement.href = 'https://iamschulz.github.io/ssstyles/base.css';document.head.appendChild(linkElement);})();">Ssstylize</a>

### Changelog

<details>
<summary>Show full changelog</summary>

### 1.5.0
- fix custom property registration: all configuration properties now have valid `@property` rules, with defaults from the default theme
- minimal theme uses `normal` instead of `initial` for `--line-height` and `--letter-spacing`
- breaking change: setting a configuration property to `initial` now applies the default theme's value. Use `normal` to reset `--line-height` and `--letter-spacing`
- themes use `light-dark()` on color assignments, shrinking the theme files
- security updates

### 1.4.0
- inline forms are vertically aligned
- breakpoint is configurable by a custom property: `--breakpoint`
- fix sidebar navigation on large viewports
- sidebar navigation width is configruable by a custom property: `--sidebar-width`

### 1.3.14
- security updates
- updated CI pipeline
- updated docs html validity

### 1.3.10 - 1.3.13
- security updates

### 1.3.9
- fix details/summary on forced colors

### 1.3.8
- better high contrast mode

### 1.3.7
- add animation override

### 1.3.6
- add rounded corners to dialog
- make height and max-height transitionable
- make avatars and buttons play nice
- fix vertical stretch of basegrid

### 1.3.5
-   support for nuxt and nextjs
-   add theme override

### 1.3.4
-   experimental support for nuxt and nextjs

### 1.3.3
-   add nuxt/nextjs base ids to body selector

### 1.3.2
-   fix header content boundaries

### 1.3.1
-   Add missing default to autogrid

### 1.3.0

-   add ocean theme
-   fix alignments on definition lists
-   animate details/summary content

### 1.2.1

-   Fix autogrid margins
-   Fix avatar alignment and links
-   Fix card margins

### 1.2.0

-   Overhauled base grid
-   Fix iOS viewport bug
-   Breakout component has full-width background
-   Header has full-width background
-   Add popover element support
-   Style scrollbars

### 1.1.1

-   Fix mismatched font colors
-   Add `:invalid` to forms
-   Fix card background border radius

### 1.1.0

-   Add **view-transition** component

### 1.0.4

-   Add **Columns** component
-   Fix units in Auto Grid

### 1.0.3

-   Add **Spoiler** component
-   Add **Comment** component
-   Add **Avatar** component
-   Fix item alignment in **Carousel** component
-   Round dynamic font size to steps of `1px`
-   Safely typed config with `@property`

### 1.0.2

-   Add **Themes**
-   Use `border-box` for all elements
-   Fix **Navigation** component sliding beneath the **Breakout** component in z-axis
-   Fix font color on **Card** component

### 1.0.1

-   Move `styles.css` to `all.css`

### 1.0.0

-   Initial release

</details>

---

## Configuration

Update the following custom properties to personalize the stylesheet:

```css
--col-bg: <color>;
--col-bg2: <color>;
--col-bg3: <color>;
--col-fg: <color>;
--col-fg2: <color>;
--col-accent: <color>;
--col-accent2: <color>;
--col-accent-contrast: <color>;
--font: <string>;
--font-mono: <string>;
--font-size-min: <length>;
--font-size-max: <length>;
--line-height: <integer> | <length> | normal;
--letter-spacing: <length>;
--body-width: <length>;
--sidebar-width: <length>;
--breakpoint: <length>;
--border-radius: <length>;
```

[Read further configuration details](./configuration)

---

## Themes

I've added some themes, in case you don't like the default look. To apply a theme, you need to add a new layer (the `themes` one) and import the theme into it:

```css
@layer base, themes, layout, components;
@import "ssstyles" layer(base);
@import "ssstyles/css/themes/business.css" layer(themes);
@import "ssstyles/css/transition.css" layer(base);
/* ... */
```

You can also link to a theme directly in HTML:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/ssstyles/dist/base.css" />
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/ssstyles/dist/themes/business.css" />
```

Here's a list of all available themes:

<section data-carousel>
    <article data-card>
        <figure data-card-background>
            <img src="./default.jpg" alt="Screenshot of this website with neutral background and font colors and bright pink accents" width="400" height="240" loading="lazy">
        </figure>
        <footer>
            <input type="radio" data-toggle id="theme-default" name="theme" value="default" checked>
            <label for="theme-default"><code>default</code></label>
            <a aria-label="Source code on GitHub" href="https://github.com/iamschulz/ssstyles/blob/main/css/themes/default.css">{% svg "github-mark.svg" %}</a>
        </footer>
    </article>
    <article data-card>
        <figure data-card-background>
            <img src="./business.jpg" alt="Screenshot of this website with neutral background and font colors and bluesh-grey accents" width="400" height="240" loading="lazy">
        </figure>
        <footer>
            <input type="radio" data-toggle id="theme-business" name="theme" value="business">
            <label for="theme-business"><code>business</code></label>
            <a aria-label="Source code on GitHub" href="https://github.com/iamschulz/ssstyles/blob/main/css/themes/business.css">{% svg "github-mark.svg" %}</a>
        </footer>
    </article>
    <article data-card>
        <figure data-card-background>
            <img src="./ocean.jpg" alt="Screenshot of this website with blueish background and font colors and blue-green accents" width="400" height="240" loading="lazy">
        </figure>
        <footer>
            <input type="radio" data-toggle id="theme-ocean" name="theme" value="ocean">
            <label for="theme-ocean"><code>ocean</code></label>
            <a aria-label="Source code on GitHub" href="https://github.com/iamschulz/ssstyles/blob/main/css/themes/ocean.css">{% svg "github-mark.svg" %}</a>
        </footer>
    </article>
    <article data-card>
        <figure data-card-background>
            <img src="./minimal.jpg" alt="Screenshot of this website in only black and white">
        </figure>
        <footer>
            <input type="radio" data-toggle id="theme-minimal" name="theme" value="minimal">
            <label for="theme-minimal"><code>minimal</code></label>
            <a aria-label="Source code on GitHub" href="https://github.com/iamschulz/ssstyles/blob/main/css/themes/minimal.css">{% svg "github-mark.svg" %}</a>
        </footer>
    </article>
    <article data-card>
        <figure data-card-background>
            <img src="./terminal.jpg" alt="Screenshot of this website with green background and font colors, entirely in a monospace font" width="400" height="240" loading="lazy">
        </figure>
        <footer>
            <input type="radio" data-toggle id="theme-terminal" name="theme" value="terminal">
            <label for="theme-terminal"><code>terminal</code></label>
            <a aria-label="Source code on GitHub" href="https://github.com/iamschulz/ssstyles/blob/main/css/themes/terminal.css">{% svg "github-mark.svg" %}</a>
        </footer>
    </article>
    <article data-card>
        <figure data-card-background>
            <img src="./graphic-design-is-my-passion.jpg" alt="Screenshot of this website with garishly bright background and font colors. Also, Comic Sans" width="400" height="240" loading="lazy">
        </figure>
        <footer>
            <input type="radio" data-toggle id="theme-passion" name="theme" value="graphic-design-is-my-passion">
            <label for="theme-passion"><code>graphic-design-is-my-passion</code></label>
            <a aria-label="Source code on GitHub" href="https://github.com/iamschulz/ssstyles/blob/main/css/themes/graphic-design-is-my-passion.css">{% svg "github-mark.svg" %}</a>
        </footer>
    </article>
</section>

<script>
    document.querySelectorAll('[data-toggle][id^=theme]').forEach(x => {
        if (currentTheme === x.value) {
            x.setAttribute('checked', 'checked');
        } else {
            x.removeAttribute('checked');
        }
        x.addEventListener('change', (e) => {
            if (!e.returnValue) { return; }
            const name = e.target.value;
            selectTheme(name);
        });
    })
</script>

---

## Base Styles

You can opt to use only the base package. This one uses only html tags as selectors and is meant to work with any website that hase some clean HTML right out of the box. It applies some styles to native elements, adds a basic layout and color theming. It's neither the lightest, nor the most feature complete, but it's also not too far off.

The base package also serves as the foundation to all other components.

Here are some included elements:

<article data-card data-shadow="2-hover">
    <a data-card-link href="{{ './base-styles' | url }}" aria-label="Base Styles"></a>
    <figure data-card-background>
        {% svg "base.svg" %}
        <figcaption>Base Styles</figcaption>
    </figure>
</article>

---

## Components

Here are some optional components. Most of the time, you can use them by importing the CSS file into your own styles and adding the corresponding data attribute to the element.

```css
@import "ssstyles/css/mycomponent.css" layer(components);
```

```html
<div data-mycomponent></div>
```

Here's a list of all available components:

<ul data-autogrid="1/4" data-hint="nolist">
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './layout' | url }}" aria-label="Layout"></a>
        <figure data-card-background>
            {% svg "layout.svg" %}
            <figcaption>Layout</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './nav' | url }}" aria-label="Nav"></a>
        <figure data-card-background>
            {% svg "nav.svg" %}
            <figcaption>Nav</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './skip-link' | url }}" aria-label="Skiplink"></a>
        <figure data-card-background>
            {% svg "skiplink.svg" %}
            <figcaption>Skiplink</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './headline' | url }}" aria-label="Headline"></a>
        <figure data-card-background>
            {% svg "headline.svg" %}
            <figcaption>Headline</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './columns' | url }}" aria-label="Columns"></a>
        <figure data-card-background>
            {% svg "columns.svg" %}
            <figcaption>Columns</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './card' | url }}" aria-label="Card"></a>
        <figure data-card-background>
            {% svg "card.svg" %}
            <figcaption>Card</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './breakout' | url }}" aria-label="Breakout"></a>
        <figure data-card-background>
            {% svg "breakout.svg" %}
            <figcaption>Breakout</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './group' | url }}" aria-label="Group"></a>
        <figure data-card-background>
            {% svg "group.svg" %}
            <figcaption>Group</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './callout' | url }}" aria-label="Callout"></a>
        <figure data-card-background>
            {% svg "callout.svg" %}
            <figcaption>Callout</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './shadow' | url }}" aria-label="Shadow"></a>
        <figure data-card-background>
            {% svg "shadow.svg" %}
            <figcaption>Shadow</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './toggle' | url }}" aria-label="Toggle"></a>
        <figure data-card-background>
            {% svg "toggle.svg" %}
            <figcaption>Toggle</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './loading' | url }}" aria-label="Loading"></a>
        <figure data-card-background>
            {% svg "loading.svg" %}
            <figcaption>Loading</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './carousel' | url }}" aria-label="Carousel"></a>
        <figure data-card-background>
            {% svg "carousel.svg" %}
            <figcaption>Carousel</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './action-link' | url }}" aria-label="Action Link"></a>
        <figure data-card-background>
            {% svg "actionlink.svg" %}
            <figcaption>Action Link</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './avatar' | url }}" aria-label="Avatar"></a>
        <figure data-card-background>
            {% svg "avatar.svg" %}
            <figcaption>Avatar</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './comment' | url }}" aria-label="Comment"></a>
        <figure data-card-background>
            {% svg "comment.svg" %}
            <figcaption>Comment</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './contact-links' | url }}" aria-label="Contact Links"></a>
        <figure data-card-background>
            {% svg "contactlinks.svg" %}
            <figcaption>Contact Links</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './spoiler' | url }}" aria-label="Spoiler"></a>
        <figure data-card-background>
            {% svg "spoiler.svg" %}
            <figcaption>Spoiler</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './animations' | url }}" aria-label="Animations"></a>
        <figure data-card-background>
            {% svg "animations.svg" %}
            <figcaption>Animations</figcaption>
        </figure>
    </li>
    <li data-card data-shadow="2-hover">
        <a data-card-link href="{{ './view-transitions' | url }}" aria-label="View Transitions"></a>
        <figure data-card-background>
            {% svg "viewtransitions.svg" %}
            <figcaption>View Transitions</figcaption>
        </figure>
    </li>
</ul>

---

## Tips and Tricks

### Modify a component

Every component's CSS is linked on its page. Since all styles are packed into a layer, their specificity as squashed to 1. That means you can use the selector of the component and write your own styles on top.

Don't like that the sparkle animation uses the ✨-emoji?

```css
[data-sparkle]::before,
[data-sparkle]::after {
	content: "👁️";
}
```

<p class="sparkle-demo">Why would you do that?<br>
<span data-sparkle>I have no idea.</span> But now you can.</p>

I would advise that you put your own modifications into a layer as well, to keep the specificity down. That'll help you keep your code organised.

### Color scheme override

You can add the attribute `force-scheme="dark"` or `force-scheme="light"` to the `<html>` tag to force a color scheme. This can be useful when adding a JS-powered theme switch that overrides the system settings.

You can also add the `force-scheme` attribute to other tag to use a certain color scheme on it and its children.

```html
<div data-group>
    <div data-card force-scheme="dark">I'm always dark</div>
    <div data-card force-scheme="light">I'm always bright</div>
</div>
```

<div data-group>
    <div data-card force-scheme="dark">I'm always dark</div>
    <div data-card force-scheme="light">I'm always bright</div>
</div>

### Animation preference override

The same works for reduced animations. You can add the attribute `force-animation="true"` or `force-animation="false"` to the `<html>` tag or any other tag. Note that the `prefers-reduced-motion: reduced` query still has priority!

```html
<div data-group>
    <div data-card data-sparkle force-animation="false">I'm always still</div>
    <div data-card data-sparkle force-animation="true">I'm animated</div>
</div>
```

<p>
    <span data-sparkle force-animation="false">I'm always still</span><br>
    <span data-sparkle force-animation="true">I'm animated</span>
</p>

### Transitions

Some components need a different transition than others - for example, combining the Card component (`transition: translate`) with a Shadow (`transition: box-shadow`). CSS would normally overwrite one transition with the other. I've added transitions to a global selector and put the `transition-time` in a variable that defaults to `0s`.

Here is a list of all available transition variables:

```css
--t-transform
--t-translate
--t-rotate
--t-scale
--t-box-shadow
--t-color
--t-background
--t-border-color
--t-opacity
--t-filter
```

That way I can enable and combine selected transitions by setting a time:

```css
.shrink {
	--t-scale: 0.5s;

	&:hover {
		scale: 0.8;
	}
}

.fade {
	--t-opacity: 0.5s;

	&:hover {
		opacity: 0.2;
	}
}
```

<div data-card class="demo-transition shrink fade">
    <code>.shrink.fade</code>
</div>

In order to get transitions working you need to import the package:

```css
@import "ssstyles/css/transition.css" layer(base);
```

It's already included in the full package. It's not included in the base styles, since there are not combined transitions in there.

### Custom fonts

You can include your own webfonts and set them via custom properties:

```css
--font: "Inter";
--font-mono: "Fira Code";
--font-accent: "Lobster";
```

Make sure you set a [working fallback option](https://developer.mozilla.org/en-US/docs/Web/CSS/@font-face/font-display) and [adjust for font size diffenreces](https://screenspan.net/fallback) to minimize [CLS](https://web.dev/articles/cls?hl=de).

### Include Tailwind

Tailwind works great as style tokens on top of Ssstyles. You can even include Ssstyles' custom properties as Tailwind classes. Insert this into your `tailwind.config.js`:

```js
module.exports = {
	theme: {
		extend: {
			colors: {
				fg: "var(--col-fg)",
				fg2: "var(--col-fg2)",
				bg1: "var(--col-bg1)",
				bg2: "var(--col-bg2)",
				bg3: "var(--col-bg3)",
				accent: "var(--col-accent)",
				accent2: "var(--col-accent2)",
				"accent-contrast": "var(--col-accent-contrast)",
			},
			fontFamily: {
				base: "var(--font)",
				mono: "var(--font-mono)",
				accent: "var(--font-accent)",
			},
		},
	},
	variants: {},
	plugins: [],
};
```

You can use it like this:

```html
<article data-card class="bg-accent text-accent-contrast">I'm a modified card!</article>
```

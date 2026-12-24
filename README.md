# Frontend Mentor - Art gallery website solution

This is a solution to the [Art gallery website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/art-gallery-website-yVdrZlxyA). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each page depending on their device's screen size
- See hover states for all interactive elements throughout the site
- **Bonus**: Use [Leaflet JS](https://leafletjs.com/) to create an interactive location map with custom location pin

All three are done, including the bonus map.

### Screenshot

![Desktop view of the home page](./screenshot.jpg)

### Links

- Solution URL: [github.com/jonghwascript/art-gallery-website](https://github.com/jonghwascript/art-gallery-website)
- Live Site URL: [jonghwascript.github.io/art-gallery-website](https://jonghwascript.github.io/art-gallery-website/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (design tokens taken from the Figma design system)
- Flexbox
- CSS Grid
- Mobile-first workflow (breakpoints at 768px and 1200px)
- `<picture>` with 1x / 2x sources for each screen size
- [Leaflet](https://leafletjs.com/) 1.9.4 with [OpenStreetMap](https://www.openstreetmap.org/) tiles
- [Google Fonts](https://fonts.google.com/) - Big Shoulders Display and Outfit

No framework and no build step: open `index.html` through any static server.

### What I learned

**Size buttons with minimums, not fixed values.**
A fixed `width` and `height` looked right in the design but broke as soon as the label grew (text-only zoom, translation, a longer label). Minimums keep the design size and let the button grow when it has to.

```css
.btn {
  display: inline-flex;
  min-width: 260px;
  min-height: 72px;
  max-width: 100%; /* never wider than the screen: the label wraps instead */
}
```

**Lay out overlapping designs with flexbox where possible.**
The desktop hero first used absolute `top` / `left` values copied from Figma, so a longer description could run into the button. Now only the photo is absolute (it sits behind the text), and the text is a flex row: the title on the left, and the description and button grouped and centered on the right.

**Recolor one SVG with `mask`.**
An SVG in `<img>` or `background-image` can't be recolored with CSS. Using the SVG as a mask and painting it with `background-color` lets one file be white on the dark footer, dark on the gold footer, and change color on hover.

```css
.social__link {
  background-color: var(--footer-fg);
  mask: var(--icon) center / contain no-repeat;
}
```

The catch: Windows high-contrast mode overrides background colors, so the icons vanish. The footer opts out with `forced-color-adjust: none`.

**Check accessibility against a checklist, not by feel.**
Going through [The A11Y Project checklist](https://www.a11yproject.com/checklist/) found problems I had missed:

- White text on the gold hover color is about 2.5:1, below the 3:1 minimum for large text. The hover label is now dark (about 7.3:1).
- A gold focus ring on a white page is also about 2.5:1. The focus ring now has two layers (white and dark), so it shows on light and dark backgrounds.
- On the location page the "Back to home" button is shown first but was reached last with the keyboard, after every map control. It now comes before the map in the HTML.
- Both pages had the same `<title>`.

**Respect "reduce motion" in third-party code too.**
Leaflet has options for zoom and fade animations, but popup auto-pan and keyboard panning call `map.panBy()`, which always animates. Wrapping `panBy` on this one map turns that off when the user asks for less motion:

```js
var animate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!animate) {
  var panBy = map.panBy;
  map.panBy = function (offset, options) {
    return panBy.call(this, offset, L.extend({}, options, { animate: false }));
  };
}
```

### Continued development

- Use `rem` for font sizes so text follows the browser's default font size setting, not only page zoom.
- Make the social icons easier to tap: a 44px link around the 20px icon.
- Test with a real screen reader and in Windows high-contrast mode, especially the desktop hero title (`background-clip: text` with a transparent text color).

### Useful resources

- [The A11Y Project - Checklist](https://www.a11yproject.com/checklist/) - A short WCAG checklist I used to review the finished pages.
- [WCAG 2.2 Understanding documents](https://www.w3.org/WAI/WCAG22/Understanding/) - Explain what each rule means, for example non-text contrast for focus rings.
- [Leaflet documentation](https://leafletjs.com/reference.html) - Map options, markers and popups.
- [MDN - mask](https://developer.mozilla.org/en-US/docs/Web/CSS/mask) - How to recolor SVG icons with CSS.
- [MDN - forced-colors](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors) - How high-contrast mode changes colors.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) in VS Code as a reviewer and pair programmer.

- **Layout review**: it pointed out that the fixed button size and the absolute desktop hero would break with larger text, then refactored both. It measured element positions in the browser before and after, so the default layout stayed the same as the design.
- **Code comments**: it wrote comments explaining why some lines stay even though they change nothing today, and why the icons use `mask`.
- **Accessibility review**: it checked the code against the A11Y Project checklist, calculated color contrast, and fixed the issues it found (listed above).
- **Git and docs**: it split the work into commits with Conventional Commit messages, took the screenshot, and drafted this README.

What worked well: asking "why" about a single line usually led to a better fix, not just an explanation. What to watch: some things it could not check itself, such as the reduced-motion setting and high-contrast mode, so I still need to test them by hand.

## Author

- Website - [Add your name here](https://www.your-site.com)
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
- Twitter - [@yourusername](https://www.twitter.com/yourusername)

## Acknowledgments

- [Frontend Mentor](https://www.frontendmentor.io) for the design and assets.
- [Leaflet](https://leafletjs.com/) and [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) for the map.
- [The A11Y Project](https://www.a11yproject.com/) for the accessibility checklist.

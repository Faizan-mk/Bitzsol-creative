# Bitzsol-creative

Static multi-page site. No build step: open any `.html` file, or serve the folder
(`python3 -m http.server 5173`) so page-to-page transitions work.

## Structure

| Path | What it is |
| --- | --- |
| `index.html`, `community.html`, `local-domination.html`, `restaurants.html`, `free-course.html`, `spark-notes.html`, `case-studies.html`, `case-study-karachi-grill-house.html`, `contact.html`, `privacy-policy.html`, `terms-and-conditions.html` | One file per page |
| `article.html?p=<id>` | Spark Notes article template; content comes from `js/articles.js` |
| `components/header.js` | Shared header + navigation (and the first-visit intro). Edit once, every page updates |
| `components/footer.js` | Shared footer |
| `css/styles.css` | Design system (colours, layout, components, light/dark) |
| `css/motion.css` | Intro, stacked sticky sections, scroll reveals, progress bar, hover and ambient loops |
| `js/main.js` | Theme switch, menu, dropdown, pricing toggle, carousels, home hero phase cycler, article rendering |
| `js/motion.js` | Smooth scroll (Lenis), section stacking, reveal tagging (IntersectionObserver), counters |
| `js/tailwind.config.js` | Tailwind Play CDN brand tokens |

Each page is `<site-header></site-header>`, a `<main>`, and `<site-footer></site-footer>`;
`<body data-page="…">` tells the header which nav link to highlight.

## Photos

Photos are served from the Unsplash CDN (free Unsplash licence). Client names,
testimonials, numbers and photos are sample content: replace them with real data before launch.

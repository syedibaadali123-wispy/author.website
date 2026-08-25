# Joshua Shooter — Author Website

A full front-end build of the author landing page mockup: hero with featured book,
"as featured in" strip, author bio, book showcase, reader testimonials, upcoming
book teaser, email subscribe block, and footer. Plain HTML/CSS/JS — no build step,
no framework, no dependencies to install.

## 1. Folder structure

```
joshua-author-site/
├── index.html          → all page content and section markup
├── css/
│   └── style.css       → every style: colors, type, layout, responsive rules
├── js/
│   └── script.js       → mobile menu toggle, scroll-reveal animation, subscribe form
├── images/
│   └── cover-art.svg   → the reusable "wheat field at dusk" book-cover artwork
└── README.md           → this file
```

Everything is self-contained. There's no database, no server-side code, and no
build tools — you can open it, edit it, and re-upload it anywhere that serves
static files.

## 2. How to view it locally

**Easiest option:** double-click `index.html` and it will open directly in your
browser. Everything will work except the subscribe form (see step 4).

**Recommended option (so relative paths and the subscribe form behave exactly
like they will on a real server):**

1. Install [VS Code](https://code.visualstudio.com/) (or use any code editor).
2. Install the **Live Server** extension.
3. Right-click `index.html` → "Open with Live Server."

Or, if you're comfortable with a terminal and have Python installed:

```bash
cd joshua-author-site
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## 3. Publishing it online

Any static hosting works. Two of the simplest, free options:

- **Netlify** — drag the whole `joshua-author-site` folder onto
  [app.netlify.com/drop](https://app.netlify.com/drop). It's live in seconds.
- **GitHub Pages** — push the folder to a GitHub repo, then turn on Pages in
  the repo's Settings → Pages, pointing at the root of the `main` branch.

If you want a custom domain (e.g. `joshuashooter.com`), both platforms let you
attach one in their dashboard once the site is live.

## 4. Things you'll want to customize

| What | Where to change it |
|---|---|
| Author name / tagline | `index.html` — search for `JOSHUA SHOOTER` (appears in header and footer) |
| Hero headline & blurb | `index.html` — inside `<section class="hero">` |
| Author bio & photo | `index.html` — inside `<section class="author">`. Replace the placeholder SVG silhouette with a real `<img src="images/your-photo.jpg">` |
| Book titles, cover blurbs | `index.html` — inside `<section class="showcase">` and `<section class="upcoming">` |
| Book cover artwork | `images/cover-art.svg` is a generated placeholder. Swap in your real cover design, or replace the `background-image:url('images/cover-art.svg')` inline styles with your own JPG/PNG cover images |
| Testimonials | `index.html` — inside `<section class="testimonials">`, four `<article class="t-card">` blocks |
| "As Featured In" logos | `index.html` — inside `<section class="featured">`. Currently text names; swap for real logo images if you have them |
| Colors | `css/style.css` — the `:root { ... }` block at the top defines every color as a named variable (`--olive-deep`, `--umber`, `--gold`, `--accent`, etc.) |
| Fonts | `css/style.css` — the `@import` line at the top pulls Fraunces (headings) + Inter (body) + IBM Plex Mono (small labels) from Google Fonts |
| Email subscribe form | `js/script.js` — the form currently just shows a confirmation message. Connect it to Mailchimp, ConvertKit, Substack, or any provider by replacing the code inside `form.addEventListener('submit', ...)` with a `fetch()` call to that provider's API |
| Buy/reserve buttons | `index.html` — buttons like "Get the Book" and "Reserve Your Copy" currently link to in-page sections (`#showcase`, `#subscribe`). Point them to your real Amazon/Bookshop/publisher links instead |

## 5. Notes on what's built in

- **Responsive**: the layout adapts at 980px (tablet) and 760px (mobile),
  including a slide-down mobile nav menu.
- **Scroll-reveal animation**: sections gently fade/slide in as you scroll,
  and this is automatically skipped for anyone with "reduce motion"
  turned on in their OS settings.
- **Accessible**: visible keyboard focus states on buttons/links/inputs,
  semantic HTML (`<header>`, `<nav>`, `<section>`, `<footer>`), and alt-style
  labeling on icon buttons.
- **No external JS dependencies** — `script.js` is vanilla JavaScript, so
  there's nothing to `npm install`.

## 6. Quick start checklist

1. [ ] Replace the author photo placeholder with a real photo
2. [ ] Replace `cover-art.svg` with your real book cover(s), or design new ones
3. [ ] Swap in real testimonial quotes and names
4. [ ] Point CTA buttons at real purchase links
5. [ ] Connect the subscribe form to your email provider
6. [ ] Update the footer copyright name/year and publisher name
7. [ ] Deploy to Netlify or GitHub Pages

# avipatel97.github.io

Personal website and public-facing bio for Avi Patel, live at [avipatel97.github.io](https://avipatel97.github.io/).

## What it is

A one-page public bio: who I am, what I'm working on, what I've published, and what I'm into.
Linked from my Instagram, Facebook, and LinkedIn bios.

It is plain HTML, CSS and JavaScript. There is nothing to install and nothing to build.

## How to view it

- **Live:** open https://avipatel97.github.io/
- **From this folder:** double-click `index.html`. It opens in your browser.
- **Local server** (closest to the live site). From this folder run:

  ```bash
  python -m http.server 8000 --bind 127.0.0.1
  ```

  Then open http://localhost:8000/ and press Ctrl+C in the terminal when done.

## How to change it

1. Edit `index.html`. All the words on the site are in that one file.
   Current and past roles, publications, projects and interests are plain `<li>` lines
   inside the About section. Copy a neighbouring line and change it.
2. Run the checker:

   ```bash
   python tools/check.py
   ```

   It should end with "All offline checks passed."
3. Look at the page in a browser, on a wide window and a narrow one.
4. Add a dated entry to `CHANGELOG.md`.
5. Commit and push to `master`. GitHub Pages updates the live site within a couple of minutes.

Things to know before editing:

- Do not add, remove or reorder the `<section>` blocks in `index.html`. The stylesheet
  styles them by position. Hide a section with `display: none` instead.
- The Stories and Thoughts sections are hidden placeholders. Leave them in place.
- Emojis come from [Emojipedia](https://emojipedia.org/). `&zwj;` is only needed when merging emojis.
- Use em dashes (—) in body text, not hyphens.
- This repository is public. Do not put private contact details in any file.

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The whole site. Home, About and Contact sections, plus hidden Stories and Thoughts sections. |
| `style/style.css` | All styling. |
| `scripts/index.js` | Navigation, scroll animations, mobile fixes, and the right-click disable. |
| `scripts/modal.js` | Modal and carousel for the hidden Stories gallery (not in use). |
| `scripts/canvas.js` | Homepage particle animation. Must stay loaded at the end of `index.html` or the animation breaks. |
| `scripts/pt.min.js` | Library that powers the homepage animation. |
| `scripts/jquery-3.6.0.min.js`, `jquery.mixitup.min.js`, `jquery.waypoints.min.js`, `prefixfree.min.js` | Vendored libraries. |
| `fonts/` | Raleway font and Material Design Icons. |
| `img/filler.jpg` | Home background image on small screens. |
| `privacy.html` | Standalone, general privacy policy page required by Google for personal-use apps. Not linked from the homepage. |
| `tools/check.py` | Checker script. Run after every change. |
| `CHANGELOG.md` | Dated history of every change. |
| `AGENTS.md` | Full technical handoff notes for an AI agent or developer. Start there for anything beyond a text edit. |

## Other notes

- Google Analytics is wired up with tag `G-DD8PMVCDKN` in the page head.
- Git may print "LF will be replaced by CRLF" warnings on this Windows machine. They are harmless.
- Font Awesome kit, in case it's ever needed again:

  ```html
  <script src="https://kit.fontawesome.com/3cc8c7d41e.js" crossorigin="anonymous"></script>
  ```

## Roadmap

- Put website mentions below their respective sections
- Use my favorite writings as sections in a website blog
- Good books (Goodreads widget), movies (IMDb widget), articles, podcasts
- Update the site with fellowship once decided
- Update the contact email before leaving UCSD

## Contact

Avi Patel

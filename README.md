# avipatel97.github.io

Personal website and public-facing bio for Avi Patel, live at [avipatel97.github.io](https://avipatel97.github.io/).

## Purpose

A public-facing bio: who I am, what I'm working on, what I've published, and what I'm into.
Linked from my Instagram, Facebook, and LinkedIn bios.

## Structure

| Path | What it is |
| --- | --- |
| `index.html` | The whole site. One page with Home, About, and Contact sections. Stories and Thoughts sections exist but are hidden. |
| `style/style.css` | All styling. |
| `scripts/index.js` | Navigation, scroll animations, mobile fixes, and the right-click disable. |
| `scripts/modal.js` | Modal and carousel for the hidden Stories gallery. |
| `scripts/canvas.js` | Homepage particle animation. Must stay loaded at the end of `index.html` or the animation breaks. |
| `scripts/pt.min.js` | Powers the rotating homepage animation. |
| `scripts/jquery-3.6.0.min.js`, `jquery.mixitup.min.js`, `jquery.waypoints.min.js`, `prefixfree.min.js` | Vendored libraries. |
| `fonts/mdi/` | Material Design Icons. |
| `img/` | Images, including slides for the hidden gallery. |
| `CHANGELOG.md` | Dated history of every change. |

## Working on the site

- No build step. Edit `index.html` and open it in a browser, or push to `master` and GitHub Pages redeploys.
- Google Analytics is wired up with tag `G-DD8PMVCDKN` in the page head.
- Emojis come from [Emojipedia](https://emojipedia.org/). `&zwj;` is only needed when merging emojis.
- Use em dashes (—) in body text, not hyphens.
- `index.html` uses CRLF line endings; the scripts use LF.

## Roadmap

- Put website mentions below their respective sections
- Use my favorite writings as sections in a website blog
- Good books (Goodreads widget), movies (IMDb widget), articles, podcasts
- Update the site with fellowship once decided
- Update the contact email before leaving UCSD
- Decide on the subtext line wording (currently "physician | informaticist | adventurer")

## Notes

Font Awesome kit, in case it's ever needed again:

```html
<script src="https://kit.fontawesome.com/3cc8c7d41e.js" crossorigin="anonymous"></script>
```

## Contact

Avi Patel

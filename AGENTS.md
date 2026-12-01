# AGENTS.md

Handoff notes for an AI agent (or person) picking up this project with no other context.
Read this whole file before changing anything. Last updated 2026-11-30.

> **Everything in this folder is public.** The repository is public on GitHub and GitHub
> Pages serves the files. That includes this file. Never write private details here or
> anywhere else in the project: no phone numbers, no personal email addresses, no home
> address, no passwords or keys.

## a. What this project is

The personal website of Avi Patel, an emergency medicine physician. It is a public bio:
who he is, current and past roles, publications, side projects, interests, and contact links.

- Live at https://avipatel97.github.io/
- Linked from his Instagram, Facebook, LinkedIn and Google Scholar profiles.
- Readers are colleagues, recruiters, fellowship programs and friends. Accuracy matters more
  than flash. A wrong title or a dead link is the worst kind of bug here.
- Avi is the only owner. He edits rarely (a few times a year) and usually asks an agent to do it.

It is one static HTML page plus one tiny standalone page. There is no build step, no
framework, no package manager, no server code, and no database.

## b. Files

| Path | What it does |
| --- | --- |
| `index.html` | The whole site. Sections in order: `#home`, `#about`, `#stories` (hidden), `#thoughts` (hidden), `#contact`, then `<footer>`. All visible text content lives here. |
| `style/style.css` | All styling. Styles sections by position (`section:nth-of-type(N)`), not by id. See section e. |
| `scripts/index.js` | Hand-written. Right-click disable, sticky nav, nav highlighting, smooth scroll, mobile menu, scroll-in animations. Also parked code for the hidden sections. |
| `scripts/modal.js` | Hand-written. Modal and carousel for the hidden Stories gallery. Parked, placeholder text only. |
| `scripts/canvas.js` | Hand-written. Animated particle background on `#home`. Loaded by the last line of `index.html`. |
| `scripts/pt.min.js` | Third party. Pt v0.x (2015-2016, William Ngan). Canvas drawing library used only by `canvas.js`. |
| `scripts/jquery-3.6.0.min.js` | Third party. jQuery. Used by all three hand-written scripts. |
| `scripts/jquery.waypoints.min.js` | Third party. Waypoints 4.0.1. Fires the scroll-in animations. |
| `scripts/jquery.mixitup.min.js` | Third party. MixItUp 2. Filter for the hidden Stories gallery. |
| `scripts/prefixfree.min.js` | Third party. Adds CSS vendor prefixes at runtime. |
| `fonts/Raleway-*.ttf` | Body font, loaded by `@font-face` in `style.css`. |
| `fonts/mdi/` | Material Design Icons 4.7.95 (CSS plus webfont files). Icon classes look like `mdi mdi-linkedin`. |
| `img/filler.jpg` | Home background image shown below 960px wide, behind the canvas. |
| `android-chrome-512x512.png` | Doubles as the photo of Avi in the About section. Do not replace it with a logo. |
| `favicon*`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `mstile-150x150.png`, `safari-pinned-tab.svg` | Browser and home-screen icons. |
| `site.webmanifest`, `browserconfig.xml` | Icon metadata for Android and Windows. |
| `privacy.html` | Standalone, general privacy policy page, live at `https://avipatel97.github.io/privacy.html`. Google requires a public privacy URL for Avi's personal-use apps. Not linked from the homepage, marked `noindex`. Keep the wording app-agnostic. Do not delete or rename it. |
| `tools/check.py` | Offline sanity check. Run it after every change. See section f. |
| `.claude/launch.json` | Lets a Claude Code agent start the local test server by name (`site`). Other agents can ignore it. |
| `.github/workflows/codeql-analysis.yml` | GitHub CodeQL security scan of the JavaScript. Does not deploy anything. |
| `.idea/` | Avi's IntelliJ IDE settings. Leave alone. |
| `README.md` | Human-facing overview. |
| `CHANGELOG.md` | Dated history of every change, newest first. Add an entry for every change you make. |
| `AGENTS.md` | This file. |

There is no `img/slides/` folder in the repository. `modal.js` refers to it for a feature
that is not built.

## c. How the page works, end to end

1. The browser loads `index.html`. The `<head>` loads `style.css`, the icon font, Google Fonts
   (Open Sans, used only for the footer year and one hidden date style), then the scripts in
   this order: jQuery, MixItUp, Waypoints, prefixfree, Pt, `index.js`, `modal.js`. Then the
   Google Analytics tag.
2. The body is parsed. The very last line of the file loads `scripts/canvas.js`.
3. `canvas.js` runs at once. `floatySpace()` creates a Pt `CanvasSpace`, which appends a
   `<canvas id="canvas">` inside `<div id="pt">`, adds the dots and lines, and calls
   `space.play()`. On window resize the handler at the bottom of the file stops the old
   space, removes the canvas, and calls `floatySpace()` again.
4. On DOM ready, the function in `index.js` runs:
   - Blocks the right-click menu (`contextmenu` handler).
   - Detects mobile with `MOBILE_UA_PATTERN`. On mobile it freezes the height of `#home`
     and makes the nav permanently fixed.
   - Scroll handler: toggles class `fixed` on `<nav>` (desktop), works out the current
     section and calls `highlightLink(id)`, and adds `disable-hover` to `<body>` while scrolling.
   - Click handler on every `.page-link`: reads the target section id from the element's
     `dest` attribute and smooth-scrolls to it. Nav links, the "my story" button and the
     footer up-arrow all use this.
   - `.mdi-menu` click toggles the mobile menu (class `visible` on `.link-wrap`).
   - `onScrollInit($('.waypoint'))`: for each `.waypoint` element, registers a Waypoint.
     When the element scrolls into view it gets class `animated` plus the class named in its
     `data-animation` attribute. `style.css` defines those classes inside the 960px media query.
   - Parked: `posFilterBar()`, `$('#gallery').mixItUp({})`, `mixClear()` and the
     `.thoughts-wrap` hover handler serve the hidden sections.
5. On DOM ready, `modal.js` runs: defines `modalText`, binds the gallery buttons to
   `fillModal(id)`, and sets up the carousel (`setDimensions()`, `shiftSlide(direction)`,
   `dragPos()`). None of this is reachable by a visitor while `#stories` is hidden.

To change what the site says, edit `index.html` only. The scripts contain no site content.

## d. Stored state

There is none. The site keeps no data.

- No cookies, `localStorage`, `sessionStorage` or IndexedDB are used by the site's own code.
- No forms are submitted. The contact form in `index.html` is commented out.
- No backend, no API calls, no environment variables, no config files with secrets.
- Google Analytics (`gtag.js`, measurement id `G-DD8PMVCDKN`) sets its own cookies and sends
  page views to Google. That id is public by design and is not a secret.
- The only persistent state is the git repository itself. GitHub Pages publishes whatever is
  on the `master` branch of `github.com/avipatel97/avipatel97.github.io`, usually within a
  minute or two of a push.

## e. Outside dependencies and things that break if they change

**Section order (most important).** `style.css` uses `section:nth-of-type(1)` to `(5)`.
The order in `index.html` must stay `home, about, stories, thoughts, contact`. If you add,
remove or reorder a `<section>`, every later section gets the wrong styles. `tools/check.py`
fails if the order changes. To hide a section, keep it and use `display: none` as
`#stories` and `#thoughts` do.

**Names shared between files.** These must agree or things silently stop working:

| Thing | Where it is defined | Where it is used |
| --- | --- | --- |
| Section ids `home, about, stories, thoughts, contact` | `index.html` | `SECTION_IDS` in `index.js`; `dest` attributes |
| `id="pt"` on the canvas holder | `index.html` | default target inside `pt.min.js`, used by `canvas.js` |
| Class `waypoint` plus `data-animation`, `data-delay` | `index.html` | `onScrollInit()` in `index.js`; animation classes in `style.css` |
| Classes `fixed`, `desk`, `active`, `visible`, `animated`, `disable-hover`, `transition` | `style.css` | added and removed by `index.js` and `modal.js` |
| Gallery button ids `roambi, walker, mystand, never, powur, themall` | `index.html` | keys of `modalText` in `modal.js` |
| `MOBILE_UA_PATTERN` | `index.js` and `modal.js` | must be identical in both |
| Slide transition 0.7s | `.transition` in `style.css` | `SLIDE_TRANSITION_MS = 700` in `modal.js` |
| Nav height 53px (50px + 3px border) | `nav` in `style.css` | `top: 53px`, `calc(100vh + 53px)` in `style.css`; `HIGHLIGHT_OFFSET_PX` in `index.js` |
| Background colour `#252934` | inline style on `#about` in `index.html` | `BACKGROUND_COLOR` in `canvas.js`; `.canvas` in `style.css` |

**Script loading.** `canvas.js` must load after `<div id="pt">` exists and after jQuery and
`pt.min.js`. That is why its `<script>` tag is the last line of `index.html`, after `</html>`.
This is invalid HTML but every browser accepts it. Avi fixed a broken animation in 2022 by
putting it there. Leave it.

**Desktop content is invisible until JavaScript runs.** At 960px and wider, `style.css` sets
`.waypoint { opacity: 0 }`. Elements only appear when `index.js` adds `animated`. If
`index.js` throws an error early, or Waypoints fails to load, the whole About section stays
invisible on desktop while looking fine on mobile. Always test at desktop width.

**Pt library.** `pt.min.js` is the old Pt v0.x API (`CanvasSpace`, `Form`, `Vector`, `Line`,
`Const`). The current library with a similar name ("pts") has a different API. Do not upgrade.
A 2020 changelog note records an attempted update that was not kept.

**Mobile detection** is by user-agent string, not screen width. A narrow desktop window gets
the mobile layout from CSS but the desktop JavaScript behaviour.

**External services the page calls:** Google Fonts (`fonts.googleapis.com`) and Google Tag
Manager (`googletagmanager.com`). If either is blocked the page still works.

**External links.** About 45 outbound links in `index.html`. They go stale. See section g
for which ones were never verified.

**GitHub Pages** serves from the repository root on `master`. Paths starting with `/`
(favicons, manifest) only work because the site is at the domain root. They do not resolve
when the file is opened straight from disk, which is harmless.

**This machine.** Windows 11. Git Bash and PowerShell are available. Python 3.12 is on PATH
as `python`. Node.js is not installed, so there is no `node`, `npm` or `npx`. Git has
`core.autocrlf=true`, so git prints "LF will be replaced by CRLF" warnings. They are harmless.
Do not mass-convert line endings; it makes every line show as changed.

## f. How to run, test and debug

All commands run from the project root (the folder that contains `index.html`).

Run the offline checks. Do this after every change:

```bash
python tools/check.py
```

It prints `ok` or `FAIL` per check and exits non-zero on any failure. What it checks is
listed at the top of the file. With `--links` it also requests every external link and
prints the HTTP status, for information only:

```bash
python tools/check.py --links
```

Serve the site locally:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then open http://localhost:8000/ in a browser. Stop the server with Ctrl+C. A Claude Code
agent can instead start the configuration named `site` from `.claude/launch.json`.

Manual test list, at a desktop width (1280px) and a phone width (375px):

1. Open the browser console. A normal page load must log no errors and no 404s.
2. The home section shows moving dots and lines. Moving the mouse brightens nearby lines.
3. Scroll down. The nav sticks to the top. The highlighted nav link goes home, about, and
   contact at the very bottom.
4. On desktop, the About header, photo and lists slide in. Nothing stays invisible.
5. Click "my story", each nav link, and the footer up-arrow. Each one scrolls smoothly.
6. Right-click anywhere. No context menu appears.
7. On a phone width with a phone user agent: the nav is fixed at the top, the hamburger
   icon opens and closes the menu.
8. Read the changed text on the page itself, not just in the source.

Debugging tips:

- `space` (the Pt canvas space) and `floatySpace` are globals. Everything else is inside
  closures and not reachable from the console.
- To test the parked gallery and modal without unhiding the section, run
  `document.querySelector('#roambi').click()` in the console. Expect three 404s for
  `img/slides/roambi-0.jpg` to `-2.jpg`, because no slide images exist.
- Opening `index.html` directly from disk (`file://`) works in a normal browser. Some agent
  preview tools show a `file://` page as a static snapshot and do not run scripts. If
  `typeof jQuery` is `"undefined"` in your tool, that is what happened. Use the local server.
- Some embedded preview panes pause `requestAnimationFrame` while not on screen. Then the
  canvas does not move and scroll animations do not fire until a frame is forced, for
  example by taking a screenshot. This is the tool, not a site bug.

Deploying: commit to `master` and push. GitHub Pages redeploys by itself. **Do not commit
or push unless Avi asks.** Never force-push or rewrite history. If history must be rewritten,
give Avi the commands to run himself.

## g. Known bugs, limits and unverified things

Verified on 2026-11-29 on a local server, desktop 1280x800 and emulated phone 375x812:
page loads with no console errors, canvas draws, nav sticks and highlights correctly,
scroll animations fire, page links scroll, right-click is blocked, mobile menu opens and
closes, resize rebuilds exactly one canvas, `tools/check.py` passes.

Not verified, or known to be wrong:

- **Real phones and other browsers were never tested.** Only an emulated phone in a
  Chromium-based pane. Safari, Firefox and real iOS or Android are untested.
- **The Stories gallery, modal and carousel have never worked with real content.** They are
  placeholders from the template the site started from. `modal.js` expects a `.button`
  inside `#modal` and `<li>` elements that do not exist in `index.html`. No slide images
  exist. `DESKTOP_SLIDE_WIDTH_PX = 700` and `DRAG_THRESHOLD_PX = 150` were restored from
  memory of that template and never checked. Treat the feature as unbuilt.
- **The Thoughts section and the contact form** are placeholders too. The form markup is
  commented out and has no handler.
- **The CodeQL workflow was updated but never run.** It used retired action versions
  (`checkout@v2`, `codeql-action@v1`). It now uses `checkout@v4` and `codeql-action@v4`.
  Those tags exist, but the workflow only runs on GitHub after a push. Check the Actions
  tab after the next push.
- **External links not confirmed by loading them:**
  - EMRA committee link `https://www.emra.org/be-involved/committees`. It returns HTTP 200,
    but nobody confirmed it is the page Avi wants for his committee.
  - `https://mercor.com/` returns HTTP 200. Assumed to be the right company page.
  - The Annals of Emergency Medicine abstract link. The URL came from Avi's Google Scholar
    entry, but the publisher returns HTTP 403 to automated requests.
  - The JAMA Network Open and PNAS DOI links and LinkedIn refuse scripts (403 or 999).
    The JAMA link was confirmed another way in November 2026. PNAS and LinkedIn were not.
  All other external links returned HTTP 200 to `python tools/check.py --links` on
  2026-11-29. The two `uconn.edu` links fail in Python on this machine with `URLError`
  but return 200 with `curl`, so they are fine. The Jacobs Center link was confirmed by
  page title.
- **Google Scholar may list more than the site does.** The profile showed 11 articles plus a
  "Show more" button that automated fetches could not expand.
- **The bio paragraph in the page body still says "based out of Southern California."**
  Avi asked to remove the location from the meta description only. He was told the body
  still has it and did not ask to change it.
- **`viewport` has `user-scalable=no`**, which stops pinch zoom. Bad for accessibility.
  Left as is because it came with the design.
- **Footer social links open in the same tab**, unlike links in the About lists, which use
  `target="_blank"`. Left as is.
- **Tile colour mismatch.** `index.html` says `msapplication-TileColor` is `#ffffff`.
  `browserconfig.xml` says `#da532c`. Only affects Windows pinned tiles.
- **Canvas restarts on every resize event.** On phones, hiding the address bar can fire
  resize, so the animation may restart while scrolling. Cosmetic.
- **Horizontal overflow.** The hidden modal's 10000px carousel strip makes the document
  wider than the viewport. `body { overflow-x: hidden }` hides it.
- **Copyright year is typed by hand** in the footer (`2020-2027`). Avi sets it ahead on purpose.
- **`.github` workflow, `.idea`, `tools/`, `AGENTS.md` and `CHANGELOG.md` are all publicly
  reachable.** Nothing in them is sensitive today. Keep it that way.

## h. Decisions Avi already made. Do not undo these without asking him.

Content:

- **Contact email is the UCSD address already in `index.html`.** A personal email address
  must not appear anywhere in the project. Avi does not want it public yet. `tools/check.py`
  fails if any other email address shows up. The roadmap has "update the contact email
  before leaving UCSD"; that is for Avi to trigger, not you.
- **Do not copy from his CV into the site without asking, item by item.** He rejected most
  CV-derived additions (see the list below). His CV also contains private contact details.
- Home subtext line is exactly `physician | builder | adventurer`. He considered "engineer"
  and rejected it because he has no engineering degree. He found "informaticist" too vague.
- Bio paragraph says "technology enthusiast" and "engineering the future". Do not add
  "for coming generations". Do not put "clinical" before "medicine".
- Meta description has no geographic location.
- Copyright range is `2020-2027`. He first asked for 2028, then changed it to 2027.
- **Current** list, in this order: ER Physician (UC San Diego Health), Flight Physician
  (Mercy Air), Resident Informaticist (link text is only "Jacobs Center for Health
  Innovation" so it fits on one line), Clinical AI Domain Reviewer (Mercor Intelligence,
  robot emoji only), Chair of the EMRA Technology, Telehealth & Informatics Committee,
  Park Volunteer (Cabrillo).
- **Past** list: UI/UX Tester sits directly under the University of Connecticut line.
  CAL-MAT is listed as an EMT role in Past.
- **Removed on purpose, do not add back:** ACEP Emergency Telehealth Section role, ER Tech
  and CNA at Windham Hospital, the "Stadium SOS" project, hackathon award and grant
  mentions under Projects, hiking and national park specifics, exact numbers in the space
  exploration line.
- **Publications:** the paroxysmal AV block case report and the cannabis and psychosis
  abstract are on his Google Scholar but he chose to leave them off the site. The "Design
  Thinking" remote monitoring paper stays. Each entry links to the real article page.
  Only the "[google scholar]" link in the heading points at Scholar.
- The texting analysis project is named **Subtext** (it was "IntoMe").
- EpiPing and GodSend keep their short original descriptions.
- Interests keep "Outdoor recreation — find me on AllTrails!" and "Space exploration — I
  never miss a rocket launch".
- Style rules for text: lowercase voice in the bio, em dashes (—) not hyphens between
  clauses, emojis after role lines. `&zwj;` is only needed when joining two emojis.

Code and repository:

- **The right-click menu is disabled on purpose** (`index.js`). Disabling copy and paste was
  discussed but not built.
- `scripts/canvas.js` stays on the last line of `index.html`.
- `#stories` and `#thoughts` stay in the file, hidden. The commented-out blocks stay too.
- `index-wcopy.html` and `scripts/mixitup.min.js` were deleted on purpose. Do not restore them.
- The changelog lives in `CHANGELOG.md`, separate from the README, grouped by date with
  Added / Changed / Fixed / Removed headings.
- `privacy.html` stays, unlinked and `noindex`, with app-agnostic wording. It was renamed
  from `hermes-agent-privacy.html` on 2026-11-30 so the name fits any app. Do not rename it again.
- No frameworks, no build step, no new dependencies.

## i. Change history and ideas not built

Short history. `CHANGELOG.md` has the full list.

- **2020.** Site created, apparently from a public one-page portfolio template (jQuery,
  Waypoints, MixItUp, Pt). Stories and Thoughts sections hidden. Bio and quick resume added.
- **2021 to 2025.** Content updates roughly once or twice a year: bio, roles, publications,
  projects, year range, analytics moved to GA4. Homepage animation fixed in February 2022.
- **2026-11-04.** Large update with an AI agent: right-click disabled, bio and subtext
  reworded, roles and publications synced, Google Scholar link added, project renamed to
  Subtext, several bugs fixed, stale files deleted, changelog split from the README.
- **2026-11-16.** Privacy policy page added (as `hermes-agent-privacy.html`).
- **2026-11-30.** Privacy page renamed to `privacy.html`.
- **2026-11-29.** Handoff pass: nav highlighting fixed, animation leak on resize fixed,
  dead code removed, file headers and named constants added, `tools/check.py` and this
  file added, CodeQL workflow versions updated.

Ideas that are not built (from Avi's roadmap):

- Put "as mentioned on" website mentions below their respective sections.
- A blog built from his favourite writings (this is what Stories and Thoughts were for).
- Widgets or lists for books (Goodreads), movies (IMDb), articles and podcasts.
- Add his fellowship once it is decided.
- Change the contact email before he leaves UCSD.
- Disable copy and paste (only right-click is disabled today).

## Lessons from past sessions that the code does not show

- **`modal.js` once crashed on every page load.** Variables `carousel`, `slideWidth`,
  `threshold`, `dragStart` and `dragEnd` were declared with no value or not at all, so
  `carousel.on(...)` threw a TypeError. Nobody noticed for years because the feature is
  hidden and `index.js` is a separate script that kept working. Lesson: a hidden feature can
  still throw at load. Read the console.
- **Hidden sections broke nav highlighting.** jQuery returns `offset().top === 0` for a
  `display: none` element. The scroll handler compared scroll position to that zero, so
  the hidden `#stories` and `#thoughts` always "matched" and cleared the highlight. Any
  new code that measures sections must skip hidden ones.
- **A first attempt at the carousel width was wrong.** Measuring `.carousel-wrap` returns
  10000px because it stretches to the strip inside it. A fixed width is used instead.
- **"Verified in the browser" was once only half true.** An earlier session loaded the page
  from `file://` in a preview tool that showed a static snapshot. Text was checked; scripts
  never ran. JavaScript was first truly exercised on 2026-11-29 through the local server.
- **A footer link once pointed at a `file:///C:/...` path** on Avi's computer, and one link
  had `target="_basic"`. Search for `file:///` and odd `target` values after editing links.
- **A guessed link was dead for three weeks.** The Jacobs Center link was first written as
  a plausible-looking address that does not exist. It went live unchecked. Run
  `python tools/check.py --links` after adding any link, and open new links yourself.
- **Publisher sites block automated link checks.** Annals of Emergency Medicine and
  ScienceDirect return 403 to scripts. A 403 from a script does not mean the link is dead.
  Open it in a real browser.
- **medRxiv changed its DOI prefix.** The old `10.1101/...` form of the preprint link
  returned 404. The working link uses `10.64898/...`, taken from the Google Scholar entry.
- **Google Scholar is the source of truth for publications**, but the site intentionally
  lists fewer items. Compare titles, then ask Avi before adding any.
- **Avi dictates changes by voice** and often corrects himself mid-sentence ("never mind",
  "scratch that"). Apply the final instruction, and say back what you did so he can catch
  mistakes. Names may be mis-transcribed, for example "ASAP" for ACEP or "proximal" for
  paroxysmal.
- **He prefers being shown options for wording** (he picked "builder" from a list of six)
  and prefers short, concrete lines over detailed ones.
- **Agents could not amend or force-push.** The safety layer blocked history rewrites both
  times it was tried. Plan for normal commits only.
- **Do not guess a name or title.** An invented project name and a guessed job title both
  had to be removed or corrected later. If the source does not say it, ask.

## What to do first

1. Run `python tools/check.py` and confirm it passes before you touch anything.
2. Start the local server, open the page at desktop width, and read the console.
3. Read `CHANGELOG.md` for the latest entries, in case something changed after this file.
4. After the next push, look at the repository's Actions tab to confirm the CodeQL
   workflow now runs. If it fails, fix the workflow file or tell Avi.
5. For any content change, ask Avi for the exact wording or source. Then add a
   `CHANGELOG.md` entry dated the day of the change.

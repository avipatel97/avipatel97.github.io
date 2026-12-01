# Changelog

All notable changes to [avipatel97.github.io](https://avipatel97.github.io/) are recorded here.
Entries are grouped by date, newest first, and categorized as **Added**, **Changed**, **Fixed**, or **Removed**.

## 2026-11-30

### Changed
- Privacy policy page renamed from `hermes-agent-privacy.html` to `privacy.html` so it is app-agnostic. New URL: `https://avipatel97.github.io/privacy.html`. The old URL stops working once this is pushed

## 2026-11-29

Handoff pass: bug fixes, cleanup and documentation. No visible content changed.

### Added
- `AGENTS.md`: standalone technical handoff notes for the next agent or developer
- `tools/check.py`: offline checker (tag balance, missing files, section order, shared names, bracket balance, unapproved email addresses; `--links` requests every external link)
- `.claude/launch.json`: starts a local test server on port 8000
- Header comment in every hand-written file; named constants in `index.js`, `modal.js` and `canvas.js`

### Changed
- README rewritten with view, edit and deploy steps
- CodeQL workflow moved from retired `checkout@v2` / `codeql-action@v1` to `checkout@v4` / `codeql-action@v4` (not yet run on GitHub)
- Alt text of the About photo changed from "android chrome icon" to "avi patel"

### Fixed
- Nav link highlighting never showed "home" or "about": the hidden Stories and Thoughts sections report a scroll offset of 0 and cleared the highlight on every scroll (`index.js`)
- Clicking a nav link left the previous link highlighted too, because the handler cleared `nav span` and the links are `div`s (`index.js`)
- "contact" highlight at the bottom of the page could miss on fractional scroll positions (`index.js`)
- Sticky-nav trigger point was measured once at load and went stale after a window resize (`index.js`)
- Each window resize left the old homepage animation loop running forever; the old canvas space is now stopped first (`canvas.js`)
- Carousel slide width was measured from an element that is 10000px wide; restored a fixed 700px desktop width and 150px drag threshold (`modal.js`, parked feature)
- `fillModal()` no longer throws for a gallery button with no matching text entry (`modal.js`)
- `flipInX` keyframe had opposite signs in its prefixed and unprefixed transforms; `nav .link-wrap .visible` selector had a stray space (`style.css`)
- Spaces in the GuessWho `mailto:` subject are now URL-encoded
- Jacobs Center link pointed at a domain that does not exist (`jacobscenter.ucsd.edu`); now `https://healthinnovation.ucsd.edu/`

### Removed
- Dead contact-form submit handler that posted to a Formspree address that never existed, and its `#success` / `#close` styles
- Unused CSS rules: `.resume`, `.overflow-wrap`, `.modal-wrap .carousel`, `.mdi-open-in-new`, `.mdi-codepen`, `.gradient`, `.up-arrow`, `section:nth-of-type(5) svg`
- Empty `<span class="page-link">` after the bio and a commented-out image whose file does not exist

## 2026-11-16

### Added
- `hermes-agent-privacy.html`: minimal privacy policy page (required by Google for a personal-use app). Not linked from the homepage; marked `noindex`

## 2026-11-04

### Added
- Google Scholar link next to the Research & Publications heading
- Four publications from 2022–2026: JAMA Network Open note summarization letter, medRxiv infection detection preprint, 2026 Annals of Emergency Medicine critical care documentation abstract, and the 2022 Frontiers in Digital Health medication storage paper
- Current roles synced from CV: Resident Informaticist (Jacobs Center for Health Innovation), Clinical AI Domain Reviewer (Mercor Intelligence), Chair of the EMRA Technology, Telehealth & Informatics Committee
- Interests: space exploration line
- Right-click context menu disabled site-wide
- `CHANGELOG.md` split out of the README

### Changed
- Copyright year range extended to 2020–2027
- Bio now reads "technology enthusiast" and "engineering the future"; removed "clinical" before medicine
- Subtext line changed from "physician | creator | adventurer" to "physician | builder | adventurer"
- UI/UX Tester at Betabound moved from Current to Past
- CAL-MAT moved from Current (Physician Responder) to Past (EMT), matching the CV
- IntoMe project renamed to Subtext
- Meta description updated to match the bio, with no geographic location
- README converted to Markdown and reorganized

### Fixed
- `modal.js` threw a TypeError on every page load because the carousel variable was never assigned; slide width, drag, and threshold variables were also undefined
- `index.js` waypoint helper referenced itself instead of the passed trigger element
- Footer "avi patel" link pointed at a local `file:///C:/` path; now points at the live site
- `target="_basic"` typo on the GitHub "A few more..." link
- Missing `target="_blank"` on the Connecticut Children's link
- Missing emoji variation selector on the ER Physician stethoscope

### Removed
- `index-wcopy.html`, a stale partial copy of the homepage
- `scripts/mixitup.min.js`, which was never loaded (`jquery.mixitup.min.js` is the one in use)

## 2025-05-17

### Added
- New publication
- Mercy Air (Flight Physician)

### Changed
- Year range
- Emojis fixed and changed (`&zwj;` is only needed to merge emojis)
- Dash usage standardized

### Fixed
- IMDb link
- Contact email

## 2024-12-22

### Added
- Plate public demo link
- Cabrillo National Monument volunteering

### Changed
- Year range
- Bio
- Contact email

### Fixed
- IMDb link
- Assorted links

## 2023-08-01

### Added
- IMDb link

### Changed
- Year range
- Tufts research moved to Past
- Interests cleaned up
- Some dates

## 2023-05-10

### Changed
- Year
- Tufts graduation
- Start of residency added
- Google Analytics

## 2022-06-06

### Changed
- Analytics updated to GA4

## 2022-02-19

### Changed
- Demo links

### Fixed
- Homepage animation

## 2022-02-06

### Changed
- Single background for the whole page
- Left face image made sticky so it no longer moves on scroll
- Formatting and description

## 2022-02-04

### Removed
- Unused files

## 2021-09-25

### Added
- New Tufts publication
- Link to all public demos

### Changed
- Bio
- Publication capitalization
- Copyright to 2022
- Switched to IntelliJ IDE and its formatting

## 2021-04-19

### Added
- Plate

### Changed
- Papers/publications separated from projects
- jQuery upgraded to 3.6.0

### Fixed
- Emojis

## 2020-11-22

### Added
- New Nature publications

### Changed
- Changelog file renamed to README for consistency
- README reformatted to standard template
- Second commit to fix typos and shorten wording

### Fixed
- IntoMe, EpiPing, and GodSend links
- Interests section

## 2020-11-05

### Added
- More interests (travel, using resume as guide)
- Red color on "Patel" in the About section

### Changed
- Intro bio rewritten
  - From: "I'm a medical student at Tufts School of Medicine in Boston, MA. I have serious passions for user interfaces / experiences, space exploration, AI, technology, and film. Let's create something special."
  - To: "hello. i'm avi patel. i'm a medical student, creator, and person in Boston, MA. i study medicine at Tufts University and am particularly interested in emergency medicine and the intersection of technology and life. i also am a coder, ui/ux tester, hiker, space fanboy, film watcher, and explorer by hobby. Let's create something special."
- "Let's create something special" hyperlinked to email

### Fixed
- Font size of student | creator | explorer (new `subtext` CSS class)
- Emojis, sourced from https://emojipedia.org/

## 2020-10-04

### Added
- Bullet-point quick resume (modeled after P's website)

### Changed
- jQuery 3.5.0 to 3.5.1

### Fixed
- GitHub contact URL

### Removed
- "Indecisiveness" left pane in the About section

## 2020-04-11

### Added
- Revision history

### Changed
- Readme.txt renamed to ReleaseNote.txt
- jQuery 3.4.1 to 3.5.0
- Waypoints 4.0.0 to 4.0.1
- Stories and Thoughts sections hidden with `display: none;`

### Notes
- `pt.min.js` was found to power the rotating homepage animation (update attempted)

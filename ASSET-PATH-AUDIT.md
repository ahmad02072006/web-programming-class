# Stylesheet and Script Path Audit

Historical audit from before the linked week folders were moved under `public/`.
Local paths were URL-decoded and checked against each directory entry with exact
capitalization. External URLs were marked external; inline scripts have no
separate file path.

## Summary

- HTML pages checked: 125
- Stylesheet and script tag instances: 311
- Missing or incorrectly capitalized local paths after fixes: 0

## Current published week URLs

The portfolio's week projects are published from `public/`; the app prefixes each
relative project path with Vite's `BASE_URL`. The old paths below were the values
used by the portfolio before this migration. All listed destination files exist
in the production build. React/Vite subprojects are built by the Pages workflow.

| Week | Old URL/path | New published URL path | Missing folder/file |
|---|---|---|---|
| 2 | `Web week 2.2/week2.html` | `week-2/week2.html` | None |
| 3 | `Web week 3.1/index.html` | `week-3/index.html` | None |
| 4 | `Web week 4/index.html` | `week-4/index.html` | None |
| 5 | `Web week 5/index.html` | `week-5/index.html` | None |
| 6 | `Web week 6/1-joke-fetcher.html`; `Web week 6/2-posts-viewer.html`; `Web week 6/3-weather-app.html`; `Web week 6/4-random-users.html`; `Web week 6/5-pokedex.html`; `Web week 6/6-country-explorer.html` | `week-6/1-joke-fetcher.html`; `week-6/2-posts-viewer.html`; `week-6/3-weather-app.html`; `week-6/4-random-users.html`; `week-6/5-pokedex.html`; `week-6/6-country-explorer.html` | None |
| 7 | `Web week 7/Book finder.html` | `week-7/Book finder.html` | None |
| 8 | `Web week 8/contact.html`; `Web week 8/registration.html` | `week-8/contact.html`; `week-8/registration.html` | None |
| 9 | `Web week 9/Web week 9.pdf` | `week-9/Web week 9.pdf` | None |
| 9.2 | `Web week 9.2/index.html` | `week-9-2/index.html` | None |
| 10.1 | `Web week 10_1/webpro-w9/index.html` | `week-10-1/webpro-w9/index.html` | None |
| 10.2 | `Web 10_2/portfolio-main/index.html` | `week-10-2/portfolio-main/dist/index.html` | None; production output is built in CI |
| 11.1 | `https://ahmad02072006.github.io/course-catalog-app/`; `https://ahmad02072006.github.io/portfolio-gallery/`; `https://ahmad02072006.github.io/task11/` | `week-11-1/course-catalog-app/dist/index.html`; `week-11-1/portfolio-gallery/dist/index.html`; `week-11-1/task11/dist/index.html` | None; production outputs are built in CI |
| 11.2 | `https://ahmad02072006.github.io/week11-react/` | `week-11-2/week11-react/dist/index.html` | None; production output is built in CI |
| 12.1 | `https://ahmad02072006.github.io/week12-react/` | `week-12-1/week12-react/dist/index.html` | None; production output is built in CI |
| 12.2 | `Web week 12_2/dist/index.html` | `week-12-2/dist/index.html` | None |
| 13.1 | `Web week 13_1/index.html` | `week-13-1/index.html` | None |

## Page-by-page inventory

### `Project Submission/index.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../style.css` | Exists at exact path and case |
| Stylesheet | `../skip-link.css` | Exists at exact path and case |

### `Web week 2.1/index.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-01-what-is-semantic-html.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-02-page-section-header.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-03-navigation-landmark.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-04-the-main-content.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-05-page-section-footer.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-06-thematic-grouping.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-07-self-contained-content.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-08-tangentially-related-content.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-09-the-non-semantic-container.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-10-self-contained-figure.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-11-caption-for-figure.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-12-machine-readable-dates.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-13-contact-information.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-14-highlighted-text.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-15-abbreviations.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-16-block-quotation.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-17-inline-quotation.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-18-title-of-a-work.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-19-inline-code.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-20-preformatted-text.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-21-disclosure-widget.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-22-popup-modal.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 2.1/topic-23-aria-role-attribute.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-24-semantic-landmarks-accessibility.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.1/topic-25-complete-semantic-page-all-together.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../style.css` | Exists at exact path and case |
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.2/heading_and_emphasis.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.2/html.sekeletion.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.2/html_basics_metadata.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.2/img_gallarey.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.2/navigationlist.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.2/nestedlists.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.2/page.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 2.2/week2.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.1/assignment1.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.1/assignment2.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.1/assignment3.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.1/assignment4.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.1/assignment5.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.1/assignment6.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.1/assignment7.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.1/assignment8.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.1/index.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.1/web assignment 2/task1.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web assignment 2/task2.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web assignment 2/task3.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web assignment 2/task4.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web assignment 2/task5.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web assignment 2/task6.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web assignment 2/task7.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web assignment 2/task8.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web programming 1/assignment1.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web programming 1/assignment2.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web programming 1/assignment3.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web programming 1/assignment4.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web programming 1/assignment5.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web programming 1/assignment6.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web programming 1/assignment7.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web programming 1/assignment8.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web programming 1/index.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web-programming 3/task1.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `style1.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web-programming 3/task2.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `style2.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web-programming 3/task3.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `style3.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web-programming 3/task4.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `style4.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web-programming 3/task5.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `style5.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web-programming 3/task6.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `style6.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web-programming 3/task7.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `style7.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.1/web-programming 3/task8.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `style8.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-01.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-02.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-03.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-04.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-05.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-06.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-07.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-08.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-09.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-10.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-11.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-12.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-13.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-14.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/Guide files/topic-15.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |

### `Web week 3.2/exercise-1-position-badge.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.2/exercise-2-hover-card.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.2/exercise-3-loading-spinner.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.2/exercise-4-css-variables-theme.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.2/exercise-5-fixed-nav-bar.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.2/exercise-6-responsive-grid.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 3.2/exercise-7-portfolio-page.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 4/index.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../navigation.css` | Exists at exact path and case |
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 4/lessons/lesson-01-what-is-the-dom.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/lessons/lesson-02-selecting-elements.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/lessons/lesson-03-query-selector.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/lessons/lesson-04-text-content.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/lessons/lesson-05-inner-html.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/lessons/lesson-06-class-list.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/lessons/lesson-07-add-event-listener.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/lessons/lesson-08-event-object.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/lessons/lesson-09-prevent-default.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/lessons/lesson-10-event-bubbling-delegation.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/lessons/lesson-11-create-and-append.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/lessons/lesson-12-remove-elements.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/practice/practice-01-click-counter.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/practice/practice-02-dark-mode-card.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/practice/practice-03-interactive-todo-list.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/practice/practice-04-live-search-filter.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/practice/practice-05-interactive-color-palette.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 4/practice/practice-06-conditions-and-loops.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../../navigation.css` | Exists at exact path and case |
| Stylesheet | `../../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 5/conditions.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 5/counter.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 5/index.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |

### `Web week 5/loops.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 6/1-joke-fetcher.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 6/2-posts-viewer.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 6/3-weather-app.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 6/4-random-users.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 6/5-pokedex.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 6/6-country-explorer.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 7/Book finder.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,700&family=Inter:wght@400;500;600&display=swap` | External URL |
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 8/contact.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `Web week 8/registration.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `../skip-link.css` | Exists at exact path and case |
| Stylesheet | `../style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `coursework.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `skip-link.css` | Exists at exact path and case |
| Stylesheet | `style.css` | Exists at exact path and case |
| Script | `[inline]` | Inline script; no external file |

### `index.html`

| Tag | `href` / `src` | Resolution |
|---|---|---|
| Stylesheet | `style.css` | Exists at exact path and case |
| Stylesheet | `skip-link.css` | Exists at exact path and case |

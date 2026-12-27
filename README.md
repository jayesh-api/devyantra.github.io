# DevYantra website

Source code for [devyantra.co](https://devyantra.co), the website of the DevYantra developer community.

## Owner

**This repository, the DevYantra logo and the website UI are owned by Jayesh Ingle ([@jayesh-api](https://github.com/jayesh-api)).**

- LinkedIn: [Jayesh Ingle](https://www.linkedin.com/in/jayesh-ingle-36083832b/)

**The domain `devyantra.co` is owned by [Yash Sathe](https://www.linkedin.com/in/yash-sathe-44474726a), not by Jayesh Ingle.** The domain is not covered by the ownership or copyright statements in this file.

## Copyright

Copyright © 2026 Jayesh Ingle. All rights reserved.

This covers:

- The DevYantra logo, wordmark, favicons and all other brand artwork, including the files in `assets/`
- The website UI: visual design, layouts, styles, illustrations, characters and animations
- The website source code and written content

You may not copy, modify, redistribute or reuse any of these, in whole or in part, without prior written permission from the owner. To ask for permission, contact the owner on [LinkedIn](https://www.linkedin.com/in/jayesh-ingle-36083832b/).

Third-party material, such as the Fredoka and Poppins fonts and any third-party icons, remains the property of its respective owners under their own licences.

## Project layout

A static HTML, CSS and JavaScript site with no build step.

| Path | Contents |
| --- | --- |
| `index.html`, `404.html` | Home page and not-found page |
| `about/`, `community/`, `companies/`, `events/`, `join/` | One `index.html` per page |
| `scripts/` | Page scripts. Site data (links, events, team) is in `scripts/data.js` |
| `styles/` | Design tokens, components, page layouts and motion |
| `assets/` | Logos, favicons and the payment QR |
| `CNAME` | Custom domain for GitHub Pages |

## Run locally

The scripts are ES modules, so open the site through a web server rather than as a file.

```sh
python -m http.server 8642 --bind 127.0.0.1
```

Then visit <http://127.0.0.1:8642/>.

## Event registration

The events page sends registrations to a Google Form, including when you run the site locally.

- Event details, the form URL and the form field IDs are in `EVENTS` in `scripts/data.js`. The page shows the first event in that list.
- Registration does not close by itself. When you close the Google Form, also set `registrationOpen: false`.

## Deployment

The site is hosted on GitHub Pages at [devyantra.co](https://devyantra.co).

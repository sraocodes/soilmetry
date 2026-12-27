# SOILMETRY

Stories about soil, water and the instruments that measure them.
Built with [Hugo](https://gohugo.io). You write a Markdown file, push it, and the site updates itself.

## Add a story

    hugo new stories/2027/my-new-story/index.md

This makes a folder with a ready-made file in it. Then:

1. Write the story in `index.md`.
2. Drop pictures into the same folder. Any normal JPG or PNG is fine. They are shrunk automatically.
   In the text: `![What it shows](photo.jpg "Caption and credit")`. For the big top picture: `cover: "photo.jpg"`.
3. Look at it with `hugo server -D`, at http://localhost:1313/soilmetry/
4. When you are happy, change `draft: true` to `draft: false`.
5. Publish: `git add . && git commit -m "New story" && git push`

Each story needs exactly one subject. The subjects are the folders in `content/subjects`, and the build stops with a message if a story has none or an unknown one. The front page, Stories page, subject pages, Archive and RSS feed update themselves. The year folder only keeps files tidy; it is not part of the web address.
A story with `draft: false` and a date in the future stays hidden until its day. The site rebuilds itself every morning at about 6:05 IST, so a story dated 6:00 am appears then. To see what is waiting: `hugo list future`. To preview another day: `hugo server --clock 2026-12-30T07:00:00+05:30`. The repository is public, so waiting stories can be read on GitHub before their day. GitHub switches the timer off after 60 days without a commit; the Actions page has a button to switch it on again.

## Keeping the site quick

A page loads only its own pictures, so more stories do not make it slower. Photos are shrunk and converted automatically, and pictures lower down load only when the reader reaches them. Lists are split into pages of 24. The build prints a warning if a cover drawing is over 500 KB; most are about 40 KB.

## Add a dataset

    hugo new data/short-name-of-dataset.md

Fill it in, choose one `group` from the list in `content/data/_index.md`, set `draft: false`, push. It appears under Data and on the front page. List story folder names under `stories` and the entry and those stories link to each other.

## Post a blog sent by someone else

Blogs arrive at soilmetry@gmail.com. Add it like any other story, with `author: "Their name"` at the top, and put the contact details they agreed to show at the end.

## Moving pictures you can reuse in any story

    {{</* fig-gamma */>}}  {{</* fig-neutron */>}}  {{</* fig-who-sees-what */>}}
    {{</* fig-rover */>}}  {{</* fig-one-in-8500 */>}}  {{</* fig-zaragoza */>}}

They live in `layouts/_shortcodes/`, and the animation code is `assets/js/figures.js`. It is only loaded on pages that use it.

## Settings

`hugo.toml` has the SOILMETRY LinkedIn group, the YouTube channel and the AdSense ID (empty for now).

### Using your own domain

Settings > Pages > Custom domain, then re-run the workflow. Links adjust themselves. Update `baseURL` in `hugo.toml` to match.

### Turning on AdSense

Do this after moving to your own domain. Add a privacy page, put the `ads.txt` file Google gives you in `static/`, then paste your ID into `adsense_client`.

## Fonts

Newsreader (The Newsreader Project Authors) and Inter (The Inter Project Authors), both under the [SIL Open Font License 1.1](https://openfontlicense.org).

# longshuicy.github.io

Personal homepage of Chen Wang, Senior Research Software Engineer at NCSA, University of Illinois Urbana-Champaign.

Live at **https://longshuicy.github.io**

## Stack

Plain static HTML + CSS, no build step. GitHub Pages serves the `main` branch root, one folder per page.

```
index.html              # home, a summary of every section
cv/ projects/ play/     # CV, professional projects, personal projects
art/ life/              # galleries, monthly record
essays/                 # essays, newest first
styles.css              # theme and layout for every page (light and dark)
```

## Local preview

```bash
python3 -m http.server 4000
```

Then open http://localhost:4000

## Editing

All content is plain markup. Edit the page and push to `main`; GitHub Pages redeploys in about a minute.

### Photo albums on the Life page

Photos stay in Google Photos; the site only links to them. Link each album from the words of its item in "Off the clock" (`life/index.html`):

```html
<p class="serif"><a href="https://photos.app.goo.gl/XXXX" target="_blank" rel="noopener">Sewing, crafting, and more</a>.</p>
```

Anyone who opens the link can see the whole album. Folders named `photos/` or `albums/` are ignored by git, so photos put there are not committed.

### Covers on the Life page

Copy an existing month in `life/index.html`. Each has a row of covers and a list, always in the order Read, Listen, Watch, Go, Make, Learn, Keep. Give a cover and its line the same `data-kind`. If an image is missing or fails to load, a coloured tile with the title shows instead.

| Kind | Where the image comes from |
|---|---|
| Book | openlibrary.org: open the edition, copy the number from its cover, save `https://covers.openlibrary.org/b/id/NUMBER-L.jpg` into `life/covers/` (their server is too slow to link to directly) |
| Show | `https://api.tvmaze.com/lookup/shows?imdb=ttNUMBER`, using the number in the IMDb link; copy `image.medium` |
| Song | `https://itunes.apple.com/search?country=hk&entity=song&term=TITLE`; copy `artworkUrl100` and change `100x100` to `400x400` |

Films are not on TVmaze. Save a poster about 400px wide into `life/covers/` (IMDb images do not load when linked directly).

The buttons above the months (Read, Listen and so on) gather that kind from every month into one list. `life/life.js` builds it from the months, so there is nothing extra to update.

The home page repeats the current month under "Life in ...", so update both.

### Essays

A new essay goes at the top of `essays/index.html`. The home page shows the latest three, so update both.

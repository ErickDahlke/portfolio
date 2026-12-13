# Erick Dahlke portfolio

Portfolio website of Erick Dahlke, Senior Graphic Designer. Static site, no build step.

## Folder map

```
index.html                  Page shell (head, meta tags, empty #view)
vercel.json                 Cache rules for Vercel
assets/
  css/style.css             All styles
  js/main.js                All logic and content (project data, router, effects)
  docs/                     Resume PDF
  brand/                    Favicon and share image (Open Graph)
  img/
    profile/                Photo used in the header and About
    logos/                  Client logos for the moving strip
    home-strip/             Thumbnails for the home image strip
    projects/<client>/      One folder per client
      cover.webp            Cover used in All work
      cover-tall.webp       4:5 cover (not used right now)
      gallery/              Brand projects: one gallery, numbered 01, 02, ...
      carousel-N/           Social projects: one folder per carousel, slides in order
      stories/              Stories, 1080 x 1920
      posts/                Single social posts
      ads/<campaign>/       Ad and banner sets
```

## How to change things

- Text and projects: `assets/js/main.js` (search for `PROJECTS`).
- Colors, type and spacing: top of `assets/css/style.css` (`:root`).
- New project: add a folder in `assets/img/projects/`, then add an entry in `PROJECTS`.
- Images stay `.webp`, up to about 2400 px wide.

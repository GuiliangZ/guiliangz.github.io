# Guiliang Zheng

A personal website about engineering, projects, research, and the journey along the way.

**Website:** https://guiliangz.github.io/

## Run locally

No dependencies or build step are required.

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173`.

## Update

- `index.html` contains the English content and Chinese translations in `data-zh` attributes.
- `styles.css` contains the responsive layout and print styles.
- `script.js` handles language preference and navigation highlighting.
- `assets/portrait.jpg` is the owner-supplied portrait, used unchanged.
- The robotics and control drawings are original conceptual illustrations, not experimental results.

The page works without JavaScript in English. With JavaScript enabled, the language button remembers the visitor's preference locally. There are no analytics, forms, trackers, external fonts, or runtime dependencies.

## Hosting

GitHub Pages publishes the repository's default branch from `/` using its branch-based deployment. `.nojekyll` keeps the site as plain static files. Updates can be previewed locally before pushing.

The content is intentionally limited to professional biography and public research links. Original resumes and private project records are not part of this repository.

## Credits

Visual research included [Paco Coursey](https://paco.me/) and [Rauno Freiberg](https://rauno.me/). Layout, code, and illustrations were created for this site.

© Guiliang Zheng. Personal text and portrait remain the owner's property.

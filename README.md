# Gabriel Vaz · Portfolio

Personal portfolio of Gabriel Vaz Franco, AI Engineer / Forward Deployed Engineer.
Static site (HTML, CSS and a little JavaScript). No build step.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home |
| `projects.html` | Projects |
| `about.html` | About |
| `career.html` | Career |
| `certifications.html` | Courses, languages and certifications |

## Structure

```
assets/
  site.css                    styles for every page
  site.js                     EN/PT switch and the live clock
  i18n.js                     Portuguese texts (English is in the HTML)
  img/                        project screenshots
  gabriel.jpg                 profile photo
  Gabriel-Vaz-Franco-CV.pdf   CV offered for download
  favicon.svg
```

## Editing texts

- English: edit the text directly in the `.html` file.
- Portuguese: every translated element has a `data-i="kNN"` attribute. Find the same key in `assets/i18n.js` and edit it there.

## Run locally

Open `index.html` in the browser, or serve the folder:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Publish on GitHub Pages

1. Create a repository, for example `portfolio` (or `Vazc0-0.github.io` to get the address `https://vazc0-0.github.io`).
2. Upload every file in this folder to the root of the repository (keep the `assets` folder).
3. In the repository go to **Settings > Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute the site is live at `https://vazc0-0.github.io/portfolio/` (or `https://vazc0-0.github.io` for the special repository name).

It also works on Vercel or Netlify: import the repository, no build command, output folder = root.

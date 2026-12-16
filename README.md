# Saksham Swami · Textile & Print Designer

## Publish on GitHub Pages

Unzip the website. Put index.html, style.css, app.js, fabric.js, collection.js, .nojekyll and the assets folder in the root of your GitHub repository. Keep the folder names and filename case intact. The import tool and this guide are optional.

In Settings → Pages choose **Deploy from a branch**, select your branch and **/(root)**, then save. [GitHub Pages instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

No website build, external images, tracking, API credentials or runtime dependencies. Hash links work under a repository subpath. Keep the separate print pack and your source artwork out of the repository. All published site assets are accessible to visitors.

## Preview and edit

Use the separate standalone HTML for an offline preview. It embeds the current images and is a snapshot. After you edit this project, preview the folder through a local HTTP server such as `python -m http.server 8000` and open http://localhost:8000/. Opening the multi-file index directly may block canvas textures.

Edit the **profile** section in collection.js. Add a public email if you want an email button. The LinkedIn button is already active. Experience is hidden until the list contains entries. For example, set experience to an array with an object like `{dates:'2024–2025', role:'Print designer', studio:'Studio name'}`. Change the photo by replacing assets/saksham.webp with a 3:4 portrait and updating the SVG crop in about() in app.js. The current crop follows the original portrait.

## Add artwork

Each collection record has an id, title, category, five HEX colours and a short note. The first colour sets the page tint. The first five full entries appear on the cover. Place a matching WebP in assets using the id as filename. Use lowercase letters, digits and hyphens. An entry marked study is a low-resolution archive preview and stays out of the product studio. The gallery initially shows 12 prints and loads more in groups of 24.

For batch import, copy only approved artwork into a separate folder on your own computer. Check the folder for personal documents and unrelated pages first. Open a terminal in the project directory. Keep a backup or commit before importing.

```
python -m pip install Pillow PyMuPDF
python import_art.py "D:/Chosen prints" --category Botanical
```

The optional tool recursively reads images and the first page of each PDF. It writes sized WebP previews, samples five colours and adds records. The tool skips exact duplicate previews. Review titles derived from filenames, white margins, duplicate samples and the colour order before pushing. Choose a few strong designs per collection to keep the public site small. The site has no live sync with Drive.

The product previews are visual simulations. Indigo Garden uses a purpose-made repeat. Other designs use mirrored fills. For licensing or production use your approved originals.

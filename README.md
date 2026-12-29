# Saksham Swami · Textile & Print Designer / International edition

## Publish on GitHub Pages

Unzip the website. Put index.html, style.css, app.js, fabric.js, looks.js, panels.js, collection.js, .nojekyll and the assets folder in the root of your GitHub repository. Keep the folder names and filename case intact. The import tool and this guide are optional.

In Settings → Pages choose **Deploy from a branch**, select your branch and **/(root)**, then save. [GitHub Pages instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

No website build, external images, tracking, API credentials or runtime dependencies. Hash links work under a repository subpath. Keep the separate print pack and your source artwork out of the repository. All published site assets are accessible to visitors.

## Preview and edit

Use the separate standalone HTML for an offline preview. It embeds the current images and is a snapshot. After you edit this project, preview the folder through a local HTTP server such as `python -m http.server 8000` and open http://localhost:8000/. Opening the multi-file index directly may block canvas textures.

Edit the **profile** section in collection.js. The email field sets the public address for Get in touch, the About page and print enquiries. These links open a mail app. Visitors can also copy the address from About. LinkedIn is a separate profile link. Experience is hidden until the list contains entries. For example, set experience to an array with an object like `{dates:'2024–2025', role:'Print designer', studio:'Studio name'}`. Change the photo by replacing assets/saksham.webp with a transparent 2:3 portrait. The current image is an AI-assisted fashion edit of the original photograph.

## Mannequins

The twelve looks are AI-generated faceless mannequins in plain white clothes, saved as assets/m-<name>.webp. The prints are laid on them in the browser. `mannequins` in looks.js says how the print lies on each garment. A sharper picture in the same pose can replace a file without other changes.

## Add artwork

Each collection record has an id, title, category, five HEX colours and a short note. The first colour sets the page tint. The first five full entries appear on the cover. Place a matching WebP in assets using the id as filename. Use lowercase letters, digits and hyphens. An entry marked study is a low-resolution archive preview and stays out of the product studio. The gallery initially shows 12 prints and loads more in groups of 24.

For batch import, copy only approved artwork into a separate folder on your own computer. Check the folder for personal documents and unrelated pages first. Open a terminal in the project directory. Keep a backup or commit before importing.

```
python -m pip install Pillow PyMuPDF
python import_art.py "D:/Chosen prints" --category Botanical
```

The optional tool recursively reads images and the first page of each PDF. It writes sized WebP previews, samples five colours and adds records. The tool skips exact duplicate previews. Review titles derived from filenames, white margins, duplicate samples and the colour order before pushing. Choose a few strong designs per collection to keep the public site small. The site has no live sync with Drive.

The product previews are visual simulations. Indigo Garden uses a purpose-made repeat. Other designs use mirrored fills. For licensing or production use your approved originals.

## Concept projects

projects.js holds the case studies shown at #projects. Each record has a title, a cover image, a short lead, facts, colours and a list of blocks (image, pair, swatches, models, spec). Images are WebP files in assets, named without the extension. A print with a `repeat` value in collection.js tiles as a true repeat at that size in pixels, and `look` picks the garment used in the gallery. Colourways of those prints are listed in `editions` and `repeatFamilies` in looks.js.

## International edition

Work opens the live fitting room. Select a design from the strip, choose a model and adjust the scale. Click the model or print for a larger view. The nine Monsoon colourways share the same artwork family. Claret Court offers additional border variations. Smaller archive studies are rough visual previews. The models and product blanks are AI-generated. The site maps actual textile images onto them in the browser.

Panels animates a conceptual one-shoulder dress from front and back pieces. Drag the garment or focus it and use the arrow keys. Use the slider to inspect the assembly. Four original body and sleeve pairings are shown below the animation. The animation illustrates an idea, and is not a grading or cutting template.

Your commercial statement is in the commercial field in collection.js. Update it there as needed. Keep the print pack private.

## Landing page on models

The landing page shows the prints on models, not as flat artwork. The cover runs the five featured prints as a slideshow. Each one is worn by a different model: wrap dress, draped gown, baju kurung, qipao, then camp shirt. Change the order in `coverLooks` in app.js. Every card under Selected work shows its print on a model, with a small round swatch of the flat print. Border prints go on the kurung, gown or qipao. The other prints rotate through all six looks (`lookFor` in looks.js). Each card opens the fitting room on the same model. The browser draws the models when the page loads, so no extra image files are needed.

## Looks and print controls

The first visit to Work shows the Western wrap dress. Use the six portraits or the arrows to change outfits. Each garment has its own AI model and fabric map. The other options are a bomber jacket, a Malaysian baju kurung, a qipao, a draped gown and a camp shirt. To open a look directly, append a route such as #print/monsoon/wrap or #print/indigo/kurung to your published website address. The garment keys are wrap, jacket, kurung, qipao, gown and resort.

Drag the dial, click Rotate for quarter turns or use the keyboard arrows on the dial. Hold Shift for 15-degree steps. Flip the artwork horizontally or vertically. Reset restores the original direction and 100% scale. The controls carry through to product mockups and the panel preview during a visit. Scale and orientation reset on reload. The flat swatch always shows original artwork. The scale is relative to the preview and does not specify physical print size.

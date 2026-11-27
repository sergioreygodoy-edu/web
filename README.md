# Sergio Rey-Godoy · Personal site

Static multi-page site, no build step. Open `index.html` locally or deploy with GitHub Pages.

## Files
- `index.html`, `materials.html`, `tools.html`, `writings.html`, `oposiciones.html`, `contact.html`: one page per menu item.
- `js/layout.js`: the shared menu and footer. Edit it once and every page updates. To add a page, create the .html file (copy an existing one), add it to `PAGES` in this file and set the same name in `<body data-page="...">`.
- `js/data-materials.js`, `js/data-tools.js`, `js/data-writings.js`: your content. Each starts with a comment showing which block to copy. New tags become filters automatically.

## Deploy
1. Create a GitHub repository and upload all files, keeping the `css/` and `js/` folders.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
3. After a minute the site is live at `https://<username>.github.io/<repo>/`.

## Activate the contact form
1. Publish the site, then send one test message from `contact.html` on the live URL.
2. FormSubmit emails `sergioreygodoy@gmail.com` an activation link. Click it once.
3. After that, messages arrive there and are copied to `sreygod509@g.educaand.es`.
Opening the site from `file://` will not deliver messages. Test on the live URL.

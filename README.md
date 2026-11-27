# Sergio Rey-Godoy · Personal site

Static site: no build step. Open `index.html` locally or deploy with GitHub Pages.

## Deploy
1. Create a GitHub repository and upload all files, keeping the `css/` and `js/` folders.
2. Go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
3. After a minute the site is live at `https://<username>.github.io/<repo>/`.

## Update content
Edit `js/data-materials.js`, `js/data-tools.js` or `js/data-writings.js`. Each file starts with a comment showing which block to copy. New tags become filters automatically.

## Activate the contact form
1. Publish the site, then send one test message from the form.
2. FormSubmit emails `sergioreygodoy@gmail.com` an activation link. Click it once.
3. After that, messages arrive there and are copied to `sreygod509@g.educaand.es`.
Opening the site from `file://` will not deliver messages. Test on the live URL.

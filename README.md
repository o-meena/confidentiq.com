# confidentiq.com

The public website for ConfidentIQ, served by GitHub Pages at https://www.confidentiq.com.

- Pages: `index.html`, `solutions.html`, `services.html`, `resources.html`, `company.html`, `contact.html`, `privacy.html`, `thanks.html`, plus the product pages `enterprise-pki.html`, `ivip.html`, `micro-ca.html` and `post-quantum.html`.
- Styles and scripts: `styles.css`, `layout.css`, `components.css`, `content.css`, `theme.js` (light and dark themes) and `form.js`. Fonts and logos are in `assets/`.
- The contact form sends through Web3Forms with the access key in `contact.html`; `form.js` checks the fields and sends in the background.
- Every page carries a Content-Security-Policy tag. If a page ever needs a script, font or form target from another site, add it to that tag on every page or the browser will block it.
- Links carry no `.html`: GitHub Pages serves `/resources` from `resources.html`. To look at the site on your own machine run `npx serve` in this folder; opening the files directly will not follow the links.
- `CNAME` is the custom domain GitHub Pages serves.

To change the site, edit the files and push to `main`. GitHub Pages redeploys within a minute.

The repository also deploys to the Cloudflare Workers app `confidentiq-com`. `wrangler.jsonc` tells Cloudflare the app name and to serve this folder as static files, `_headers` sets the security headers (including the Content-Security-Policy that allows Web3Forms), and `.assetsignore` keeps repository-only files such as `README.md` and `CNAME` out of the published site.

# confidentiq.com

The public website for ConfidentIQ, served by GitHub Pages at https://www.confidentiq.com. Plain HTML and CSS, no build step.

## Files

- `index.html` - the home page
- `ivip.html` - ConfidentIQ IVIP, identity visibility and intelligence
- `enterprise-pki.html` - Enterprise PKI
- `micro-ca.html` - Micro CA
- `solutions.html` - solutions by need and by industry
- `post-quantum.html` - post-quantum cryptography
- `services.html` - professional services and managed PKI
- `resources.html` - white papers, guides, standards and glossary
- `company.html` - about ConfidentIQ and contact details
- `contact.html` - the contact form
- `thanks.html` - the page shown after the contact form is sent
- `privacy.html` - the privacy notice
- `logo-options.html` - logo options for internal review; not linked from the site and marked noindex
- `styles.css` - fonts, colours, base styles, header and footer for every page, including the light and dark themes
- `components.css` - the blocks pages are built from; loads after `styles.css`
- `theme.js` - the light and dark theme switch; the pages work without it
- `assets/` - the favicon, the logo mark and the fonts, all served from this site
- `CNAME` - the custom domain GitHub Pages serves

## Deployment

To change the site, edit the files and push to `main`. GitHub Pages redeploys within a minute.

The header and footer are repeated in every page. When one changes, change it in every `.html` file.

## Contact form

The form in `contact.html` posts to Web3Forms (web3forms.com), which forwards each enquiry to hello@confidentiq.com by email. There is no server of our own.

- The access key lives in `contact.html`, in the hidden `access_key` field. It is public by design and safe to commit.
- Before going live, create a free access key at web3forms.com for hello@confidentiq.com and replace `YOUR-WEB3FORMS-ACCESS-KEY` with it.
- After a successful submission Web3Forms redirects to `https://www.confidentiq.com/thanks.html`. The free plan only redirects to the same domain the form was sent from.
- After deploying, send one test submission and check that it arrives in the mailbox and that the thank-you page appears.
- If the form changes what it collects or where it sends it, update `privacy.html` first.

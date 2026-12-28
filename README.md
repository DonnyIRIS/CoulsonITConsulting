# Donald Coulson Jr. IT Consulting website

The business website for Donald Coulson Jr. IT Consulting. One page with four sections: Services,
Pricing, Contact and Policies (refunds, cancellation, delivery, payment security, privacy). It has
what Stripe's website checklist asks for: what is sold, prices in US dollars, and how to get in touch.

- Live site: https://coulson-it-consulting.vercel.app
- Same look as the Penn Oaks Campground site: same colours, same two fonts, same ruled rows.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole page: every word on the site is in here |
| `styles.css` | Colours, fonts and layout |
| `favicon.svg` | The small icon in the browser tab |
| `build.mjs` | Copies the page and the four font files into `dist/` |
| `package.json` | Names the two font packages the build pulls in |

## Changing the site

Edit `index.html` for wording, phone, email, address, services, prices or policies. When a policy
changes, update the "Policies last updated" date at the bottom of the Policies section.

## Running it on your own computer

```
npm install
npm run build
```

Then open `dist/index.html`.

## Publishing

Hosted on Vercel as the project `coulson-it-consulting`. Vercel does not deploy from this repository
automatically; the site is published by uploading these files to the Vercel project, where it runs
`npm run build` and serves the `dist` folder.

# Mojito - Guernsey — website

First-draft site for Mojito, the 80s Miami themed cocktail and late bar at Albert House, South Esplanade, St Peter Port. Plain HTML + Tailwind CSS v3 (compiled and committed), a little vanilla JS, self-hosted fonts. No frameworks, no CDNs, all paths relative.

```
index.html          Home: hero, the classics (4 cocktails + house shot), through the week, reviews, photo strip, find us + map
gallery.html        Gallery with lightbox (arrows, swipe, Esc)
visit.html          Find us: map, contact details, enquiry form
thanks.html         Form success page
404.html            Not-found page (uses absolute links so it works from any path)
assets/css/         styles.css, compiled from src/input.css (do not edit by hand)
assets/js/main.js   Menu, header, hero entrance, scroll reveals, photo strip, sunset, lightbox, form
assets/fonts/       Anybody + Onest (woff2) with their OFL licences
images/brand/       Logo redrawn as SVG (wordmark-light / wordmark-dark) and the sun mark
images/work/        Photos, each as name.webp (large) + name-sm.webp (small)
images/             Favicons, og-image.jpg (1200x630 share card), site.webmanifest
src/input.css       Tailwind source + site components
tailwind.config.js  Brand colours (named by role, with where each was sampled) and fonts
_fb-pack/           The Facebook pack the draft was built from (not published)
_shots/             Screenshots for the team (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| night | `#06202B` | Dark sections, header, footer (banner teal, deepened) |
| ink | `#0C2530` | Body text on light backgrounds |
| mint | `#EEF6EC` / `#DDEFE4` | Light sections (logo background) |
| aqua | `#B6EBE6` | Links on dark (logo) |
| lagoon | `#15B6CE` / `#03729C` | Focus rings, day labels (blue lagoon photo, banner blue) |
| coral | `#F0643E` / `#B3300C` | Action colour: Call, Directions, Send, links on light (the sunset-red cocktail photo) |
| sun | `#D9C27A` | The logo's sun: drawn sun graphics, numerals, small accents |
| cream | `#F3F1E6` | Logo lettering and text on dark |

Fonts: **Anybody** (variable, italic, slightly widened, for headings: an 80s Miami feel without neon) and **Onest** (body). Both OFL, self-hosted.

Logo: the profile image is a busy pastel square, so the wordmark was **redrawn as SVG** by tracing the actual lettering (same script and the gold sun in the "o"). The tagline is set as text in the footer.

## Editing

- **Text:** edit `index.html`, `gallery.html` or `visit.html` directly (the header and footer are repeated in each file).
- **Colours:** change `tailwind.config.js`, then `npm install && npm run build`.
- **Add a photo:** export `name.webp` (~1600px or the original size) and `name-sm.webp` (~800px) into `images/work/`, then copy a `<figure class="gal-item">` block in `gallery.html` and change the file names, alt text and caption. The lightbox picks it up automatically.
- **Through the week:** the rows in the `#nights` section of `index.html`.
- **Opening times:** the pack had none, so the site says "call the bar for tonight's times". Once we have them, add a plain list to `visit.html` and the find-us block, plus `openingHoursSpecification` in the JSON-LD.
- **Map:** the Google Maps iframe uses the pin from the Facebook page (49.4533, -2.5356).

## Going live — checklist

- [ ] Replace the two placeholder review cards with real reviews (first name + initial), or remove them
- [ ] Get real opening times and add them (see Editing)
- [ ] Confirm the Wednesday open mic / jam night with Nick is still running, and that guest DJ nights still run 10pm until late
- [ ] Ask for real photos of the room, the bar team and nights out: every photo in the pack was a promo flyer, so the current photos are crops of those with the prices and event text removed
- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg; they already use mojito.gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap.xml, robots.txt, the form's `_next`, and the absolute links in 404.html
- [ ] Switch the form from the team's email to the client's (info@mojito.gg?) and activate FormSubmit
- [ ] Confirm phone (01481 727444) and email (info@mojito.gg); get the client to sign off the wording
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

**Assumptions and things left out:** no prices or seasonal events on the site (as asked), so the 2 for £15 / 4 for £15 / £5 February offers, the Halloween night, the dated guest DJ poster and the bar-staff hiring ad were all left out. "Bring an instrument, or just come and listen" is our reading of an open mic and jam night. The house shot is not named on the site.

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).

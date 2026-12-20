# Liza & Krutarth · Royal Velvet

A standalone static site: `index.html` opens at the site's main address (/). No build step.

## Two invitations, one site
Live at **https://lizakrutarth.vilgex.com** (GitHub Pages with a custom domain: the `CNAME` file, plus a
CNAME record `lizakrutarth` → `dhruvpuri-goswami.github.io` in GoDaddy's DNS for vilgex.com).

| Address | Page | Shows |
|---|---|---|
| `https://lizakrutarth.vilgex.com/` | `index.html` | the wedding only: the link most guests get |
| `https://lizakrutarth.vilgex.com/family/` | `family/index.html` | the full invitation: Mehndi, Raas, Haldi, Grahshanti and the wedding |

Both pages use the same `css/`, `js/`, `img/` and `assets/`. The main `index.html` is made from `family/index.html`:
edit `family/index.html`, then run `python3 tools/make-wedding-page.py` from this folder and push both pages.
The wedding-only page shows the event marked `main: true` in `EVENTS` (`js/data.js`) and only its venue.
`wedding/index.html` only forwards old `/wedding/` links to the main address.
Personal greetings work on both: `https://lizakrutarth.vilgex.com/family/?to=Sharma%20Family`.
The WhatsApp preview picture is the `og:image` line in `family/index.html`; it must be a full https address.

## Change things
- **Song**: replace `assets/music.mp3` (same name), or put another MP3 in `assets/` and change `CONFIG.music` in `js/data.js`
  (`file`, `title` shown on the button, `start` second, `volume` 0 to 1).
- Names, events, venues and family wording: `js/data.js`.
- **Photos**: this design uses five photos, all in `img/royal/` (small copies in `img/royal/sm/`).
  Swap one by replacing its file under the same name; the story captions and album order are in `ROYAL` in `js/data.js`.
  `medallion.jpg` (card), `hero-wide.jpg` / `hero-tall.jpg` (window view), `couple.jpg` and `closing.jpg` are crops of those five.
- Personal greeting: add `?to=Sharma%20Family` to the link.
- Every page has `noindex`, so search engines won't list it; anyone with the link can open it.

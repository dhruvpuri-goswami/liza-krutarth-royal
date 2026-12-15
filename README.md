# Liza & Krutarth · Royal Velvet

A standalone static site: `index.html` opens at the site's main address (/). No build step.

## Two invitations, one site
| Address | Page | Shows |
|---|---|---|
| `https://dhruvpuri-goswami.github.io/liza-krutarth-royal/` | `index.html` | the full invitation: Mehndi, Raas, Haldi, Grahshanti and the wedding |
| `https://dhruvpuri-goswami.github.io/liza-krutarth-royal/wedding/` | `wedding/index.html` | the same invitation with the wedding only |

Both pages use the same `css/`, `js/`, `img/` and `assets/`. `wedding/index.html` is made from `index.html`:
after any change to `index.html`, run `python3 tools/make-wedding-page.py` from this folder and upload both pages.
The wedding-only page shows the event marked `main: true` in `EVENTS` (`js/data.js`) and only its venue.
Anyone who deletes `wedding/` from the address reaches the full invitation.
Personal greetings work on both: `.../liza-krutarth-royal/wedding/?to=Sharma%20Family`.

## Put it on GitHub Pages
1. Create a new repository on GitHub (a private repository needs a paid GitHub plan; on a free plan it must be public, which makes the photos downloadable from the repository).
2. **Add file → Upload files**: drag in everything *inside* this folder (so `index.html` is at the top level), then **Commit changes**.
3. **Settings → Pages**: Source **Deploy from a branch**, branch **main**, folder **/ (root)**, **Save**.
4. After a minute or two it is live at `https://<your-username>.github.io/<repository-name>/`.
5. For the WhatsApp preview picture, change the `og:image` line in `index.html` to the full address,
   e.g. `https://<your-username>.github.io/<repository-name>/og-image.jpg`, and upload `index.html` again.

Cloudflare Pages (Workers & Pages → Create → Pages → Upload assets) or Netlify Drop also work: drag this folder in.

## Change things
- **Song**: replace `assets/music.mp3` (same name), or put another MP3 in `assets/` and change `CONFIG.music` in `js/data.js`
  (`file`, `title` shown on the button, `start` second, `volume` 0 to 1).
- Names, events, venues and family wording: `js/data.js`.
- **Photos**: this design uses five photos, all in `img/royal/` (small copies in `img/royal/sm/`).
  Swap one by replacing its file under the same name; the story captions and album order are in `ROYAL` in `js/data.js`.
  `medallion.jpg` (card), `hero-wide.jpg` / `hero-tall.jpg` (window view), `couple.jpg` and `closing.jpg` are crops of those five.
- Personal greeting: add `?to=Sharma%20Family` to the link.
- Every page has `noindex`, so search engines won't list it; anyone with the link can open it.

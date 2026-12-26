# Long Red Dog

A fun one-page fan site about smooth-haired red dachshunds.

Plain HTML, CSS and JavaScript, with no build step and no dependencies.

| File | What it is |
|------|------------|
| `index.html` | All the page content: sections, facts, famous dogs |
| `hour-angle.html` | "Marvin at Sea" page: the story of Marvin, with sun and watch demos and its own script |
| `bonaparte.html` | "The King of New Jersey" page: Joseph and Charlotte Bonaparte, with its own styles and script |
| `styles.css` | Colors, layout, light/dark mode |
| `script.js` | The stretchy dog, "Say hi", Doxie-meter, fact fetcher and quiz |
| `assets/favicon.svg` | Browser tab icon |
| `assets/marvin-at-sea.svg` | Picture on the home page story card |
| `assets/bonaparte/` | Print photo and drawing used only by `bonaparte.html` |

## Run it locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Editing

- **Text and sections:** edit `index.html`.
- **Fun facts, barks and quiz questions:** edit the lists near the top of each section in `script.js`.
- **Colors:** change the variables at the top of `styles.css` (`--dog` is the dog's red).

## Hosting

Any static host works (Cloudflare Pages, GitHub Pages, Netlify). There is nothing to build: publish the repository root.

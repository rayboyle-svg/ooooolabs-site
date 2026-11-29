# ooooolabs-site

The OOOOOLabs website. **Draft: preview only, not published.**

- `src/pages/` holds the text of each page.
- `src/data.js` holds the themes, measures and entries.
- `src/site.css` and `src/app.js` hold the design and behavior.
- `docs/` is the built site that GitHub Pages serves. Do not edit it by hand.

To rebuild after a change: `python3 tools/build.py`

Before launch on ooooolabs.ai: set `BASE = "/"` in `tools/build.py`, and remove the draft notice,
the `noindex` tag in `src/shell.html` and the block in `robots.txt`.

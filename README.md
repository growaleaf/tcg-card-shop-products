# TCG Card Shop Simulator: Unlock Level & License Fee Reference

Static page. `index.html` loads `data.js` (93 products: 25 card packs, 47
card accessories, 21 figures/plushies) and renders a filterable, sortable
table plus a shop-level helper that totals unlocked products and license
fees paid up to a chosen level.

Data source: bloxodes.com wiki pages for TCG Card Shop Simulator, fetched
2026-12-11 (pages last updated November 1, 2026). See `../parsed.json` and
`../parse.py` in the parent directory for the extraction.

Run tests: `node test.js`
Serve locally: `python3 -m http.server` from this directory, then open
`http://localhost:8000/`.

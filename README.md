<img src="icon.svg" width="96" height="96" alt="">

# What AI has discovered

A searchable catalogue, in English and Hebrew, of results AI has solved, discovered or designed. Open `index.html` in a browser; there is nothing to install.

- `discoveries.js` holds the entries, one per line, and the date of the last scan.
- `index.html` draws the chart, filters and list from that file.
- `check.mjs` checks the entries: `node check.mjs`, or `node check.mjs --links` to open every source too.

Every entry has a source link, a caveat and a status showing how well it is proven.

Live page: https://avialmog.github.io/ai-discoveries/

A daily Claude session looks for new results by following `DAILY-SCAN.md`.

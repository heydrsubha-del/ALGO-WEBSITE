# Algorithmistic public website

Standalone, responsive product site for the Algorithmistic email forensics project. Plain HTML, CSS and JavaScript. It has no analyzer, backend, credentials, datasets or upload handling; every "Launch app" link opens the hosted Streamlit app.

## Preview

Open `index.html`, or run `python -m http.server 8000` and visit `http://localhost:8000`.

## Files

- `index.html`: structure, copy, inline SVG icon sprite
- `styles.css`: tokens first (colour, radius, type), then components; light/dark themes; phone layout at the end
- `script.js`: menu, theme switch, scroll reveal, count-up, sample tabs, sticky launch bar
- `assets/algorithmistic-logo.png`: brand logo

## Content source of truth

Numbers on the site come from the project's `config.py`: seven weighted signals (ML 30, extortion 20, BEC 14, auth 12, header 10, links 10, origin 4 = 100) and verdict bands at 30 / 55 / 75. If weights change there, update the legend, the stacked bar, the sample rows and the facts strip in `index.html`.

## Notes

- The hero sample is illustrative (reserved example domains, 203.0.113.x) and labelled as such; its points sum to the score shown.
- The extortion detector is described as rule-based; no accuracy figures are claimed because none are published.
- System font stack, no third-party requests, no analytics. To use a brand typeface, self-host it and set `--sans`.
- Motion (scan loop, ticker, reveals) stops under `prefers-reduced-motion`.

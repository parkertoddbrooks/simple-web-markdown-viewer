# Changelog

## 1.3.0 (2026-12-16)

### Live reading

- Keep your place when someone edits a paragraph above you. At the bottom, MDView automatically scrolls to show new writing. Scroll up to pause and return to the bottom to resume.
- Scroll the last paragraph up to the middle of the window so you can read it comfortably.
- See added and edited blocks highlighted for about three seconds. The outline highlights your current section and puts a temporary green dot beside recently edited sections.
- Check the header for connection status and the time since the last change. MDView catches up after a disconnect or a switch back to the tab.

### Images and diagrams

Open an unlinked image or Mermaid diagram with a click or `Enter`. Zoom with the wheel or `+` and `-`, pan by dragging or using the arrow keys, press `0` to fit, and press `Esc` to return to the document.

### Fixes

- Opening a heading link no longer sends you back to that heading on every save.
- Rapid saves finish on the latest revision, even when a diagram takes time to render.
- Quick View keeps snapshots separate by filename, so going Back shows the right document.
- Multiline display equations in the demo now render correctly.

## 1.2.11 (2026-12-16)

Fix TOC and in-doc anchor clicks scrolling the page in Safari (header bar disappearing). Scroll only `#content`.

## 1.2.10 (2026-12-16)

Harden `--root` with `path.relative` so sibling paths like `/project-evil` are not treated as inside `/project`.

## 1.2.9 (2026-12-16)

Distribution: repo-first. Drop npm publish path from docs and mark `package.json` private. Clone and run `node server.js`.

## 1.2.8 (2026-12-16)

Reliability: embed markdown in `/view` for first paint, defer SSE until after load, unique Mermaid IDs, lazy Mermaid/KaTeX, long-cache vendor assets, remove forced 2-minute SSE close, visible Retry on load failure.

## 1.2.6 (2026-03-02)

Republish clean: add .npmignore to prevent ai/ folder from publishing to npm

## 1.2.5 (2026-02-25)

Fix SSE connection pile-up causing blank pages when multiple tabs open in Chrome

## 1.2.4 (2026-02-21)

Release.

## 1.2.3 (2026-02-21)

Release.

## 1.2.2 (2026-02-21)

Release.

## 1.2.1 (2026-02-21)

Fix Safari caching landing page over /view routes


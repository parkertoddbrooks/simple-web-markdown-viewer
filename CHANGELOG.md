# Changelog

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


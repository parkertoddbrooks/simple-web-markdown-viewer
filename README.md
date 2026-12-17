###### WIP Computer
# Live .md Viewer

Keep a Markdown file open in your browser while you edit it with an AI assistant. MDView runs locally and updates the page each time the file is saved.

[Release notes for v1.3.0](CHANGELOG.md) · [Sample Markdown file](demo/demo.md)

## How It Works

Open a file with the [viewer URL](#open-a-file). **Live** means MDView is connected and watching the file. The header shows when the file changes or the connection drops.

- **Read at your own pace.** If someone adds a paragraph above the one you’re reading, your paragraph stays in place.
- **Watch new writing appear.** Scroll all the way down. When someone adds text at the end and saves, the page moves to show it. Scroll up to pause this behavior. Return to the bottom to resume.
- **Find an edit.** Changed passages briefly turn green. The table of contents highlights your current section and marks recently edited sections with green dots. Click a heading to jump there.

You can scroll the last paragraph up to the middle of the window. Each tab follows its own file.

**Quick View** opens a snapshot when you choose or drop a file. To see future saves, open the file by its path instead.

## Install

Run MDView from a Git clone with Node.js. The old npm package is no longer maintained.

```bash
git clone https://github.com/wipcomputer/wip-markdown-viewer.git
cd wip-markdown-viewer
node server.js
```

No `npm install`. There are no package dependencies. Server starts at `http://127.0.0.1:3000`.

### Options

```bash
node server.js                     # Start server on port 3000
node server.js --port 8080         # Use custom port
node server.js --root /path/to/dir # Restrict file access to this directory
```

Optional: from the clone, `npm start` runs the same command. You can also `npm link` locally if you want a `mdview` command on your PATH. That is optional and local only.

### Open a file

```
http://127.0.0.1:3000/view?path=/absolute/path/to/your/file.md
```

### For AI Agents

Open your AI coding tool and say:

```
Clone or use https://github.com/wipcomputer/wip-markdown-viewer,
start it with node server.js, and add live viewer support to this project.
```

Your AI will start the server from the repo path and add the right instructions so it opens the viewer whenever you edit markdown together.

## Supported Tools

This works with any AI agent that can run shell commands and edit files.

| Tool | Instruction file | How to add support |
|------|-----------------|-------------------|
| Claude Code | `CLAUDE.md` | Add the snippet below to your project's `CLAUDE.md` |
| OpenAI Codex CLI | `AGENTS.md` | Add the snippet below to your project's `AGENTS.md` |
| Cursor | `.cursorrules` | Add the snippet below to `.cursorrules` |
| Windsurf | `.windsurfrules` | Add the snippet below to `.windsurfrules` |
| OpenClaw | `SKILL.md` | Install the `markdown-viewer` skill from this repo |
| Any other agent | Whatever config it reads | Add the snippet below |

If your tool reads a project-level instruction file... it works. The snippet is the same for all of them.

## Features

- **GitHub Flavored Markdown:** tables, task lists, strikethrough
- **Syntax highlighting:** 180+ languages via highlight.js
- **Dark mode:** light and dark themes
- **Table of contents:** auto-generated from headings
- **Mermaid diagrams:** flowcharts, sequence diagrams, and more
- **Math equations:** KaTeX rendering for LaTeX
- **Local rendering:** MDView bundles its rendering libraries and fonts. Images linked from other sites still load from those sites.

### Inspect an image or diagram

Click an unlinked image or Mermaid diagram, or focus it and press `Enter`.

| Action | Controls |
| --- | --- |
| Zoom | Scroll wheel, `+` or `-` |
| Pan | Drag or use the arrow keys |
| Fit to the window | `0` |
| Return to your place | `Esc` or **Close** |

## For AI Agents

Everything below is for you, the AI agent. The human doesn't need to read this. When the user asks you to set up the live markdown viewer, follow these steps.

### Step 1. Start the Server

Resolve the absolute path to this repo's `server.js`, then:

```bash
curl -s http://127.0.0.1:3000/ > /dev/null 2>&1 || node {absolute path to wip-markdown-viewer}/server.js &
```

The server runs at `http://127.0.0.1:3000` and stays running in the background. It does not survive reboots or long idle periods. The check above starts it only if it is not already running.

### Step 2. Add the Snippet to Your Project

Add the following to whatever instruction file your tool uses (`CLAUDE.md`, `AGENTS.md`, `.cursorrules`, `.windsurfrules`, or equivalent). The content is the same regardless of the file:

```markdown
## Live Markdown Viewer

When editing a .md file, check the server is running and open it in the viewer:

  curl -s http://127.0.0.1:3000/ > /dev/null 2>&1 || node {absolute path to wip-markdown-viewer}/server.js &
  open "http://127.0.0.1:3000/view?path={absolute path to the file}"

Then make your edits. The user sees every change as you write. No refresh needed.
Do this every time you edit a markdown file.
```

### Step 3. Every Time You Edit Markdown

1. Run: `open "http://127.0.0.1:3000/view?path={absolute path to the file}"`
2. Edit the file
3. The user sees it update live in their browser

That's it. The server watches the file and pushes updates via SSE. You don't need to do anything else.

### Notes

- **macOS (Safari):** The `open` command can drop query strings when Safari is already running. Prefer AppleScript:
  ```bash
  osascript -e 'tell application "Safari" to open location "http://127.0.0.1:3000/view?path={absolute path}"'
  ```
  Fallback: `open "http://127.0.0.1:3000/view?path={absolute path}"`
- **Linux:** Use `xdg-open`. **Windows:** Use `start`.
- Each file gets its own URL. Multiple files can be viewed in separate tabs.
- The server reads the file fresh on every change. No caching of markdown content.
- If the server isn't running, start it. It doesn't need any arguments.
- Do NOT start the server with a file path argument. Always start bare (`node server.js`). Starting with a path locks the server to that directory.

---

## Troubleshooting

**Page shows the index instead of my file:**
The `--root` flag restricts which files can be viewed. If the server was started with `--root /some/dir`, files outside that directory will redirect to the homepage. Restart without `--root` to allow any path.

**Safari shows a blank page or stalls:**
Safari aggressively caches SSE connections. Hard refresh with Cmd+Shift+R, or restart the server:
```bash
kill $(lsof -ti :3000); node server.js &
```

**`open` command drops the query string:**
macOS `open` can strip `?path=...` when Safari is already running. Use AppleScript instead:
```bash
osascript -e 'tell application "Safari" to open location "http://127.0.0.1:3000/view?path=/your/file.md"'
```

Or navigate directly in the Safari URL bar.

---

## Security

- Server binds to `127.0.0.1` only. It is not accessible from other machines.
- The `/view?path=` parameter reads files from your local filesystem. Use `--root` to restrict access to a specific directory tree:

```bash
node server.js --root /path/to/your/project
```

When `--root` is set, the server will only serve files under that directory. Requests for files outside it return 404. Recommended when running in shared or multi-user environments.

---

## License

MIT

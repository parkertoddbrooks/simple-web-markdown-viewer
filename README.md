###### WIP Computer
# Live .md Viewer

Read Markdown in your browser as you work with an AI assistant. MDView runs locally and shows each save without a page refresh.

[Sample Markdown](demo/demo.md) · [Release notes](CHANGELOG.md)

## Get started

**With an AI assistant**, paste this into your coding tool.

```text
Use https://github.com/wipcomputer/wip-markdown-viewer to open my Markdown
file in a live browser tab. Start the local server with node server.js
and set up live viewing for this project.
```

**On your own**, run these commands with Git and Node.js installed. You can skip `npm install`.

```bash
git clone https://github.com/wipcomputer/wip-markdown-viewer.git
cd wip-markdown-viewer
node server.js
```

### Open a file

Replace the example path with the full path to your file and open the URL in your browser.

```text
http://127.0.0.1:3000/view?path=/absolute/path/to/your/file.md
```

When the header says **Live**, edit a sentence and save. The changed text briefly turns green.

For a one-time preview, drop a file on the homepage at `http://127.0.0.1:3000/` or choose **Quick View**. This opens a snapshot that won’t update on save.

## Features

- **Keep your place.** The paragraph you’re reading stays in view when someone adds text above it.
- **Follow new writing.** Scroll to the bottom and the page moves as new paragraphs appear. Scroll up to pause. Return to the bottom to resume.
- **Find recent edits.** The outline highlights your current section. Green dots mark sections that just changed.
- **Watch several files.** Open each file in its own tab. The header shows connection status and recent updates.
- **Read formatted Markdown.** View tables, task lists, highlighted code, Mermaid diagrams and KaTeX equations in light or dark mode.
- **Zoom images and diagrams.** Click an unlinked image or Mermaid diagram to expand it. Zoom with the wheel or `+` and `-`, drag to pan, and press `Esc` to return.

## Options

```bash
node server.js --port 8080         # Choose a different port
node server.js --root /path/to/dir # Limit file access to one directory
```

You can also run `npm start` from the clone or use `npm link` for a local `mdview` command. The old npm package is no longer maintained.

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

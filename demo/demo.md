# Markdown Viewer Demo

Keep this page open while you edit the Markdown file. Try adding a sentence here and saving it.

## Features Overview

- **Live edits** briefly highlight the paragraphs that changed.
- **Reading position** stays with your text. Scroll to the end to follow new writing.
- **The outline** tracks your section and marks recent edits with a green dot.
- **The header** shows when the file is live, updating or reconnecting.
- **Images and diagrams** open for a closer look. Zoom with + or −, drag to pan and press Escape to return.

## Code Highlighting

Here's some JavaScript with syntax highlighting:

```javascript
function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10)); // Output: 55
```

Python example:

```python
def quicksort(arr):
    if len(arr) <= 1:
        return arr
    pivot = arr[len(arr) // 2]
    left = [x for x in arr if x < pivot]
    middle = [x for x in arr if x == pivot]
    right = [x for x in arr if x > pivot]
    return quicksort(left) + middle + quicksort(right)

print(quicksort([3, 6, 8, 10, 1, 2, 1]))
```

## GitHub Flavored Markdown

### Task Lists

- [x] Implement syntax highlighting
- [x] Add dark mode
- [x] Create TOC
- [ ] Add more themes
- [ ] Support more diagram types

### Tables

| Feature | Status | Priority |
|---------|--------|----------|
| Syntax Highlighting | ✅ Done | High |
| Dark Mode | ✅ Done | High |
| TOC | ✅ Done | Medium |
| Mermaid | ✅ Done | Medium |
| Math | ✅ Done | Low |

### Strikethrough

~~This feature was removed~~ This feature is now available!

## Mermaid Diagrams

### Flowchart

```mermaid
graph TD
    A[Start] --> B{Is it working?}
    B -->|Yes| C[Great!]
    B -->|No| D[Debug]
    D --> B
    C --> E[End]
```

### Sequence Diagram

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Viewer
    User->>Browser: Drag & Drop MD file
    Browser->>Viewer: Load file
    Viewer->>Viewer: Parse Markdown
    Viewer->>Viewer: Render HTML
    Viewer->>Browser: Display content
    Browser->>User: Show rendered MD
```

## Math Equations

Inline math: $E = mc^2$

Display math:

$$
\int_{-\infty}^{\infty} e^{-x^2} dx = \sqrt{\pi}
$$

The quadratic formula:

$$
x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}
$$

Summation:

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$

## Blockquotes

> "The best way to predict the future is to invent it."
>
> — Alan Kay

> **Note:** This is a nested quote example
> > And this is the nested content

## Lists

### Unordered List

- First item
- Second item
  - Nested item 1
  - Nested item 2
    - Deeply nested item
- Third item

### Ordered List

1. First step
2. Second step
   1. Sub-step A
   2. Sub-step B
3. Third step

## Images

![Demo Image](demo-image.png)

## Links

Check out the [GitHub repository](https://github.com/wipcomputer/wip-markdown-viewer) for more information.

## Horizontal Rule

---

## Conclusion

Try adding a line below this one. If you are at the bottom of the page, the new line will stay in view.

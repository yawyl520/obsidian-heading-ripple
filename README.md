# Heading Ripple

[简体中文](README.zh-CN.md) · [Download the latest release](https://github.com/yawyl520/obsidian-heading-ripple/releases/latest) · [MIT license](LICENSE)

Find a section in a long Obsidian note without opening a sidebar. Each short line on the left represents a heading. Move the pointer down the strip to see the heading and the first few lines of its section, then click to jump.

![A three-line preview of an H3 heading in a sample note](images/preview.png)

## Using the rail

- **Scan** — The marker under the pointer stretches furthest. Its neighbors taper back to their resting length. Moving away leaves a small highlight at the current section.
- **Preview** — The card shows up to three lines of plain text and stops at the next heading, including a subheading. Headings with no direct text show only the heading row.
- **Jump** — Click a marker in Reading view or the editor. Identical titles are distinguished by their position. In the editor, jumping also places the cursor on the heading.
- **Navigate by keyboard** — Focus a marker, then use ↑, ↓, Home or End. Enter or Space jumps. Escape dismisses the preview.

Each split pane has its own rail. With many headings, scroll over the strip to see more. Notes without headings have no rail.

## Customize

In **Settings → Heading Ripple**, toggle the H1–H6 badge and the text preview independently. Choose gray or green for the badge. Turn both options off for a title-only card.

![A compact title-only preview](images/title-only.png)

The settings labels are currently in Simplified Chinese. **显示标题级别标识** controls the badge, **标题级别标识颜色** its color, and **显示正文预览** the text preview.

## Install on desktop

1. Download `andy-heading-ripple.zip` from [Releases](https://github.com/yawyl520/obsidian-heading-ripple/releases/latest). The source archives are for development.
2. Extract the folder into your vault's plugins directory. With the default configuration, the paths are `.obsidian/plugins/andy-heading-ripple/main.js`, `manifest.json` and `styles.css` in that same folder.
3. Reload Obsidian and enable **Heading Ripple** under **Settings → Community plugins**.

To update manually, replace only those three files and reload the plugin. Keep `data.json` for your preferences. The plugin ID is **andy-heading-ripple**. The directory named `heading-rail` belongs to a different plugin.

## Privacy and compatibility

Desktop only. The manifest requires Obsidian 1.11.4 or later. Tested on macOS with Obsidian 1.14.5. Heading changes can take a moment to appear while Obsidian refreshes its index.

The plugin reads heading metadata and text from open notes locally. It saves display preferences per vault, does not edit note contents, and makes no network requests.

## Development

Use Node.js 24 and npm. From the repository root, run:

```sh
npm ci
npm run build
npm run lint
npm test
```

The installable files are written to `dist/andy-heading-ripple/`. Please use a test vault when developing.

[Report an issue](https://github.com/yawyl520/obsidian-heading-ripple/issues) with your OS, Obsidian version and a minimal example that contains no private notes.

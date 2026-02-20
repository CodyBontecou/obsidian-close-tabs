# Close All Tabs on Exit

An Obsidian plugin that automatically closes all open tabs when you quit, so you always start with a clean workspace.

## Features

- **Auto-close on exit** – Every markdown tab is closed when Obsidian shuts down.
- **Keep pinned tabs** – Optionally preserve any tabs you've pinned.
- **Startup note** – Automatically open a specific note when Obsidian launches.
- **Command palette** – Run *"Close all tabs now"* at any time to clear your workspace.

## Installation

### From source

```bash
git clone https://github.com/codybontecou/obsidian-close-tabs.git
cd obsidian-close-tabs
npm install
npm run build
```

Copy `main.js`, `manifest.json`, and `styles.css` into your vault's plugin directory:

```
<vault>/.obsidian/plugins/close-tabs-on-exit/
```

Then enable **Close All Tabs on Exit** in *Settings → Community plugins*.

## Settings

| Setting | Default | Description |
|---|---|---|
| Auto-close tabs on exit | **On** | Close all markdown tabs when Obsidian quits |
| Keep pinned tabs | **Off** | Pinned tabs survive the auto-close |
| Startup note path | *(empty)* | Path to a note to open on launch (e.g. `Daily/Today.md`) |

## Usage

The plugin works automatically—just quit Obsidian and your tabs will be closed for the next session.

You can also use the command palette (`Cmd/Ctrl + P`) and search for **Close all tabs now** to clear tabs on demand.


## Inspiration

This plugin was built in response to a request by u/Vukers07 in [this Reddit thread](https://www.reddit.com/r/ObsidianMD/comments/1r8vw0w/anyone_have_a_plugin_request/) — auto-closing all tabs on exit.

## License

MIT

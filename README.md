# ytsearch-cli Documentation

Official documentation website for **[ytsearch-cli](https://github.com/RJRYT/ytsearch-cli)** — a command-line interface for searching YouTube directly from your terminal.

🌐 **Documentation:** [ytsearchcli.rjryt.com](https://ytsearchcli.rjryt.com)  
📦 **npm:** [npmjs.com/package/ytsearch-cli](https://www.npmjs.com/package/ytsearch-cli)  
💻 **CLI Repository:** [github.com/RJRYT/ytsearch-cli](https://github.com/RJRYT/ytsearch-cli)  
🔎 **ytsearch.js:** [ytsearch.rjryt.com](https://ytsearch.rjryt.com)

---

## About

**ytsearch-cli** makes it easy to search and explore YouTube from the command line.

The documentation provides everything needed to install and use the CLI, including command references, options, output modes, interactive mode, JSON output, pagination, error handling, compatibility information, guides, and frequently asked questions.

The current documentation covers **ytsearch-cli v1.2.5**.

---

## What's documented

The documentation covers the complete CLI experience:

- Installation and setup
- Quick start
- YouTube search
- Video search
- Channel search
- Channel metadata and About information
- Channel videos and playlists
- Playlist search
- Movie search
- Live stream search
- Video details
- Playlist videos
- Search options
- Display modes
- JSON output
- Interactive mode
- Pagination
- Language and region options
- Error handling
- Node.js compatibility
- Guides
- Changelog
- Frequently asked questions

---

## Quick Example

Install the CLI globally:

```bash
npm install -g ytsearch-cli
```

Search YouTube:

```bash
ytsearch search "javascript tutorial"
```

Search only videos:

```bash
ytsearch video "node.js tutorial"
```

Search channels:

```bash
ytsearch channel "freecodecamp"
```

Browse channel data with a channel ID, `@handle`, custom URL, or full channel
URL:

```bash
ytsearch channel-details "@GoogleDevelopers"
ytsearch channel-about "@GoogleDevelopers"
ytsearch channel-videos "@GoogleDevelopers"
ytsearch channel-playlists "@GoogleDevelopers"
```

Control non-interactive pagination:

```bash
ytsearch video "javascript tutorial" --pages 3
ytsearch playlist-videos PLxxxxxxxx --page 2
ytsearch search "lofi hip hop" --all --json
```

`--all`, `--pages <n>`, and `--page <n>` are mutually exclusive. Search and
playlist commands use the first page by default and do not prompt. `--pages`
starts at page 1; `--all` and `--pages` produce an array of page results with
`--json`. Use `--language` (`--hl`) and `--region` (`--gl`) to localize
supported search, playlist, and channel requests.

Get information about a video:

```bash
ytsearch details dQw4w9WgXcQ
```

Start interactive mode:

```bash
ytsearch --watch
```

The documentation contains more examples and explains the available options for each command.

---

## Documentation

Visit the official documentation:

**[ytsearchcli.rjryt.com](https://ytsearchcli.rjryt.com)**

### Getting Started

- [Introduction](https://ytsearchcli.rjryt.com/docs)
- [Installation](https://ytsearchcli.rjryt.com/docs/installation)
- [Quick Start](https://ytsearchcli.rjryt.com/docs/quick-start)

### Commands

- [Search](https://ytsearchcli.rjryt.com/docs/commands/search)
- [Video](https://ytsearchcli.rjryt.com/docs/commands/video)
- [Channel](https://ytsearchcli.rjryt.com/docs/commands/channel)
- [Channel Details](https://ytsearchcli.rjryt.com/docs/commands/channel-details)
- [Channel About](https://ytsearchcli.rjryt.com/docs/commands/channel-about)
- [Channel Videos](https://ytsearchcli.rjryt.com/docs/commands/channel-videos)
- [Channel Playlists](https://ytsearchcli.rjryt.com/docs/commands/channel-playlists)
- [Playlist](https://ytsearchcli.rjryt.com/docs/commands/playlist)
- [Movie](https://ytsearchcli.rjryt.com/docs/commands/movie)
- [Live](https://ytsearchcli.rjryt.com/docs/commands/live)
- [Details](https://ytsearchcli.rjryt.com/docs/commands/details)
- [Playlist Videos](https://ytsearchcli.rjryt.com/docs/commands/playlist-videos)

### Features

- [Options](https://ytsearchcli.rjryt.com/docs/options)
- [Display Modes](https://ytsearchcli.rjryt.com/docs/display-modes)
- [JSON Output](https://ytsearchcli.rjryt.com/docs/json)
- [Interactive Mode](https://ytsearchcli.rjryt.com/docs/interactive-mode)
- [Pagination](https://ytsearchcli.rjryt.com/docs/pagination)
- [Errors](https://ytsearchcli.rjryt.com/docs/errors)
- [Compatibility](https://ytsearchcli.rjryt.com/docs/compatibility)

### More

- [Guides](https://ytsearchcli.rjryt.com/guides)
- [Changelog](https://ytsearchcli.rjryt.com/changelog)
- [FAQ](https://ytsearchcli.rjryt.com/faq)

---

## About ytsearch-cli

ytsearch-cli is powered by **[ytsearch.js](https://github.com/RJRYT/ytsearch.js)** and provides a convenient terminal interface for working with YouTube search results.

It supports:

- 🎬 Videos
- 📺 Channels
- 📋 Playlists
- 🎞️ Movies
- 🔴 Live streams
- 📊 Video details
- 📑 Playlist videos
- 🔄 Paginated results
- 🖥️ Interactive terminal mode
- 📦 JSON output

For the underlying Node.js library, visit **[ytsearch.js](https://ytsearch.rjryt.com)**.

---

## Version

The documentation currently follows:

**ytsearch-cli v1.2.5**

Supported Node.js version:

**Node.js 14 or newer**

For version-specific changes, see the [changelog](https://ytsearchcli.rjryt.com/changelog).

---

## Related Projects

### ytsearch-cli

The command-line interface for YouTube search.

[GitHub](https://github.com/RJRYT/ytsearch-cli) · [npm](https://www.npmjs.com/package/ytsearch-cli) · [Documentation](https://ytsearchcli.rjryt.com)

### ytsearch.js

The Node.js library powering the CLI.

[GitHub](https://github.com/RJRYT/ytsearch.js) · [Documentation](https://ytsearch.rjryt.com)

### RJRYT

More projects and work by the author.

[Portfolio](https://rjryt.com) · [GitHub](https://github.com/RJRYT)

---

## Contributing

Found something missing or incorrect in the documentation?

Contributions are welcome.

You can:

1. Open an issue for documentation problems or suggestions.
2. Submit a pull request with improvements.
3. Report examples that no longer match the current CLI behavior.

When contributing documentation, please make sure examples and command descriptions match the supported version of `ytsearch-cli`.

---

## License

The `ytsearch-cli` package is released under the **MIT License**.

See the [ytsearch-cli repository](https://github.com/RJRYT/ytsearch-cli) for the package source and license information.

---

<p align="center">
  <strong>ytsearch-cli</strong><br>
  YouTube search from your terminal.
</p>

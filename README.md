<p align="center">
  <img src="app-icon.png" alt="Shipyard" width="220" height="220">
</p>

<p align="center">
  A fast, native-feeling, open source Git client for macOS, Windows, and Linux. Talks directly to your local <code>git</code> binary — inheriting your SSH agent, credential helper, and identity.
</p>

<p align="center">
  <strong>No login. No AI.</strong> No account, sign-up, or third-party sign-in — now or ever.
</p>

<p align="center">
  <a href="https://shipyard.razorkode.com"><strong>Product Page &amp; Downloads</strong></a> ·
  <a href="https://github.com/fylzero/shipyard/releases/latest">Latest Releases</a> ·
  <a href="https://buymeacoffee.com/fylzero">Buy Me a Coffee</a>
</p>

<p align="center">
  <img src="docs/demo.gif" alt="Shipyard demo showing repository groups, commit graph, and diffs" width="100%">
</p>

## Install

Download installers for **macOS (Apple Silicon)**, **Windows (x64 & ARM64)**, and **Linux (AppImage, `.deb`, `.rpm`)** at **[shipyard.razorkode.com](https://shipyard.razorkode.com)** or from [GitHub Releases](https://github.com/fylzero/shipyard/releases/latest). Requires `git` on your `PATH`.

On macOS with [Homebrew](https://brew.sh):

```sh
brew install fylzero/tap/shipyard
```

## Development

Built with [Tauri](https://v2.tauri.app/), Vue, and Rust. Prerequisites: **Git**, **Bun**, **Rust**, and platform build tools ([Tauri prerequisites](https://v2.tauri.app/start/prerequisites/)).

```bash
git clone https://github.com/fylzero/shipyard.git
cd shipyard
bun install
bun run tauri dev # Windows: bunx tauri dev
```

Build a release bundle with `bun run tauri build` (`bunx tauri build` on Windows).

Release docs: [macOS](docs/macos-releases.md) · [Windows](docs/windows-releases.md) · [Linux](docs/linux-releases.md) · [Contributing](CONTRIBUTING.md)

## License

MIT — see [LICENSE](LICENSE). Copyright (c) 2026 RazorKode LLC.

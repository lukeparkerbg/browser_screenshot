# BrowserScreenshot

<center>

| Branch | Build Status |
| :----- | :-----------: |
| main | [![Release Binaries](https://github.com/lukeparkerbg/browser_screenshot/actions/workflows/release.yml/badge.svg?branch=main)](https://github.com/lukeparkerbg/browser_screenshot/actions/workflows/release.yml)  |

</center>

## Setup

Install the dependencies (Chromium will be downloaded the first time Puppeteer runs):

```bash
bun install
```

## Usage

Capture a screenshot of a page:

```bash
bun run index.ts <url> [outputPath]
```

- `url` – the page to visit (defaults to `https://example.com` when omitted).
- `outputPath` – optional target file. If no extension is provided, `.png` is appended automatically. Supported extensions: `.png`, `.jpeg`, `.webp`.

Example:

```bash
bun run index.ts https://news.ycombinator.com hn.png
```

The script waits until network activity is idle before taking the screenshot and saves it alongside the project.

This project was created using `bun init` in bun v1.2.23.

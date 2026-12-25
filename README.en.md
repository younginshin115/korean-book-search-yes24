# Korean Book Search YES24

An Obsidian plugin that looks up a book on [YES24](https://www.yes24.com), a Korean bookstore, by the note's title and fills the note's frontmatter with the book you pick.

[한국어](README.md)

## Features

- Pick the edition (paper or e-book, publisher, publication date) from a list of results.
- Fills in title, author, publisher, pages, publication date, ISBN, cover, category and a YES24 link, and renames the note to the book title.
- Turn rating, reading status and reading-date fields on or off, or add your own.
- Finds Korean books and e-books only; foreign books are not listed.

## Before you start

- You need a free API key, which you get with a YES24 account. See [API key](#api-key).
- A search sends the note name and your API key to the YES24 Open API (`apis.yes24.com`), and the result list loads cover images from YES24 (`image.yes24.com`).
- Requires Obsidian 1.14.0 or later.

## Installation

### From community plugins

1. In `Settings → Community plugins → Browse`, find and install **Korean Book Search YES24**.
2. Select **Enable**.

### Manual installation

Use this if the plugin is not in the community plugin list.

1. Download `main.js`, `manifest.json` and `styles.css` from the latest [release](https://github.com/younginshin115/korean-book-search-yes24/releases).
2. In your vault, create the folder `.obsidian/plugins/korean-book-search-yes-twenty-four/` and put the three files in it. `.obsidian` is a hidden folder; in the macOS Finder, press `Cmd + Shift + .` to show it.
3. Reopen Obsidian and turn on **Korean Book Search YES24** in `Settings → Community plugins`.

A manually installed plugin does not update itself. When a new version is out, replace the three files in that folder and reopen Obsidian.

## API key

1. Sign in to the [YES24 developer center](https://developers.yes24.com/docs/apikey) with your YES24 account and get an API key by accepting its terms.
2. In `Settings → Korean Book Search YES24 → API key`, add the key to the keychain and select it.

- The key is kept in Obsidian's keychain and is not synced with your vault. If you use the vault on several devices, add it once on each.
- A key allows 5,000 searches a day.
- The YES24 terms do not allow sharing your key.

## Usage

1. Create a note named after a book, e.g. `소년이 온다`.
2. Click the book icon in the left ribbon, or run **Fill in book info** from the command palette.
3. Pick a book from the list. Type an author or publisher in the input box to narrow it down. Closing the list changes nothing.
4. The frontmatter is filled in and the note is renamed to the book title. If a note with that name already exists, a number is added (`데미안 1`).

> [!WARNING]
> Running it again on a note that already has book info overwrites `myRate`, `status`, the dates and `tags`. Tags you added and ratings or statuses you changed are lost.

## Example output

```yaml
---
tags:
  - 국내도서
  - 소설/시/희곡
title: 소년이 온다
author: 한강 저
publisher: 창비
pages: 216
pubDate: 2014-05-19
isbn: "9788936434120"
cover: https://image.yes24.com/goods/13137546/L
category: 소설/시/희곡
yes24Link: https://www.yes24.com/product/goods/13137546
myRate: 0
status: 읽는 중
startReadDate: 2026-12-14
---
```

`startReadDate` and `finishReadDate` are set to the day you fill in the book info.

## Settings

| Setting | What it does |
|---|---|
| API key | The keychain secret that holds your YES24 API key. |
| Reading fields | Whether to write `myRate` (0), `status` (읽는 중, "reading"), `startReadDate` and `finishReadDate`. Only `finishReadDate` is off by default. |
| Split subtitle | On: the subtitle goes in `subTitle`. Off: `title` becomes `Title - Subtitle`, and so does the note name. |
| High-quality cover | Uses a larger cover image. YES24 does not document this, so it may stop working. |
| Custom fields | Keys and values written when you fill in book info. |

## If you see this message

| Message | What to try |
|---|---|
| Open a Markdown note named after the book, then click again | Open a Markdown note and click the ribbon icon again. |
| API key not found | Check that you selected the API key in settings. If the vault came from another device, add the key on this device too. |
| Invalid API key | Copy the key from the developer center again and update the secret in the keychain. |
| YES24 API rate limit reached | Try again in a moment. If you hit the daily limit, it resets at midnight Korea time. |
| Could not search YES24 | Check your internet connection and try again in a moment. |
| No books found for this title | Shorten the note name to just the book title; dropping the subtitle, author or volume number often helps. |
| Could not write the frontmatter | Check the note's existing frontmatter (between the `---` lines) for broken formatting. |
| Book info added, but the note could not be renamed | The info is in; rename the note yourself. |

## Background

This plugin was inspired by [Korean Book Search](https://github.com/lazerfit/korean-book-search), which fills in book info from the Aladin API, and built anew to use the YES24 API. The original fills in the first search result right away; this plugin lets you pick the edition from a list. The frontmatter keys are the same as the original's, plus one new `yes24Link` field.

## Data source and license

Book data comes from the [YES24 Open API](https://developers.yes24.com) and is subject to the [YES24 Open API terms](https://developers.yes24.com/support/terms). This is a personal project, not affiliated with YES24.

[MIT License](LICENSE)

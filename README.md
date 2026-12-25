# Korean Book Search YES24

[한국어 설명은 아래에 있습니다.](#한국어)

## English

An Obsidian plugin that looks up a book on [YES24](https://www.yes24.com), a Korean bookstore, by the note's title and fills the note's frontmatter with the book you pick.

### Features

- Pick the edition (paper or e-book, publisher, publication date) from a list of results.
- Fills in title, author, publisher, pages, publication date, ISBN, cover, category and a YES24 link, and renames the note to the book title.
- Turn rating, reading status and reading-date fields on or off, or add your own.
- Finds Korean books and e-books only; foreign books are not listed.

### Before you start

- You need a free API key, which you get with a YES24 account. See [API key](#api-key).
- A search sends the note name and your API key to the YES24 Open API (`apis.yes24.com`), and the result list loads cover images from YES24 (`image.yes24.com`).
- Requires Obsidian 1.14.0 or later.

### Installation

#### From community plugins

1. In `Settings → Community plugins → Browse`, find and install **Korean Book Search YES24**.
2. Select **Enable**.

#### Manual installation

Use this if the plugin is not in the community plugin list.

1. Download `main.js`, `manifest.json` and `styles.css` from the latest [release](https://github.com/younginshin115/korean-book-search-yes24/releases).
2. In your vault, create the folder `.obsidian/plugins/korean-book-search-yes-twenty-four/` and put the three files in it. `.obsidian` is a hidden folder; in the macOS Finder, press `Cmd + Shift + .` to show it.
3. Reopen Obsidian and turn on **Korean Book Search YES24** in `Settings → Community plugins`.

A manually installed plugin does not update itself. When a new version is out, replace the three files in that folder and reopen Obsidian.

### API key

1. Sign in to the [YES24 developer center](https://developers.yes24.com/docs/apikey) with your YES24 account and get an API key by accepting its terms.
2. In `Settings → Korean Book Search YES24 → API key`, add the key to the keychain and select it.

- The key is kept in Obsidian's keychain and is not synced with your vault. If you use the vault on several devices, add it once on each.
- A key allows 5,000 searches a day.
- The YES24 terms do not allow sharing your key.

### Usage

1. Create a note named after a book, e.g. `소년이 온다`.
2. Click the book icon in the left ribbon, or run **Fill in book info** from the command palette.
3. Pick a book from the list. Type an author or publisher in the input box to narrow it down. Closing the list changes nothing.
4. The frontmatter is filled in and the note is renamed to the book title. If a note with that name already exists, a number is added (`데미안 1`).

> [!WARNING]
> Running it again on a note that already has book info overwrites `myRate`, `status`, the dates and `tags`. Tags you added and ratings or statuses you changed are lost.

### Example output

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

### Settings

| Setting | What it does |
|---|---|
| API key | The keychain secret that holds your YES24 API key. |
| Reading fields | Whether to write `myRate` (0), `status` (읽는 중, "reading"), `startReadDate` and `finishReadDate`. Only `finishReadDate` is off by default. |
| Split subtitle | On: the subtitle goes in `subTitle`. Off: `title` becomes `Title - Subtitle`, and so does the note name. |
| High-quality cover | Uses a larger cover image. YES24 does not document this, so it may stop working. |
| Custom fields | Keys and values written when you fill in book info. |

### If you see this message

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

### Background

This plugin was inspired by [Korean Book Search](https://github.com/lazerfit/korean-book-search), which fills in book info from the Aladin API, and built anew to use the YES24 API. The original fills in the first search result right away; this plugin lets you pick the edition from a list. The frontmatter keys are the same as the original's, plus one new `yes24Link` field.

### Data source and license

Book data comes from the [YES24 Open API](https://developers.yes24.com) and is subject to the [YES24 Open API terms](https://developers.yes24.com/support/terms). This is a personal project, not affiliated with YES24.

[MIT License](LICENSE)

## 한국어

노트 이름으로 [예스24](https://www.yes24.com)에서 책을 찾아, 고른 책의 정보를 노트 속성(프론트매터)에 채워 주는 Obsidian 플러그인입니다.

### 주요 기능

- 검색 결과 목록에서 판본(종이책/전자책, 출판사, 출간일)을 직접 고릅니다.
- 제목, 저자, 출판사, 쪽수, 출간일, ISBN, 표지, 카테고리, 예스24 링크를 채우고 노트 이름을 책 제목으로 바꿉니다.
- 평점, 읽기 상태, 읽은 날짜 속성을 켜고 끄거나, 원하는 속성을 직접 추가할 수 있습니다.
- 국내 도서와 전자책만 찾습니다. 외국 도서는 나오지 않습니다.

### 시작하기 전에

- 예스24 계정으로 발급받는 무료 API 키가 필요합니다. 발급 방법은 [API 키 설정](#api-키-설정)에 있습니다.
- 검색할 때 노트 이름과 API 키를 예스24 Open API(`apis.yes24.com`)로 보내고, 목록의 표지 이미지를 예스24(`image.yes24.com`)에서 불러옵니다.
- Obsidian 1.14.0 이상에서 동작합니다.

### 설치

#### 커뮤니티 플러그인에서 설치

1. `설정 → 커뮤니티 플러그인 → 탐색`에서 **Korean Book Search YES24**를 찾아 설치합니다.
2. 설치한 뒤 **활성화**를 누릅니다.

#### 직접 설치

커뮤니티 플러그인 목록에서 찾을 수 없을 때 쓰는 방법입니다.

1. [Releases](https://github.com/younginshin115/korean-book-search-yes24/releases)에서 최신 버전의 `main.js`, `manifest.json`, `styles.css`를 받습니다.
2. 볼트 안에 `.obsidian/plugins/korean-book-search-yes-twenty-four/` 폴더를 만들고 세 파일을 넣습니다. `.obsidian`은 숨김 폴더라서, macOS Finder에서는 `Cmd + Shift + .`을 눌러야 보입니다.
3. Obsidian을 다시 열고 `설정 → 커뮤니티 플러그인`에서 **Korean Book Search YES24**를 켭니다.

직접 설치한 플러그인은 자동으로 업데이트되지 않습니다. 새 버전이 나오면 같은 폴더의 세 파일을 새 파일로 바꾸고 Obsidian을 다시 엽니다.

### API 키 설정

1. [예스24 개발자센터](https://developers.yes24.com/docs/apikey)에 예스24 계정으로 로그인하고, 이용약관에 동의해 API 키를 발급받습니다.
2. `설정 → Korean Book Search YES24 → API 키`에서 발급받은 키를 키체인에 추가한 뒤 고릅니다.

- 키는 Obsidian 키체인에 저장되어 볼트와 함께 동기화되지 않습니다. 볼트를 여러 기기에서 쓰면 기기마다 한 번씩 넣어 주세요.
- 키 하나로 하루 5,000번까지 검색할 수 있습니다.
- 예스24 이용약관에 따라 키는 다른 사람과 같이 쓸 수 없습니다.

### 사용 방법

1. 책 제목으로 노트를 만듭니다. 예: `소년이 온다`
2. 왼쪽 리본의 책 아이콘을 누르거나, 명령 팔레트에서 **책 정보 채우기**를 실행합니다.
3. 목록에서 책을 고릅니다. 입력창에 저자나 출판사를 입력해 목록을 좁힐 수 있습니다. 창을 그냥 닫으면 아무것도 바뀌지 않습니다.
4. 속성이 채워지고 노트 이름이 책 제목으로 바뀝니다. 같은 이름의 노트가 이미 있으면 `데미안 1`처럼 번호가 붙습니다.

> [!WARNING]
> 이미 정보를 채운 노트에서 다시 실행하면 `myRate`, `status`, 날짜, `tags`를 새 값으로 덮어씁니다. 직접 단 태그나 바꿔 둔 평점·상태가 사라집니다.

### 결과 예시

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

`startReadDate`와 `finishReadDate`에는 책 정보를 채운 날의 날짜가 들어갑니다.

### 설정

| 설정 | 설명 |
|---|---|
| API 키 | 키체인에 추가한 예스24 API 키를 고릅니다. |
| 읽기 기록 속성 | `myRate`(0), `status`(읽는 중), `startReadDate`, `finishReadDate`를 넣을지 정합니다. 처음에는 `finishReadDate`만 꺼져 있습니다. |
| 부제목 따로 쓰기 | 켜면 부제목을 `subTitle`에 씁니다. 끄면 `title`과 노트 이름이 `제목 - 부제목`이 됩니다. |
| 고화질 표지 | 더 큰 표지 이미지를 씁니다. 예스24 API 문서에 없는 방식이라 나중에 동작하지 않을 수 있습니다. |
| 직접 추가할 속성 | 책 정보를 채울 때 함께 넣을 키와 값입니다. |

### 이런 메시지가 뜨면

| 메시지 | 해볼 것 |
|---|---|
| 책 제목이 이름인 마크다운 노트를 열고 다시 눌러 주세요 | 마크다운 노트를 열어 둔 상태에서 리본 아이콘을 다시 누르세요. |
| API 키를 찾지 못했습니다 | 설정에서 API 키를 골랐는지 확인하세요. 다른 기기에서 쓰던 볼트라면 이 기기에도 키를 넣어야 합니다. |
| API 키가 올바르지 않습니다 | 개발자센터에서 키를 다시 복사해 키체인에 넣어 주세요. |
| 예스24 API 호출 한도를 넘었습니다 | 잠시 뒤에 다시 해 보세요. 하루 한도를 넘었다면 자정(한국 시간)에 초기화됩니다. |
| 책을 검색하지 못했습니다 | 인터넷 연결을 확인하고 잠시 뒤에 다시 해 보세요. |
| 이 제목으로 찾은 책이 없습니다 | 노트 이름을 책 제목만 남기고 줄여 보세요. 부제목, 저자, 권수를 빼면 찾는 경우가 많습니다. |
| 속성을 쓰지 못했습니다 | 노트 맨 위의 기존 속성(`---` 사이)에 형식이 깨진 곳이 있는지 확인하세요. |
| 책 정보는 채웠지만 노트 이름을 바꾸지 못했습니다 | 정보는 들어갔습니다. 노트 이름만 직접 바꾸세요. |

### 만든 배경

이 플러그인은 알라딘 API로 책 정보를 채우는 [Korean Book Search](https://github.com/lazerfit/korean-book-search)에서 아이디어를 얻어, 예스24 API를 쓰도록 새로 만들었습니다. 원본은 검색 결과의 첫 번째 책을 바로 채우지만, 이 플러그인은 목록에서 판본을 직접 고릅니다. 속성 이름은 원본과 같고, `yes24Link` 속성이 하나 더 생깁니다.

### 데이터 출처와 라이선스

도서 정보는 [예스24 Open API](https://developers.yes24.com)에서 가져오며 [예스24 Open API 이용약관](https://developers.yes24.com/support/terms)을 따릅니다. 이 플러그인은 예스24와 관계없는 개인 프로젝트입니다.

[MIT 라이선스](LICENSE)

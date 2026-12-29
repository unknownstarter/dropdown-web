# dropdown-web

Dropdown 회사 사이트 (https://www.dropdown.xyz). Next.js 로 만들었고, `main` 에 푸시하면 Vercel 이 프로덕션으로 배포한다.

```bash
npm install
npm run dev
```

## Games

게임은 각자 자기 사이트와 저장소를 갖고, 이 사이트는 `www.dropdown.xyz/game/<이름>` 주소로 이어 주기만 한다.
게임 하나는 `games/<이름>.ts` 파일 하나다. 파일 이름이 곧 주소의 `<이름>` 이다.

### 규칙

- **새 게임은 `games/` 에 파일 하나만 추가한다.** 다른 파일은 고치지 않는다
- **자기 게임 파일만 고친다.** 다른 게임의 파일은 건드리지 않는다
- 게임 목록을 모아 둔 파일은 없다. `games/` 폴더의 `.ts` 파일을 자동으로 읽는다. 그래서 `games/` 에는 게임 파일만 둔다

여러 게임 작업이 같은 파일을 동시에 고치다 충돌이 난 적이 있어서 (2026-11-19) 이렇게 나눴다.

### 게임 파일에 적는 것

`games/dear.ts` 를 복사해서 시작하면 된다. 항목의 뜻은 `lib/game.ts` 의 `GameFile` 에 적혀 있다.

| 항목 | 쓰이는 곳 |
|---|---|
| `origin` | 게임 사이트 주소. `/game/<이름>` 과 그 아래 주소가 전부 여기로 넘어간다 |
| `langs` | 언어별 경로. 하나하나가 `/sitemap.xml` 에 실린다 |
| `card` | 홈 화면 제품 목록의 카드 제목, 한 줄 설명, 아이콘 이름 |
| `about` | 홈 화면 What we make 의 게임 설명 두세 문장. 없으면 `llms.summary` 를 쓴다 |
| `footerLabel` | 푸터의 게임 링크 이름 |
| `llms` | `/llms.txt` 의 게임 한 줄. 게임 사이트의 `llms.txt` 링크는 자동으로 붙는다 |
| `order` | 카드, 푸터, `llms.txt` 에서의 순서. 작은 수가 먼저다. 새 게임은 지금 가장 큰 수에 1 을 더한다 |

### 파일 하나로 바뀌는 것

| 결과 | 만드는 코드 |
|---|---|
| `/game/<이름>` 넘김 규칙 | `next.config.ts` |
| `/sitemap.xml` | `app/sitemap.ts` |
| 제품 목록의 게임 카드 | `components/sections/InsideDropdown.tsx` |
| 푸터의 게임 링크 | `components/sections/Footer.tsx` |
| `/llms.txt` | `app/llms.txt/route.ts` |
| `/games` 의 게임 소개 | `app/games/page.tsx` |

### 예외

카드에 새 아이콘을 쓰려면 `lib/game.ts` 의 `GameIconName` 과 `lib/game-icons.tsx` 에 한 줄씩 더한다. 지금 쓸 수 있는 아이콘은 `Sprout`, `Gamepad2` 다.

### 확인

```bash
npm run build
```

빌드가 통과하면 `.next/server/app/sitemap.xml.body` 와 `.next/server/app/llms.txt.body` 에서 결과를 볼 수 있다.

## Journal

게임 이야기와 안내 글은 `/journal` (영어) 과 `/ko/journal` (한국어) 에 있다.
글 한 편은 `journal/<이름>.ts` 파일 하나다. 파일 이름이 곧 주소의 `<이름>` 이고, 두 언어를 한 파일에 적는다.

### 규칙

- **영어와 한국어를 둘 다 쓴다.** 한쪽이 비면 빌드가 실패한다. 내용은 같게 두되 번역투가 되지 않게 따로 쓴다
- **숫자는 스토어에 나가 있는 판의 코드나 자료에서 확인한 것만 적는다.** 설계 문서와 화면 문구는 실제 동작과 다를 때가 있다
- 아직 공개하지 않은 게임과 판, 매출과 지표, 다른 회사의 게임 이름은 적지 않는다
- 날짜 (`date`) 는 실제로 올리는 날이다. 순서는 최근 날짜가 먼저이고, 같은 날이면 `order` 가 작은 글이 먼저다
- 밖의 자료를 근거로 쓴 문장에는 출처 링크를 단다

### 글 파일에 적는 것

`journal/dear-gestures.ts` 를 복사해서 시작하면 된다. 본문은 `lib/post.ts` 의 `Block` 을 차례로 늘어놓은 것이다.

| 항목 | 뜻 |
|---|---|
| `date`, `order` | 올린 날과 같은 날 안의 순서 |
| `game` | `games/` 의 파일 이름. 적으면 글 끝에 내려받기 단추가 붙고 `/games` 의 그 게임 아래에 실린다. 여러 게임 이야기면 뺀다 |
| `title`, `summary`, `cover` | 목록, 검색 결과, 공유 카드에 쓰인다. 표지는 1200x630 |
| `body` | `h2`, `h3`, `p`, `list`, `table` (세 칸까지), `figure`, `strips` (길이에 비례한 띠) |

글 안에서 `[글](주소)` 는 링크, `**굵게**` 는 굵은 글씨가 된다.
그림은 `public/journal/` 에 두고, 실제로 보이는 폭의 두 배 안으로 미리 줄인다. `width` 와 `height` 는 파일의 실제 크기로 적는다.

### 글 하나로 바뀌는 것

첫 화면의 최근 글 셋, `/journal` 과 `/ko/journal` 목록, `/games`, `/sitemap.xml`, `/llms.txt` 가 저절로 바뀐다.

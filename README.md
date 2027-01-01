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

## Wiki

게임 위키는 `/<위키 이름>/docs` 에 있다. 첫 위키는 신의 레지던트 (`/divine-resident/docs`) 다.
쪽 하나는 `wiki/<위키 이름>/` 아래의 `.ts` 파일 하나이고, **폴더가 그대로 주소다.** 폴더의 `index.ts` 가 그 갈래의 첫 쪽이다.

| 파일 | 주소 |
|---|---|
| `wiki/divine-resident/index.ts` | `/divine-resident/docs` |
| `wiki/divine-resident/people/index.ts` | `/divine-resident/docs/people` |
| `wiki/divine-resident/people/oneul.ts` | `/divine-resident/docs/people/oneul` |
| `wiki/divine-resident/patients/ch1/kang-taesu.ts` | `/divine-resident/docs/patients/ch1/kang-taesu` |

### 규칙

- **쪽을 더할 때는 `wiki/<위키 이름>/` 에 파일만 추가한다.** 손으로 고치는 목록 파일은 없다. 그림은 `public/wiki/<위키 이름>/` 에 둔다
- 폴더는 세 단까지 내려간다. 폴더에는 `index.ts` 가 꼭 있어야 한다. 없으면 빌드가 실패한다
- 파일은 `export default { ... } satisfies WikiFile;` 로 끝난다. 항목의 뜻은 `lib/wiki-page.ts` 에 적혀 있다
- 새 위키는 `wiki/` 에 폴더 하나를 더하면 생긴다. 화면 부품 (`components/wiki/`) 은 위키 이름만 받아서 그대로 쓰인다

### 본문에 쓸 수 있는 것

저널의 `Block` (`h2`, `h3`, `p`, `list`, `table`, `figure`, `strips`) 에 더해 아래를 쓴다.

| 블록 | 뜻 |
|---|---|
| `lines` | 대사. `who` 를 비우면 해설이다 |
| `note` | 눈에 띄는 안내 상자 |
| `fold` | 눌러야 열리는 글. 정답과 뒷이야기에 쓴다 |
| `papers` | 참고 논문. `pmid` 로 PubMed 에 잇는다 |
| `children` | 바로 아래 쪽들을 카드로 늘어놓는다 |

- 글 안의 링크는 저널과 같은 `[글](주소)` 이고, 같은 위키의 쪽은 `[강태수](docs:patients/ch1/kang-taesu)` 처럼 적는다. **없는 쪽을 가리키면 빌드가 실패한다**
- `fold` 안의 글은 찾기, 요약, 이 쪽의 차례에 나오지 않고, 검색 엔진이 미리보기로 쓰지 않게 `data-nosnippet` 으로 감싸인다. `summary` 에는 정답을 적지 않는다
- `h2` 와 `h3` 은 오른쪽 "이 쪽의 차례" 에 실린다. 제목 글자가 곧 주소의 `#` 뒤에 붙는 이름이다

### 검색에 쓰는 값

`seoTitle` 은 검색 결과에 나오는 제목, `published` 는 처음 올린 날이다. 첫 쪽의 `game` 은 게임 정보(VideoGame), `faq: true` 는 질문과 답(FAQPage)의 구조화 자료가 된다. `faq` 쪽에서는 `h3` 이 질문이고 바로 아래 글이 답이다.

### 의학 쪽

`medical: true` 인 쪽과 그 아래 쪽은 `lib/wiki.ts` 의 `MEDICAL_PUBLIC` 에 그 위키가 있을 때만 공개된다. 없으면 목차, 주소, 찾기, 사이트맵에서 빠진다. 그 쪽을 가리키는 링크는 글자만 남는다.
의사가 감수하면 `MEDICAL_REVIEWER` 에 이름을 적는다. 그러면 의학 쪽 아래에 나온다. 시안을 볼 때는 전부 보이게 켠다.

```bash
WIKI_DRAFT=1 npm run dev
```

`WIKI_DRAFT=1` 로 만든 빌드는 올리지 않는다.

### 쪽 하나로 바뀌는 것

| 결과 | 만드는 코드 |
|---|---|
| 쪽의 주소, 제목과 설명, 길 표시와 글의 구조화 자료 | `app/[wiki]/docs/[[...path]]/page.tsx`, `lib/wiki.ts` |
| 왼쪽 목차, 길 표시, 이전과 다음, 갈래 카드 | `components/wiki/` |
| 찾기 (`/<위키 이름>/docs/search.json`) | `app/[wiki]/docs/search.json/route.ts` |
| `/sitemap.xml`, `/llms.txt` 의 위키 한 줄 | `app/sitemap.ts`, `app/llms.txt/route.ts` |
| AI 안내 파일 (`/<위키 이름>/docs/llms.txt`, `llms-full.txt`). `fold` 안의 글은 빠진다 | `app/[wiki]/docs/`, `lib/wiki.ts` |
| `/<위키 이름>` 에서 위키로 가는 임시 이동 | `next.config.ts` |

### 화면

위키 구역만 밝은 바탕이다. 색은 `app/globals.css` 의 `--color-wiki-*` 여덟 개이고 다른 화면에서는 쓰지 않는다.
보조 글자색과 링크색은 흰 판 위에서만 대비 4.5배를 넘으므로, 글자는 모두 흰 판 (`bg-wiki-board`) 위에 둔다.
목차와 접는 글은 `<details>` 라서 스크립트가 꺼져도 열린다. 스크립트가 필요한 것은 찾기뿐이다.

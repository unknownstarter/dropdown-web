import type { WikiFile } from "../../lib/wiki-page";

export default {
    order: 0,
    title: "신의 레지던트 위키",
    seoTitle: "신의 레지던트 위키 | 공략, 등장인물, 환자, 참고 논문",
    summary: "환자를 살리는 병원 시뮬레이션 게임 신의 레지던트의 공식 위키입니다. 진료 방법, 병원 생활, 등장인물, 환자, 참고 논문을 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/feature.webp", width: 1024, height: 500, alt: "신의 레지던트의 주인공 오늘과 꼬마 의사 노아" },
    body: [
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/feature.webp", width: 1024, height: 500, alt: "신의 레지던트의 주인공 오늘과 꼬마 의사 노아" },
            ],
        },
        { type: "p", text: "신의 레지던트는 의대를 꼴등으로 졸업한 내과 1년 차가 세계 최고의 의사로 성장하는 모바일 게임입니다. 환자를 살피고 검사해서 병을 알아낸 다음 손으로 직접 치료합니다. 환자를 놓치면 그날 아침으로 돌아가 다시 진료합니다." },
        { type: "note", text: "이야기 뒷부분의 스포일러는 없습니다." },
        { type: "children" },
        { type: "h2", text: "처음 오셨다면" },
        {
            type: "list",
            items: [
                "게임을 처음 켰다면 [첫날 따라 하기](docs:start/first-day)를 보세요",
                "환자를 자주 놓친다면 [단서와 확률](docs:care/clues)을 보세요",
                "비용이 궁금하다면 [어디까지 무료인가요](docs:start/free)를 보세요",
            ],
        },
        { type: "h2", text: "게임 분량" },
        {
            type: "table",
            head: ["항목", "수"],
            rows: [
                ["환자", "100명"],
                ["이야기", "12장, 게임 속 47일"],
                ["정답이 되는 병", "99가지"],
                ["검사", "20가지"],
                ["치료 동작", "19가지"],
                ["이의 있어요!", "24번"],
                ["다른 과에서 오는 전화", "37통"],
                ["음식", "29가지"],
                ["꿈", "12가지"],
                ["상장", "100장"],
                ["회진 노트의 논문", "317편"],
            ],
        },
        { type: "h2", text: "게임 정보" },
        {
            type: "table",
            head: ["항목", "내용"],
            rows: [
                ["장르", "회귀 병원 시뮬레이션"],
                ["기기", "아이폰, 안드로이드"],
                ["언어", "한국어, 영어, 일본어"],
                ["요금", "무료이며 광고가 나옵니다. 광고를 없애는 상품이 하나 있습니다"],
                ["이용 등급", "15세 이상"],
                ["만든 곳", "[드롭다운](https://www.dropdown.xyz)"],
            ],
        },
    ],
    game: {
        name: "신의 레지던트",
        alternateName: ["Divine Resident", "神の研修医"],
        description: "신의 레지던트는 꼴등으로 졸업한 내과 1년 차가 그날 아침으로 되돌아가며 환자를 살리고 세계 최고의 의사로 성장하는 아이폰, 안드로이드용 병원 시뮬레이션 게임입니다.",
        genre: ["병원 시뮬레이션", "의료 어드벤처"],
        platforms: ["iOS", "Android"],
        languages: ["ko", "en", "ja"],
    },
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

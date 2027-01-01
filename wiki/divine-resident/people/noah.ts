import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 2,
    title: "노아",
    summary: "복도에 걸려 있던 심장충격기의 AI입니다. 주인공에게만 꼬마 의사로 보입니다.",
    thumb: { src: "/wiki/divine-resident/people/noah-card.webp", width: 640, height: 400, alt: "노아" },
    info: {
        image: { src: "/wiki/divine-resident/people/noah.webp", width: 640, height: 720, alt: "흰 가운을 입은 꼬마 의사 모습의 노아" },
        rows: [
            { label: "정체", text: "심장충격기의 AI" },
            { label: "있던 곳", text: "병원 복도" },
            { label: "기간", text: "9년" },
            { label: "특기", text: "심전도 읽기" },
            { label: "연습 중", text: "농담" },
        ],
    },
    body: [
        { type: "p", text: "한국대학교병원 복도에 9년 동안 걸려 있던 휴대용 심장충격기입니다. 그동안 한 번도 쓰인 적이 없습니다. 첫날 심장충격기에 머리를 부딪친 주인공에게만 보이고 들립니다." },
        { type: "p", text: "이름은 큰 배를 만든 노아에서 따왔습니다. 한 명도 두고 가지 말라는 뜻입니다." },
        { type: "h2", text: "하는 일" },
        {
            type: "list",
            items: [
                "심전도를 읽습니다",
                "[힌트](docs:care/clues)를 쓰면 지금 필요한 검사를 알려 줍니다",
                "환자를 놓치면 [그날 아침으로](docs:start/rewind) 돌려보냅니다",
            ],
        },
        { type: "p", text: "심전도는 처음부터 알고 있습니다. 다른 지식은 주인공이 공부한 만큼 늘어납니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "노아", text: "처음 뵙겠습니다. 심장충격기 노아입니다" },
                { who: "오늘", text: "꼬마야, 엄마 어디 계셔?" },
                { who: "노아", text: "꼬마가 아닙니다. 휴대용입니다" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "노아", text: "벽에서 9년 살았습니다. 바닥은 처음입니다" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "노아", text: "농담 연습 5번입니다. 콩닥콩닥, 팥닥팥닥" },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

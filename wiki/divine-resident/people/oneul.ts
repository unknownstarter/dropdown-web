import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 1,
    title: "오늘",
    summary: "한국대 의대를 꼴등으로 졸업한 내과 1년 차입니다. 이 게임의 주인공입니다.",
    thumb: { src: "/wiki/divine-resident/people/oneul-card.webp", width: 640, height: 400, alt: "오늘" },
    info: {
        image: { src: "/wiki/divine-resident/people/oneul.webp", width: 640, height: 720, alt: "흰 가운을 입고 청진기를 건 오늘" },
        rows: [
            { label: "나이", text: "27세" },
            { label: "직책", text: "내과 1년 차" },
            { label: "졸업", text: "45회 꼴등" },
            { label: "꿈", text: "이 병원 교수" },
            { label: "가족", text: "아빠, 엄마" },
        ],
    },
    body: [
        { type: "p", text: "성은 오, 이름은 늘입니다. 의대를 꼴등으로 졸업했고 국가고시도 꼴등으로 붙었습니다. 한국대학교병원의 교수가 되고 싶어 합니다." },
        { type: "p", text: "첫날 환자를 놓친 뒤 복도에서 심장충격기에 머리를 부딪칩니다. 그 뒤로 환자를 놓치면 그날 아침으로 돌아갑니다." },
        { type: "h2", text: "성격" },
        { type: "p", text: "덜렁대지만 환자를 쉽게 포기하지 않습니다. 잘 먹고 잘 잡니다. 청록색 볼펜으로 머리를 묶고 다닙니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "고만석", text: "이름이 뭐야" },
                { who: "오늘", text: "오늘이요" },
                { who: "고만석", text: "누가 날짜 물었어! 이름!" },
                { who: "오늘", text: "...그게 이름이에요" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "차도윤", text: "88퍼센트는 뇌경색이었어" },
                { who: "오늘", text: "나머지 12퍼센트도 사람이에요" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "오늘", text: "교수 되면 뭐가 좋냐고? 내 식판만 들면 돼" },
            ],
        },
        { type: "h2", text: "관련 글" },
        {
            type: "list",
            items: [
                "주인공에게만 보이는 [노아](docs:people/noah)",
                "병원 앞에서 분식집을 하는 아빠 [오정석](docs:people/dad)",
                "위험한 처방을 막는 [이의 있어요!](docs:care/objection)",
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

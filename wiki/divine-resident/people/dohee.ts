import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 5,
    title: "신도희",
    summary: "병원을 그만두려다가 주인공을 보고 마음을 바꾼 인턴입니다. 별명은 신도 1번입니다.",
    thumb: { src: "/wiki/divine-resident/people/dohee-card.webp", width: 640, height: 400, alt: "신도희" },
    info: {
        image: { src: "/wiki/divine-resident/people/dohee.webp", width: 640, height: 720, alt: "노란 블라우스에 흰 가운을 입은 신도희" },
        rows: [
            { label: "나이", text: "25세" },
            { label: "직책", text: "인턴" },
            { label: "별명", text: "신도 1번" },
            { label: "짝 능력", text: "요약 수첩" },
            { label: "첫 등장", text: "1장 넷째 날" },
        ],
    },
    body: [
        { type: "p", text: "피 뽑기를 여섯 번 실패하고 병원을 그만두려고 했습니다. 그날 주인공이 멈춘 심장을 살리는 것을 보고 병원에 남습니다." },
        { type: "p", text: "신도희에게는 노아가 보이지 않습니다. 주인공이 노아와 이야기하는 모습을 보고 하늘의 목소리를 듣는다고 믿습니다." },
        { type: "h2", text: "오늘의 말씀" },
        { type: "p", text: "주인공이 하는 말을 수첩에 적고 \"오늘의 말씀\"이라고 부릅니다." },
        {
            type: "table",
            head: ["번호", "내용"],
            rows: [
                ["말씀 1장", "적어 둬야겠네"],
                ["말씀 4장", "사람은 과별로 안 아프다"],
                ["말씀 8장", "조용하면 더 급하다"],
                ["말씀 10장", "숫자 말고 사람을 본다"],
            ],
        },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "신도희", text: "죄송해요... 저 의사 못 하겠어요" },
                { who: "오늘", text: "밥은 먹고 그만두자고요" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "신도희", text: "하늘의 목소리를 들으시는군요!" },
                { who: "노아", text: "하늘이 아니라 벽입니다" },
            ],
        },
        { type: "h2", text: "짝 능력" },
        { type: "p", text: "요약 수첩입니다. 그날 첫 힌트가 무료입니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

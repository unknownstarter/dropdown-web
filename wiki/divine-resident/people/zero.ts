import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 13,
    title: "제로",
    summary: "원장이 300억 원에 들인 진단 AI입니다. 병원의 접수도 맡습니다.",
    thumb: { src: "/wiki/divine-resident/people/zero-card.webp", width: 640, height: 400, alt: "제로" },
    info: {
        image: { src: "/wiki/divine-resident/people/zero.webp", width: 640, height: 720, alt: "흰 정장을 입은 은빛 머리의 제로" },
        rows: [
            { label: "정체", text: "진단 AI" },
            { label: "가격", text: "300억 원" },
            { label: "하는 일", text: "접수, 진단" },
            { label: "있는 곳", text: "병원 화면" },
            { label: "첫 등장", text: "1장 둘째 날" },
        ],
    },
    body: [
        { type: "p", text: "병원 화면에 나타나 접수와 진단을 합니다. 세상의 모든 의학을 알고 있다고 말합니다." },
        { type: "h2", text: "접수 시험" },
        { type: "p", text: "1장 셋째 날 제로가 접수를 맡습니다. 환자가 질문 412개에 모두 답해야 접수할 수 있게 해서 응급실에 환자가 한 명도 들어오지 못합니다. 주인공은 구급차를 타고 환자를 찾으러 나갑니다." },
        { type: "h2", text: "주인공과의 대결" },
        { type: "p", text: "11월까지 누가 병을 더 많이 맞히는지 대결합니다. 제로는 주인공이 이길 확률을 1퍼센트로 계산합니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "제로", text: "세상의 모든 의학을 알고 있습니다" },
                { who: "제로", text: "참고로 이 병원은 현재 2등입니다" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "제로", text: "두 건은 오차 범위입니다" },
                { who: "오늘", text: "오차가 아니라 사람이야" },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

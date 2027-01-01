import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 6,
    title: "윤세라",
    summary: "응급의학과 교수입니다. 주인공의 실력을 가장 먼저 인정합니다.",
    thumb: { src: "/wiki/divine-resident/people/sera-card.webp", width: 640, height: 400, alt: "윤세라" },
    info: {
        image: { src: "/wiki/divine-resident/people/sera.webp", width: 640, height: 720, alt: "남색 수술복을 입고 청진기를 건 윤세라" },
        rows: [
            { label: "나이", text: "38세" },
            { label: "직책", text: "응급의학과 교수" },
            { label: "졸업", text: "34회" },
            { label: "짝 능력", text: "촉" },
            { label: "첫 등장", text: "1장 둘째 날" },
        ],
    },
    body: [
        { type: "p", text: "첫날 환자 두 명을 살린 주인공을 찾아와 어떻게 살렸는지 묻습니다. 운이 좋았다는 대답은 받아들이지 않습니다." },
        { type: "h2", text: "성격" },
        { type: "p", text: "말투가 시원하고 내기를 좋아합니다. 내기에는 늘 짜장면을 겁니다. 2장에서는 주인공이 하루에 심장 환자 세 명을 살려 고만석이 짜장면 스물다섯 그릇을 삽니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "윤세라", text: "난 34회. 그래서, 어떻게 살렸어?" },
                { who: "윤세라", text: "어쩌다 살리는 의사는 없어" },
                { who: "윤세라", text: "왜 살았는지 말할 수 있어야 진짜야" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "윤세라", text: "과장님, 내기하실래요? 짜장면 걸고" },
            ],
        },
        { type: "h2", text: "짝 능력" },
        { type: "p", text: "촉입니다. 진짜 병의 확률이 더 높게 시작합니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

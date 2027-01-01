import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 7,
    title: "고만석",
    summary: "내과 과장입니다. 주인공에게 자주 호통을 칩니다.",
    thumb: { src: "/wiki/divine-resident/people/goman-card.webp", width: 640, height: 400, alt: "고만석" },
    info: {
        image: { src: "/wiki/divine-resident/people/goman.webp", width: 640, height: 720, alt: "금색 넥타이를 매고 흰 가운을 입은 고만석" },
        rows: [
            { label: "나이", text: "51세" },
            { label: "직책", text: "내과 과장" },
            { label: "졸업", text: "21회" },
            { label: "짝 능력", text: "침착" },
            { label: "첫 등장", text: "1장 첫째 날" },
        ],
    },
    body: [
        { type: "p", text: "첫날 로비에서 지각한 주인공에게 이름을 묻습니다. 1년 차가 나서는 것을 싫어합니다." },
        { type: "h2", text: "성격" },
        { type: "p", text: "목소리가 크지만 먹을 것에 약합니다. 윤세라를 무서워합니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "고만석", text: "어디 1년 차가 구급차를 타고 나가!" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "고만석", text: "오늘부터 심장 환자 금지!" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "고만석", text: "윤 교수는... 무서워서 싫어" },
            ],
        },
        { type: "h2", text: "짝 능력" },
        { type: "p", text: "침착입니다. 골든타임이 3분 늘어납니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

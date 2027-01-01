import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 8,
    title: "서강재",
    summary: "외과 교수입니다. 수술 실력이 뛰어나고 말수가 적습니다.",
    thumb: { src: "/wiki/divine-resident/people/seo-card.webp", width: 640, height: 400, alt: "서강재" },
    info: {
        image: { src: "/wiki/divine-resident/people/seo.webp", width: 640, height: 720, alt: "초록색 수술복을 입은 서강재" },
        rows: [
            { label: "나이", text: "48세" },
            { label: "직책", text: "외과 교수" },
            { label: "졸업", text: "24회" },
            { label: "짝 능력", text: "손끝 감각" },
            { label: "첫 등장", text: "1장 둘째 날" },
        ],
    },
    body: [
        { type: "p", text: "말하기 시험에서 0점을 받았을 만큼 말수가 적습니다. 주인공이 병을 찾아낸 환자를 수술한 뒤로 주인공에게 외과로 오라고 권합니다." },
        { type: "h2", text: "성격" },
        { type: "p", text: "미안하면 말 대신 사과를 깎아 줍니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "서강재", text: "누가 잡았어, 이거" },
                { who: "서강재", text: "1년 차치고 쓸 만하네" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "서강재", text: "외과로 와" },
            ],
        },
        { type: "h2", text: "짝 능력" },
        { type: "p", text: "손끝 감각입니다. 치료 판정이 넉넉해집니다. 5장부터 짝으로 고를 수 있습니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

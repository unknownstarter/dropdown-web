import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 9,
    title: "배일등",
    summary: "한국대학교병원 원장입니다. 병원을 전국 1위로 만들고 싶어 합니다.",
    thumb: { src: "/wiki/divine-resident/people/bae-card.webp", width: 640, height: 400, alt: "배일등" },
    info: {
        image: { src: "/wiki/divine-resident/people/bae.webp", width: 640, height: 720, alt: "검은 정장에 붉은 넥타이를 맨 배일등" },
        rows: [
            { label: "나이", text: "58세" },
            { label: "직책", text: "원장" },
            { label: "졸업", text: "14회 2등" },
            { label: "짝 능력", text: "두근두근" },
            { label: "첫 등장", text: "1장 둘째 날" },
        ],
    },
    body: [
        { type: "p", text: "의대를 2등으로 졸업했고 병원도 전국 2위입니다. 1위가 되려고 300억 원짜리 진단 AI [제로](docs:people/zero)를 들였습니다. 고양이를 키우고 있고 이름은 이등이입니다." },
        { type: "h2", text: "섬 파견 대결" },
        { type: "p", text: "11월 전국 병원 평가까지 주인공과 제로가 대결합니다. 주인공이 병을 더 많이 맞히면 병원에 남습니다. 지면 섬으로 파견을 갑니다. 원장이 정한 조건입니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "배일등", text: "더원병원이 또 1등. 우리는 또 2등" },
                { who: "제로", text: "정확한 정보가 제 일입니다. 2등입니다" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "윤세라", text: "그래서 고양이 이름이 이등이예요?" },
                { who: "배일등", text: "그건 애정이야!" },
            ],
        },
        { type: "h2", text: "짝 능력" },
        { type: "p", text: "두근두근입니다. 그날 맥박을 1.5배로 받습니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

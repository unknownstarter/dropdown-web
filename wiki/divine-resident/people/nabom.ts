import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 4,
    title: "나봄",
    summary: "응급실 간호사입니다. 일이 빠르고 영수증을 꼭 챙깁니다.",
    thumb: { src: "/wiki/divine-resident/people/nabom-card.webp", width: 640, height: 400, alt: "나봄" },
    info: {
        image: { src: "/wiki/divine-resident/people/nabom.webp", width: 640, height: 720, alt: "산호색 간호복을 입고 영수증 모음을 든 나봄" },
        rows: [
            { label: "나이", text: "29세" },
            { label: "직책", text: "응급실 간호사" },
            { label: "말버릇", text: "영수증 주세요" },
            { label: "짝 능력", text: "나봄의 준비" },
            { label: "첫 등장", text: "1장 첫째 날" },
        ],
    },
    body: [
        { type: "p", text: "주인공이 말하기 전에 필요한 준비를 해 둡니다. 환자가 들어오면 상태를 가장 먼저 알려 줍니다." },
        { type: "h2", text: "성격" },
        { type: "p", text: "돈 계산이 정확하고 영수증을 모읍니다. 응급실에서 한가하다는 말을 하지 못하게 합니다. 그 말을 하면 환자가 몰려온다고 믿습니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "나봄", text: "저도 있잖아요. 링거는 벌써 달아 놨어요" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "나봄", text: "쉿! 그 말 하면 꼭 몰려온단 말이에요!" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "서강재", text: "1년 차치고 쓸 만하네" },
                { who: "나봄", text: "올해 하신 말씀 중에 제일 길어요!" },
            ],
        },
        { type: "h2", text: "짝 능력" },
        { type: "p", text: "나봄의 준비입니다. 3분이 걸리는 피검사에 시간이 들지 않습니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

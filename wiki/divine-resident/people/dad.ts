import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 14,
    title: "오정석",
    summary: "주인공의 아빠입니다. 병원 건너편에서 분식집 오늘분식을 합니다.",
    thumb: { src: "/wiki/divine-resident/people/dad-card.webp", width: 640, height: 400, alt: "오정석" },
    info: {
        image: { src: "/wiki/divine-resident/people/dad.webp", width: 640, height: 720, alt: "붉은 두건과 앞치마를 두른 오정석" },
        rows: [
            { label: "나이", text: "60세" },
            { label: "직업", text: "오늘분식 사장" },
            { label: "자랑", text: "의사 딸" },
            { label: "짝 능력", text: "배짱" },
            { label: "첫 등장", text: "1장 첫째 날" },
        ],
    },
    body: [
        { type: "p", text: "병원 정문 건너편에서 분식집을 합니다. 가게 이름은 딸의 이름에서 따왔습니다. 딸과 통화하면 밥을 먹었는지부터 묻습니다. 딸이 교수가 되기를 기다립니다." },
        { type: "h2", text: "가족" },
        { type: "p", text: "주인공의 엄마는 남극 기지의 조리장입니다. 사진을 보내면 도착하는 데 사흘이 걸립니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "오정석", text: "딸! 밥 먹었냐?" },
                { who: "오정석", text: "두 명이나? 그럼 계란도 두 개 먹어!" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "오정석", text: "그래서 교수는 언제 되냐?" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "오정석", text: "사흘 걸린대. 펭귄이 들고 가나 봐" },
            ],
        },
        { type: "h2", text: "짝 능력" },
        { type: "p", text: "배짱입니다. 확신이 80%보다 낮아도 준비 시간 없이 치료합니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

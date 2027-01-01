import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 12,
    title: "조원",
    summary: "더원그룹 회장이자 더원병원의 주인입니다. 한국대 졸업생입니다.",
    thumb: { src: "/wiki/divine-resident/people/chair-card.webp", width: 640, height: 400, alt: "조원" },
    info: {
        image: { src: "/wiki/divine-resident/people/chair.webp", width: 640, height: 720, alt: "자주색 정장에 금색 넥타이를 맨 조원" },
        rows: [
            { label: "나이", text: "64세" },
            { label: "직책", text: "더원그룹 회장" },
            { label: "졸업", text: "한국대 경영학과" },
            { label: "말버릇", text: "얼마야?" },
            { label: "첫 등장", text: "3장 넷째 날" },
        ],
    },
    body: [
        { type: "p", text: "더원병원을 운영하면서 모교인 한국대에도 돈을 댑니다. 마음에 드는 것이 있으면 값부터 묻습니다." },
        { type: "h2", text: "손톱 사건" },
        { type: "p", text: "3장에서 한국대학교병원의 잔디를 세우다가 손톱이 깨집니다. 주인공이 반창고를 붙여 주려고 하자 1년 차에게는 손톱도 맡기지 않는다고 합니다. 세계 최고 의사들의 명함 열두 장을 꺼내 스위스에 전화합니다. 스위스 의사는 반창고나 붙이라고 합니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "조원", text: "더원병원은 내 회사고 한국대는 내 청춘이야" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "배일등", text: "저희는 화단이 하나인데요" },
                { who: "조원", text: "그럼 축구장을 지어!" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "조원", text: "그늘은 얼마야?" },
                { who: "오늘", text: "안 파는데요" },
                { who: "조원", text: "그럼 나무를 사. 다 큰 놈으로 열두 그루" },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

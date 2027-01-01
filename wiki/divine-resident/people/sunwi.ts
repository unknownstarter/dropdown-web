import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 10,
    title: "차순위",
    summary: "한국대학교병원 부원장입니다. 승진 심사에서 주인공을 반대합니다.",
    thumb: { src: "/wiki/divine-resident/people/sunwi-card.webp", width: 640, height: 400, alt: "차순위" },
    info: {
        image: { src: "/wiki/divine-resident/people/sunwi.webp", width: 640, height: 720, alt: "보라색 넥타이를 매고 책을 든 차순위" },
        rows: [
            { label: "나이", text: "56세" },
            { label: "직책", text: "부원장" },
            { label: "졸업", text: "16회 수석" },
            { label: "목표", text: "다음 원장" },
            { label: "첫 등장", text: "1장 넷째 날" },
        ],
    },
    body: [
        { type: "p", text: "다음 원장이 되고 싶어 합니다. 존댓말을 쓰지만 대부분 비꼬는 말입니다." },
        { type: "h2", text: "하는 일" },
        { type: "p", text: "주인공을 병원에서 내보내려고 합니다. 2장에서는 어려운 심장 환자를 모두 주인공에게 맡기자고 합니다. [승진 심사](docs:hospital/rank)에서는 주인공이 한 치료를 문제 삼습니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "차순위", text: "오해는 마세요. 걱정이 돼서 그럽니다" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "차순위", text: "꿈은 침대에서 꾸는 겁니다" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "차순위", text: "오해는 마세요. 반대가 아니라 팔이 저린 겁니다" },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

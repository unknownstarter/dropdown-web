import type { WikiFile } from "../../../../lib/wiki-page";

export default {
    order: 1,
    title: "1장 꼴등 의사",
    summary: "첫 출근부터 나흘 동안 만나는 환자 여덟 명입니다.",
    thumb: { src: "/wiki/divine-resident/cards/ch1.webp", width: 640, height: 400, alt: "농구 선수, 배달 기사, 이삿짐 기사" },
    body: [
        { type: "children" },
        { type: "h2", text: "만나는 순서" },
        {
            type: "table",
            head: ["날", "제목", "환자"],
            rows: [
                ["첫째 날", "첫 환자", "강태수, 한지호"],
                ["둘째 날", "닮은 사람", "서유리, 한지석"],
                ["셋째 날", "환자 없는 병원", "문재호, 백명수"],
                ["넷째 날", "신도 1번", "조영식, 최강민"],
            ],
        },
        { type: "p", text: "넷째 날이 끝나면 [승진 심사](docs:hospital/rank)를 받습니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

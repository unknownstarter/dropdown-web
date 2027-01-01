import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 5,
    title: "승진 심사",
    summary: "장이 끝날 때마다 열리는 심사의 진행 방식과 보상을 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/cards/rank.webp", width: 640, height: 400, alt: "부원장 차순위" },
    body: [
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/cuts/board.webp", width: 1080, height: 800, alt: "심사에서 질문하는 부원장 차순위" },
            ],
        },
        { type: "p", text: "장이 끝나면 승진 심사를 받습니다. [차순위](docs:people/sunwi) 부원장은 주인공이 한 치료를 문제 삼습니다. 어느 환자의 이야기인지 고르면 그 환자가 나와서 대답합니다." },
        {
            type: "lines",
            items: [
                { who: "차순위", text: "말이 안 나오는 분께 설탕물을 놓았다지요?" },
                { who: "환자", text: "설탕물 맞고 말이 트였어요. 이젠 말이 너무 많대요" },
            ],
        },
        { type: "h2", text: "통과 조건" },
        { type: "p", text: "1장은 두 문제 가운데 한 문제를 맞히면 통과합니다. 2장부터 11장까지는 세 문제 가운데 두 문제를 맞혀야 합니다. 통과하지 못하면 바로 다시 볼 수 있습니다." },
        { type: "h2", text: "문제 종류" },
        {
            type: "table",
            head: ["종류", "방법", "처음 나오는 장"],
            rows: [
                ["질문", "부원장의 말을 듣고 어느 환자인지 고릅니다", "1장"],
                ["전화", "심사위원에게 가져갈 선물을 고릅니다", "2장"],
                ["논문", "제목을 보고 논문에 넣을 환자를 고릅니다", "4장"],
            ],
        },
        { type: "h2", text: "보상" },
        {
            type: "table",
            head: ["장", "심사", "보상"],
            rows: [
                ["1장", "내보낼까 말까", "내 사물함. 힌트 세 개를 받습니다"],
                ["2장", "학칙 47조 심사", "2년 차 의자. 힌트 두 개를 받습니다"],
                ["3장", "승진 심사", "당직표 연필. 오늘의 짝을 하루에 한 번 다시 뽑습니다"],
                ["4장", "수석 전공의 심사", "치프의 호루라기. 골든타임이 1분 늘어납니다"],
            ],
        },
        { type: "p", text: "5장 이후의 보상은 적지 않았습니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

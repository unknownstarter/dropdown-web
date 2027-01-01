import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 3,
    title: "당직",
    summary: "밤에 온 환자 세 명 가운데 가장 급한 사람을 고릅니다. 다섯 번 고르면 끝납니다.",
    thumb: { src: "/wiki/divine-resident/cards/duty.webp", width: 640, height: 400, alt: "밤 응급실의 나봄" },
    body: [
        { type: "p", text: "환자 두 명을 살리면 홈에서 당직을 할 수 있습니다. 한 번에 환자 세 명이 오고 그중 가장 급한 사람을 고릅니다. 다섯 번 고르면 아침이 됩니다." },
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/cuts/duty.webp", width: 1080, height: 975, alt: "당직 화면. 12세 여아, 49세 남성, 30세 여성의 증상과 맥박, 혈압이 나온다" },
            ],
            caption: "세 명 가운데 가장 급한 사람을 골라 보세요",
        },
        {
            type: "fold",
            label: "정답 보기",
            body: [
                { type: "p", text: "가장 급한 사람은 49세 남성입니다. 등이 찢어지듯 아프면 대동맥이 찢어지고 있을 수 있습니다. 혈압도 182/106으로 높습니다." },
                {
                    type: "list",
                    items: [
                        "12세 여아는 깁스한 손끝이 따뜻하고 손가락이 잘 움직이면 급하지 않습니다",
                        "30세 여성은 천식이 있지만 문장으로 말할 수 있으므로 아직 숨에 여유가 있습니다",
                    ],
                },
            ],
        },
        { type: "h2", text: "규칙" },
        {
            type: "list",
            items: [
                "세 번째부터는 조용하지만 위험한 사람과 많이 아파 보이지만 급하지 않은 사람이 함께 나옵니다",
                "맥박은 하루의 첫 당직에서만 받습니다",
                "중간에 그만둘 수 있습니다",
                "환자는 날마다 바뀝니다",
            ],
        },
        { type: "h2", text: "판단 기준" },
        { type: "p", text: "숨을 쉬는 상태, 맥박과 혈압, 의식을 먼저 확인합니다. 급한 순서는 캐나다 응급환자 분류 기준을 따랐습니다." },
        {
            type: "papers",
            items: [
                { text: "캐나다 응급환자 분류 기준 2016년 개정판", journal: "CJEM", year: "2017", pmid: "28756800" },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

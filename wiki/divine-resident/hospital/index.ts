import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 3,
    title: "병원 생활",
    summary: "당직, 식사, 승진 심사처럼 진료 밖에서 하는 일을 설명합니다.",
    thumb: { src: "/wiki/divine-resident/cards/hospital.webp", width: 640, height: 400, alt: "당직실의 오늘과 신도희" },
    body: [
        { type: "p", text: "게임의 무대는 전국 2위 한국대학교병원입니다. 1위는 차로 20분 거리에 있는 더원병원입니다. 두 병원의 의사는 대부분 한국대 의대 선후배입니다." },
        { type: "children" },
        { type: "h2", text: "두 병원" },
        {
            type: "table",
            head: ["항목", "한국대학교병원", "더원병원"],
            rows: [
                ["전국 순위", "2위", "1위"],
                ["운영", "한국대학교", "더원그룹"],
                ["대표", "[배일등](docs:people/bae) 원장", "[조원](docs:people/chair) 회장"],
                ["주요 인물", "[오늘](docs:people/oneul), [차도윤](docs:people/doyun), [윤세라](docs:people/sera)", "[한수위](docs:people/suwi)"],
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

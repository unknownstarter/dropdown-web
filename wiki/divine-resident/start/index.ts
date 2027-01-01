import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 1,
    title: "시작하기",
    summary: "설치에 필요한 것과 게임의 기본 흐름을 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/cards/start.webp", width: 640, height: 400, alt: "노아를 처음 보고 놀란 주인공 오늘" },
    body: [
        { type: "p", text: "환자가 들어오면 병 후보 네 개가 확률과 함께 나옵니다. 검사를 할 때마다 단서가 쌓이고 확률이 바뀝니다. 병을 고르면 손으로 직접 치료합니다." },
        { type: "p", text: "의학 지식이 없어도 할 수 있습니다. 검사가 끝날 때마다 무엇이 이상한지 글로 알려 줍니다." },
        { type: "children" },
        { type: "h2", text: "필요한 것" },
        {
            type: "table",
            head: ["항목", "내용"],
            rows: [
                ["아이폰", "iOS 15 이상"],
                ["안드로이드", "안드로이드 8 이상"],
                ["로그인", "필요 없습니다"],
                ["인터넷", "광고를 볼 때, 상품을 살 때, 논문 원문을 열 때 필요합니다"],
                ["저장", "휴대전화에 자동으로 저장됩니다"],
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

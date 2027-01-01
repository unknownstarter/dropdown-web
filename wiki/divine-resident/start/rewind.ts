import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 2,
    title: "되돌리기",
    summary: "환자를 놓치면 그날 아침으로 돌아갑니다. 무료이고 횟수 제한이 없습니다.",
    thumb: { src: "/wiki/divine-resident/cards/rewind.webp", width: 640, height: 400, alt: "어두운 복도에서 손을 내미는 노아" },
    body: [
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/cuts/regress.webp", width: 1080, height: 1010, alt: "어두운 복도에서 손을 내미는 노아" },
            ],
        },
        { type: "p", text: "환자를 놓치면 붉은 번개 버튼이 나옵니다. 꾹 누르면 그날 아침으로 돌아갑니다. \"오늘은 퇴근\"을 누르면 홈으로 나가고 나중에 이어서 할 수 있습니다." },
        {
            type: "lines",
            items: [
                { who: "오늘", text: "만약에 또 틀리면?" },
                { who: "노아", text: "제가 아침으로 돌려보내 드립니다" },
                { who: "오늘", text: "몇 번까지?" },
                { who: "노아", text: "살릴 때까지요" },
            ],
        },
        { type: "h2", text: "돌아가도 남는 것" },
        {
            type: "list",
            items: [
                "이미 확인한 단서는 그대로 보입니다",
                "답이 아닌 것으로 밝혀진 병은 지워져 있습니다",
                "그날 먼저 살린 환자는 다시 진료하지 않습니다. 한 명마다 골든타임이 1분 늘어나고 최대 3분까지 늘어납니다",
            ],
        },
        { type: "h2", text: "돌아갔을 때만 할 수 있는 것" },
        { type: "p", text: "같은 사람이 같은 말을 하려고 합니다. 할 말을 먼저 맞히면 시간이 1분 늘어납니다. 틀려도 시간은 줄지 않습니다." },
        { type: "p", text: "2장부터는 한 번 돌아가야 단서가 보이는 환자가 나옵니다. 모두 열한 명입니다." },
        { type: "h2", text: "별을 받는 조건" },
        { type: "p", text: "환자 한 명마다 별을 세 개까지 받습니다." },
        {
            type: "table",
            head: ["별", "조건"],
            rows: [
                ["첫 번째", "환자를 살린다"],
                ["두 번째", "돌아가지 않고 살린다. 돌아가야 단서가 보이는 환자는 한 번까지 괜찮다"],
                ["세 번째", "골든타임을 3분의 1 이상 남긴다"],
            ],
        },
        { type: "p", text: "확신이 50%보다 낮을 때 치료하면 환자를 살려도 별은 하나입니다. 모자란 별은 환자 수첩에서 다시 진료해 받을 수 있습니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

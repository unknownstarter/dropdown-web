import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 5,
    title: "이의 있어요!",
    summary: "선배나 교수가 위험한 처방을 내렸을 때 단서로 막는 기능입니다.",
    thumb: { src: "/wiki/divine-resident/cards/objection.webp", width: 640, height: 400, alt: "처방을 내민 차도윤" },
    body: [
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/cuts/obj.webp", width: 1080, height: 1180, alt: "처방 종이를 든 차도윤과 이유 세 가지" },
            ],
        },
        { type: "p", text: "선배나 교수가 환자에게 위험한 처방을 내릴 때가 있습니다. 그때 주인공이 이의를 제기해 막습니다. 게임 전체에서 24번 나옵니다." },
        { type: "h2", text: "막는 방법" },
        {
            type: "list",
            items: [
                "단서를 세 개 이상 모으면 상대가 처방을 꺼내고 이유 세 가지를 말합니다",
                "이유 세 가지 가운데 틀린 말을 하나 고릅니다",
                "그 말이 틀렸다는 것을 보여 주는 단서를 고릅니다",
                "버튼이 켜지면 누릅니다",
            ],
        },
        { type: "p", text: "말과 단서가 모두 맞으면 처방이 취소됩니다." },
        { type: "h2", text: "틀렸을 때" },
        {
            type: "table",
            head: ["경우", "결과"],
            rows: [
                ["어느 말과도 맞지 않는 단서를 골랐을 때", "1분이 줄어듭니다"],
                ["단서는 맞고 말을 잘못 골랐을 때", "시간이 줄지 않습니다"],
            ],
        },
        { type: "p", text: "이의를 제기하다가 골든타임이 끝나는 일은 없습니다. 마지막 1분은 줄지 않습니다. 처방이 위험한 이유는 회진 노트에서 볼 수 있습니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

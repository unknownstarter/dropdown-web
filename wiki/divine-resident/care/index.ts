import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 2,
    title: "진료 방법",
    summary: "환자가 들어와서 치료가 끝날 때까지의 순서를 설명합니다.",
    thumb: { src: "/wiki/divine-resident/cards/care.webp", width: 640, height: 400, alt: "환자와 그 둘레의 검사 버튼" },
    body: [
        { type: "p", text: "진료는 다섯 단계로 진행합니다." },
        {
            type: "table",
            head: ["단계", "하는 일"],
            rows: [
                ["1. 첫인상", "병 후보 네 개와 확률을 봅니다. 겉모습만 보고 계산한 값입니다"],
                ["2. 검사", "검사를 하면 골든타임이 줄고 단서가 붙습니다. 단서에 따라 확률이 바뀝니다"],
                ["3. 진단", "답이라고 생각하는 병 카드를 누릅니다"],
                ["4. 치료", "주사, 가슴 압박, 수술 같은 치료를 손으로 직접 합니다"],
                ["5. 회진 노트", "환자를 살리면 진단 과정과 참고한 논문을 볼 수 있습니다"],
            ],
        },
        { type: "children" },
        { type: "h2", text: "골든타임" },
        { type: "p", text: "화면 위의 숫자가 남은 시간입니다. 환자에 따라 3분에서 14분입니다. 실제 시간이 아니라 검사 버튼에 적힌 만큼 줄어듭니다. 글을 읽거나 생각하는 동안에는 줄지 않습니다." },
        { type: "h2", text: "환자를 놓치는 경우" },
        {
            type: "list",
            items: [
                "골든타임이 모두 지났을 때",
                "틀린 병을 골라 치료했을 때",
            ],
        },
        { type: "p", text: "환자를 놓치면 [그날 아침으로](docs:start/rewind) 돌아갑니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

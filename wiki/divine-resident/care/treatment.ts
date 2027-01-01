import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 3,
    title: "치료와 손동작",
    summary: "주사, 가슴 압박, 심장충격기 같은 치료를 손으로 하는 방법을 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/cards/treatment.webp", width: 640, height: 400, alt: "약을 채운 주사기" },
    body: [
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/cuts/inject.webp", width: 520, height: 679, alt: "주사기를 채우는 화면" },
                { src: "/wiki/divine-resident/cuts/cpr.webp", width: 520, height: 554, alt: "가슴 압박 화면" },
                { src: "/wiki/divine-resident/cuts/shock.webp", width: 520, height: 515, alt: "심장충격기 패드를 붙이는 화면" },
            ],
            caption: "왼쪽부터 주사, 가슴 압박, 심장충격기입니다",
        },
        { type: "p", text: "병을 고르면 그 병에 맞는 치료를 합니다. 환자 대부분은 한두 가지 치료로 끝납니다. 처음 하는 치료에서는 손 그림이 방법을 보여 줍니다." },
        { type: "h2", text: "주요 치료" },
        {
            type: "table",
            head: ["치료", "방법"],
            rows: [
                ["약 고르기", "처방 가운데 환자에게 맞는 것을 고릅니다"],
                ["주사", "피스톤을 당겨 눈금에 맞춘 다음 길게 눌러 넣습니다"],
                ["수액", "조절기를 밀어 바늘을 초록색 구간에 맞춥니다"],
                ["숨 넣기", "주머니를 초록색 구간까지 짜고, 숨이 다 빠지면 다시 짭니다"],
                ["가슴 압박", "고리가 손에 겹칠 때 누릅니다"],
                ["심장충격기", "패드를 붙이고 충전한 다음, 주변 사람을 떨어지게 하고 충격을 줍니다"],
                ["바늘 넣기", "갈비뼈 사이에 바늘을 넣어 공기를 뺍니다"],
                ["온몸 식히기", "큰 혈관이 지나는 곳에 얼음을 놓습니다"],
                ["피 거르기", "피 속의 나쁜 알갱이만 누릅니다"],
                ["혈관 뚫기", "철사를 막힌 곳까지 끌어 옮깁니다"],
                ["심장 박동기", "전류를 올려 심장이 따라 뛰는 지점을 찾습니다"],
                ["인조혈관", "점선을 따라 자르고, 새 혈관을 끼워 꿰맨 다음 집게를 풉니다"],
            ],
        },
        { type: "p", text: "수술과 혈관 치료는 3D 화면에서 합니다." },
        { type: "h2", text: "치료에 실패했을 때" },
        { type: "p", text: "골든타임이 2분 줄고 같은 치료를 다시 합니다. 골든타임이 모두 지나면 환자를 놓칩니다. 자주 실패한다면 홈의 공부에서 \"손 떨림 보정\"을 올리세요. 치료 판정이 넉넉해집니다." },
        { type: "note", text: "게임에 맞게 단순하게 만든 동작입니다. 실제 응급 처치 방법이 아닙니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 6,
    title: "상장",
    summary: "환자를 살릴 때마다 받는 상장 100장의 종류와 등급을 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/cards/certificates.webp", width: 640, height: 400, alt: "남색 상장" },
    body: [
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/cuts/cert-cream.webp", width: 520, height: 625, alt: "크림색 상장" },
                { src: "/wiki/divine-resident/cuts/cert-white.webp", width: 520, height: 625, alt: "흰색 상장" },
                { src: "/wiki/divine-resident/cuts/cert-navy.webp", width: 520, height: 625, alt: "남색 상장" },
            ],
            caption: "왼쪽부터 보통 환자, 어려운 환자, 가장 어려운 환자의 상장입니다",
        },
        { type: "p", text: "환자를 살리면 병 이름이 영어 필기체로 적힌 상장을 받습니다. 환자마다 한 장씩 모두 100장입니다. 받은 상장은 홈의 상장 벽에 걸립니다." },
        { type: "h2", text: "종이" },
        {
            type: "table",
            head: ["종이", "환자의 난이도"],
            rows: [
                ["크림색", "보통"],
                ["흰색", "어려운 환자 30명"],
                ["남색", "가장 어려운 환자 10명"],
            ],
        },
        { type: "h2", text: "인장" },
        { type: "p", text: "인장은 별의 수에 따라 달라집니다. 별 하나는 동, 둘은 은, 셋은 금입니다. 상장 벽에서 상장을 누르면 그 환자를 다시 진료해 별을 더 받을 수 있습니다." },
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/cuts/wall.webp", width: 1080, height: 960, alt: "상장 벽. 100장 가운데 15장을 모은 상태" },
            ],
        },
        { type: "h2", text: "이름 바꾸기와 공유" },
        { type: "p", text: "상장에는 처음에 Oneul이라고 적혀 있습니다. 연필 버튼을 누르면 원하는 이름으로 바꿀 수 있습니다. 이름은 휴대전화에만 저장됩니다. 공유 버튼을 누르면 상장 그림만 보냅니다." },
        { type: "note", text: "게임 속 병원이 주는 상장입니다. 실제 학교, 병원, 자격증과 관계가 없습니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

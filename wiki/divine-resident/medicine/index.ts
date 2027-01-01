import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 6,
    title: "게임 속 의학",
    summary: "환자의 병과 치료를 만들 때 참고한 자료와 게임에 맞게 바꾼 내용을 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/cards/medicine.webp", width: 640, height: 400, alt: "3D로 만든 심장과 대동맥" },
    body: [
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/cuts/heart.webp", width: 1080, height: 900, alt: "3D로 만든 심장. 대동맥에 자를 자리가 점선으로 그려져 있다" },
            ],
        },
        { type: "p", text: "신의 레지던트의 환자는 의학 학술지에 실린 실제 증례를 바탕으로 만들었습니다. 참고한 논문은 게임의 회진 노트에서 볼 수 있습니다." },
        { type: "children" },
    ],
    medical: true,
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

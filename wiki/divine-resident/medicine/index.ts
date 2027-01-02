import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 6,
    title: "게임 속 의학",
    summary: "게임에 나오는 병 99가지를 분야별로 설명합니다. 환자를 만들 때 참고한 증례와 논문도 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/cards/medicine.webp", width: 640, height: 400, alt: "3D로 만든 심장과 대동맥" },
    body: [
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/cuts/heart.webp", width: 1080, height: 900, alt: "3D로 만든 심장. 대동맥에 자를 자리가 점선으로 그려져 있다" },
            ],
        },
        { type: "p", text: "신의 레지던트의 환자는 의학 학술지에 실린 실제 증례를 바탕으로 만들었습니다. 참고한 논문은 게임의 회진 노트와 이 위키에서 볼 수 있습니다." },
        { type: "p", text: "병 99가지를 열 분야로 나눴습니다. 병마다 원인, 기억할 점, 헷갈리기 쉬운 병, 하면 안 되는 일, 실제 증례와 논문을 적었습니다." },
        { type: "children" },
    ],
    medical: true,
    published: "2026-12-31",
    updated: "2027-01-02",
} satisfies WikiFile;

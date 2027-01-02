import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 23,
    title: "의료 안내",
    summary: "이 게임과 위키는 의료 조언이 아닙니다. 잘못된 내용을 알려 주는 방법도 적었습니다.",
    thumb: { src: "/wiki/divine-resident/cards/about.webp", width: 640, height: 400, alt: "두 손을 허리에 얹은 윤세라" },
    body: [
        { type: "p", text: "신의 레지던트는 지어낸 이야기입니다. 실제 증례와 논문을 참고했지만 게임에 맞게 단순하게 만들었습니다. 이 내용을 보고 스스로 진단하거나 치료하지 마세요. 아프면 병원에 가고 급하면 119에 신고하세요." },
        { type: "h2", text: "잘못된 내용을 찾았다면" },
        { type: "p", text: "환자 이름과 잘못된 부분을 hello@dropdown.xyz 로 보내 주세요. 확인한 뒤 고치겠습니다." },
        { type: "h2", text: "3D 모델" },
        { type: "p", text: "게임에 나오는 심장과 혈관은 BodyParts3D의 인체 모델로 만들었습니다." },
        { type: "p", text: "BodyParts3D, (c) The Database Center for Life Science, [CC Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)" },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

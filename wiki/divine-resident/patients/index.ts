import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 5,
    title: "환자",
    summary: "1장에서 만나는 환자 여덟 명의 증상과 힌트, 정답을 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/cards/patients.webp", width: 640, height: 400, alt: "가수, 택시 기사, 고교 투수" },
    body: [
        { type: "p", text: "게임에 나오는 환자는 모두 100명입니다. 지금은 1장의 여덟 명을 실었습니다." },
        { type: "note", text: "병 이름과 치료법은 \"정답 보기\"를 눌러야 나옵니다. 직접 풀어 보려면 \"힌트\"까지만 읽으세요." },
        { type: "children" },
    ],
    medical: true,
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

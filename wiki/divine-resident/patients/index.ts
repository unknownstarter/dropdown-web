import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 5,
    title: "환자",
    summary: "1장부터 11장까지 환자 89명의 증상과 힌트, 정답을 장별로 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/cards/patients.webp", width: 640, height: 400, alt: "가수, 택시 기사, 고교 투수" },
    body: [
        { type: "p", text: "게임에 나오는 환자는 모두 100명입니다. 여기에는 1장부터 11장까지 89명을 실었습니다." },
        { type: "p", text: "나머지 열한 명은 이야기의 비밀과 결말이 걸려 있어 싣지 않았습니다." },
        { type: "note", text: "병 이름과 치료법은 \"정답 보기\"를 눌러야 나옵니다. 직접 풀어 보려면 \"힌트\"까지만 읽으세요." },
        { type: "children" },
        { type: "p", text: "병을 먼저 알고 싶다면 [게임 속 의학](docs:medicine)에서 분야별로 찾을 수 있습니다." },
    ],
    medical: true,
    published: "2026-12-31",
    updated: "2027-01-02",
} satisfies WikiFile;

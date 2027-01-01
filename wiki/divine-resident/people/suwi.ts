import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 11,
    title: "한수위",
    summary: "전국 1위 더원병원의 최연소 교수입니다. 금색 명함을 나눠 줍니다.",
    thumb: { src: "/wiki/divine-resident/people/suwi-card.webp", width: 640, height: 400, alt: "한수위" },
    info: {
        image: { src: "/wiki/divine-resident/people/suwi.webp", width: 640, height: 720, alt: "금줄이 달린 검은 옷을 입고 금색 명함을 든 한수위" },
        rows: [
            { label: "나이", text: "35세" },
            { label: "직책", text: "더원병원 교수" },
            { label: "졸업", text: "37회 수석" },
            { label: "짝 능력", text: "빠른 손" },
            { label: "첫 등장", text: "3장 셋째 날" },
        ],
    },
    body: [
        { type: "p", text: "한국대 의대를 수석으로 졸업하고 더원병원으로 갔습니다. 3장에서 감사패를 들고 한국대학교병원을 찾아옵니다. 환자를 보내 줘서 고맙다는 뜻입니다." },
        { type: "h2", text: "접수 질문 412개" },
        { type: "p", text: "그날 [제로](docs:people/zero)가 한수위를 환자로 접수합니다. 한수위는 접수 질문 412개를 모두 풉니다. 끝까지 푼 사람은 한수위가 처음입니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "한수위", text: "더원병원 한수위입니다. 제가 한 수 위죠" },
                { who: "한수위", text: "난 37회 수석. 거기는 몇 회?" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "제로", text: "신기록입니다. 결과는 정상입니다" },
                { who: "한수위", text: "제가... 한 수 위죠" },
            ],
        },
        { type: "h2", text: "짝 능력" },
        { type: "p", text: "빠른 손입니다. 모든 검사가 1분 빨라집니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

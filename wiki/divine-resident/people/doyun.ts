import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 3,
    title: "차도윤",
    summary: "한국대 의대를 43회 수석으로 졸업한 내과 2년 차입니다. 주인공의 선배입니다.",
    thumb: { src: "/wiki/divine-resident/people/doyun-card.webp", width: 640, height: 400, alt: "차도윤" },
    info: {
        image: { src: "/wiki/divine-resident/people/doyun.webp", width: 640, height: 720, alt: "안경을 쓰고 흰 가운을 입은 차도윤" },
        rows: [
            { label: "나이", text: "29세" },
            { label: "직책", text: "내과 2년 차" },
            { label: "졸업", text: "43회 수석" },
            { label: "짝 능력", text: "소거법" },
            { label: "첫 등장", text: "1장 첫째 날" },
        ],
    },
    body: [
        { type: "p", text: "확률이 가장 높은 병부터 말합니다. 확률이 낮은 병도 확인하려는 주인공과 자주 부딪칩니다. 위험한 처방을 내려 주인공의 [이의](docs:care/objection)를 듣기도 합니다." },
        { type: "h2", text: "성격" },
        { type: "p", text: "걱정이 되어 찾아와도 지나가다 들렀다고 말합니다. 딸의 졸업식에 가야 하는 환자에게 택시를 불러 주고는 침대가 모자라서 그랬다고 합니다." },
        { type: "h2", text: "주요 대사" },
        {
            type: "lines",
            items: [
                { who: "차도윤", text: "88퍼센트는 뇌경색이었어" },
                { who: "오늘", text: "나머지 12퍼센트도 사람이에요" },
                { who: "차도윤", text: "그러다 88명을 놓쳐" },
            ],
        },
        {
            type: "lines",
            items: [
                { who: "차도윤", text: "...지나가다 들은 거야!" },
            ],
        },
        { type: "h2", text: "짝 능력" },
        { type: "p", text: "소거법입니다. 틀린 병 하나가 지워진 채로 진료를 시작합니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

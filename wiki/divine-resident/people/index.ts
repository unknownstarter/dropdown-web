import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 4,
    title: "등장인물",
    summary: "주인공 오늘과 노아, 한국대학교병원과 더원병원의 주요 인물 14명을 소개합니다.",
    thumb: { src: "/wiki/divine-resident/cards/people.webp", width: 640, height: 400, alt: "나봄, 차도윤, 오늘" },
    body: [
        { type: "children" },
        { type: "h2", text: "졸업 횟수" },
        { type: "p", text: "이 병원 의사들은 처음 만나면 \"몇 회야?\"라고 묻습니다. 한국대 의대를 몇 번째로 졸업했는지 묻는 말입니다." },
        {
            type: "lines",
            items: [
                { who: "윤세라", text: "어제 둘 살린 애가 너야? 몇 회야?" },
                { who: "나봄", text: "여긴 다 한국대라 인사가 '몇 회야'예요" },
            ],
        },
        {
            type: "table",
            head: ["이름", "졸업", "직책"],
            rows: [
                ["배일등", "14회 2등", "원장"],
                ["차순위", "16회 수석", "부원장"],
                ["고만석", "21회", "내과 과장"],
                ["서강재", "24회", "외과 교수"],
                ["윤세라", "34회", "응급의학과 교수"],
                ["한수위", "37회 수석", "더원병원 교수"],
                ["차도윤", "43회 수석", "내과 2년 차"],
                ["오늘", "45회 꼴등", "내과 1년 차"],
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

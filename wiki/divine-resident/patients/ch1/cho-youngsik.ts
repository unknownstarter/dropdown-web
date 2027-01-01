import type { WikiFile } from "../../../../lib/wiki-page";

export default {
    order: 7,
    title: "조영식",
    seoTitle: "조영식 환자 공략",
    summary: "찜질방에서 자다가 깨어나지 않은 이삿짐 기사입니다. 흔들어도 반응이 없습니다.",
    thumb: { src: "/wiki/divine-resident/patients/cho-youngsik-card.webp", width: 640, height: 400, alt: "주황색 찜질복을 입고 머리에 수건을 두른 조영식" },
    info: {
        image: { src: "/wiki/divine-resident/patients/cho-youngsik.webp", width: 640, height: 720, alt: "눈을 감고 축 늘어진 조영식" },
        rows: [
            { label: "나이", text: "39세" },
            { label: "직업", text: "이삿짐 기사" },
            { label: "첫마디", text: "......" },
            { label: "골든타임", text: "6분" },
            { label: "맥박", text: "52회" },
            { label: "산소포화도", text: "78%" },
            { label: "등장", text: "1장 넷째 날" },
        ],
    },
    body: [
        { type: "h2", text: "증상" },
        {
            type: "lines",
            items: [
                { who: "나봄", text: "흔들어도 안 깨요" },
                { who: "차도윤", text: "찜질방이면 열사병이지. 얼음 가져와" },
            ],
        },
        { type: "h2", text: "병 후보" },
        {
            type: "table",
            head: ["병", "처음 확률"],
            rows: [
                ["열사병", "58%"],
                ["일산화탄소 중독", "18%"],
                ["마약성 진통제 중독", "16%"],
                ["뇌출혈", "8%"],
            ],
        },
        { type: "h2", text: "힌트" },
        {
            type: "list",
            items: [
                "체온을 재서 하루 전에 만난 [문재호](docs:patients/ch1/moon-jaeho)와 비교하세요",
                "눈동자의 크기를 확인하세요",
                "살펴보기에서 등까지 확인하세요",
            ],
        },
        {
            type: "fold",
            label: "정답 보기",
            body: [
                { type: "p", text: "**마약성 진통제 중독**입니다. 붙이는 진통제를 여러 장 붙이고 뜨거운 곳에 누워 약이 한꺼번에 흡수됐습니다." },
                { type: "h3", text: "검사 결과" },
                {
                    type: "table",
                    head: ["검사", "결과"],
                    rows: [
                        ["체온", "몸속 온도가 37.4도다"],
                        ["눈 비추기", "눈동자가 바늘구멍처럼 작다"],
                        ["말 걸기", "아내가 대답한다. 허리 수술을 받고 붙이는 진통제를 쓴다"],
                        ["살펴보기", "등에 진통제가 세 장 붙어 있다"],
                        ["손끝 피", "혈당이 정상이다"],
                        ["피검사", "숨을 잘 내쉬지 못해 피가 산성으로 변했다"],
                        ["CT", "뇌에 이상이 없다"],
                        ["환자 카드", "수면제도 함께 먹었다"],
                    ],
                },
                { type: "h3", text: "진단 과정" },
                {
                    type: "list",
                    items: [
                        "찜질방에서 쓰러지면 더위를 먹었다고 생각하기 쉽습니다",
                        "이 환자는 몸속 온도가 37.4도이고 숨을 1분에 네 번만 쉽니다. 눈동자는 바늘구멍처럼 작습니다",
                        "열 때문에 진통제가 빨리 흡수돼 호흡이 약해졌습니다. 환자를 깨우기 전에 숨부터 넣습니다",
                    ],
                },
                { type: "h3", text: "치료" },
                { type: "p", text: "주머니를 짜서 숨을 넣고 등에 붙은 진통제를 뗍니다. 그다음 해독제를 조금씩 넣습니다. 환자가 스스로 숨을 쉴 만큼만 씁니다." },
                { type: "h3", text: "하면 안 되는 일" },
                { type: "p", text: "해독제를 한꺼번에 많이 넣으면 안 됩니다. 금단 증상과 통증이 갑자기 나타날 수 있습니다." },
                { type: "h3", text: "실제 증례" },
                { type: "p", text: "붙이는 진통제를 쓰던 환자가 사우나에서 숨진 채 발견됐습니다. 뜨거운 곳에서 약이 더 많이 흡수된다는 것을 모르고 있었습니다." },
                { type: "h3", text: "참고한 논문" },
                {
                    type: "papers",
                    items: [
                        { text: "붙이는 진통제를 쓰다가 사우나에서 숨진 환자의 증례", journal: "Am J Forensic Med Pathol", year: "2020", pmid: "32740103" },
                        { text: "온열 패드를 대면 약이 흡수되는 양이 두 배를 넘는다", journal: "J Clin Pharmacol", year: "2012", pmid: "21878578" },
                        { text: "해독제는 의식이 아니라 호흡을 되돌리려고 쓴다", journal: "Clin Pharmacokinet", year: "2024", pmid: "38485851" },
                        { text: "해독제를 조금씩 늘려 넣어도 호흡이 돌아왔다. 환자 15명 연구", journal: "J Med Toxicol", year: "2016", pmid: "26289651" },
                    ],
                },
                { type: "note", text: "붙이는 진통제는 처방받은 만큼만 사용하세요. 붙인 채로 찜질방이나 전기장판에 눕지 마세요. 흔들어도 깨지 않는 사람이 있으면 119에 신고하세요." },
            ],
        },
        {
            type: "fold",
            label: "환자를 살린 뒤",
            body: [
                {
                    type: "figure",
                    images: [
                        { src: "/wiki/divine-resident/patients/cho-youngsik-well.webp", width: 640, height: 400, alt: "머리에 수건을 두르고 웃는 조영식" },
                    ],
                },
                {
                    type: "lines",
                    items: [
                        { text: "(당신 진짜! 세 장을 한꺼번에 붙여?)" },
                        { who: "조영식", text: "한 장으론 덜 듣길래..." },
                        { who: "오늘", text: "한 번에 한 장만. 뜨거운 데는 금지예요" },
                    ],
                },
                { type: "p", text: "그 뒤로는 아내가 트럭을 운전합니다. 조영식은 옆자리에서 길을 봅니다." },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

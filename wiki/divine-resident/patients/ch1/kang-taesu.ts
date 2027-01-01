import type { WikiFile } from "../../../../lib/wiki-page";

export default {
    order: 1,
    title: "강태수",
    seoTitle: "강태수 환자 공략",
    summary: "운전하다가 말이 어눌해진 택시 기사입니다. 게임에서 처음 만나는 환자입니다.",
    thumb: { src: "/wiki/divine-resident/patients/kang-taesu-card.webp", width: 640, height: 400, alt: "회색 조끼를 입은 택시 기사 강태수" },
    info: {
        image: { src: "/wiki/divine-resident/patients/kang-taesu.webp", width: 640, height: 720, alt: "얼굴 한쪽에 힘이 빠진 택시 기사 강태수" },
        rows: [
            { label: "나이", text: "57세" },
            { label: "직업", text: "택시 기사" },
            { label: "첫마디", text: "마, 말이... 안 나와" },
            { label: "골든타임", text: "10분" },
            { label: "맥박", text: "112회" },
            { label: "산소포화도", text: "97%" },
            { label: "등장", text: "1장 첫째 날" },
        ],
    },
    body: [
        { type: "h2", text: "증상" },
        {
            type: "lines",
            items: [
                { who: "나봄", text: "도시락도 못 드시고 운전하다 말이 어눌해졌대요" },
                { who: "차도윤", text: "한쪽 얼굴이 처졌네. 뇌경색이야" },
            ],
        },
        { type: "h2", text: "병 후보" },
        {
            type: "table",
            head: ["병", "처음 확률"],
            rows: [
                ["뇌경색", "91%"],
                ["뇌출혈", "6%"],
                ["뇌전증 발작", "2%"],
                ["저혈당", "1%"],
            ],
        },
        { type: "h2", text: "힌트" },
        {
            type: "list",
            items: [
                "첫 번째 진료에서는 선배의 지시대로 뇌 사진부터 찍습니다. 이때는 환자를 살릴 수 없습니다",
                "두 번째 진료에서는 말 걸기부터 하세요. 환자가 하루를 어떻게 보냈는지 알 수 있습니다",
                "소지품에서 손대지 않은 물건을 찾으세요",
            ],
        },
        {
            type: "fold",
            label: "정답 보기",
            body: [
                { type: "p", text: "**저혈당**입니다. 혈당이 너무 낮으면 뇌졸중과 비슷한 증상이 나타날 수 있습니다." },
                { type: "h3", text: "검사 결과" },
                {
                    type: "table",
                    head: ["검사", "결과"],
                    rows: [
                        ["말 걸기", "당뇨약을 먹고 온종일 굶었다"],
                        ["손끝 피", "혈당이 23으로 매우 낮다"],
                        ["소지품", "약은 비었고 도시락은 그대로 있다"],
                        ["CT", "뇌에 이상이 없다"],
                        ["환자 카드", "손이 떨릴 때 사탕을 먹으면 나았다"],
                    ],
                },
                { type: "h3", text: "진단 과정" },
                {
                    type: "list",
                    items: [
                        "한쪽 얼굴이 처지고 말이 어눌하면 뇌졸중을 먼저 의심합니다",
                        "이 환자는 당뇨약을 먹고 온종일 굶었습니다. 저혈당도 한쪽 마비를 일으킬 수 있습니다",
                        "손끝 혈당은 5초, 뇌 사진은 20분이 걸립니다. 빨리 확인하고 바로 치료할 수 있는 병부터 봅니다",
                    ],
                },
                { type: "h3", text: "치료" },
                { type: "p", text: "포도당을 정맥에 주사합니다." },
                { type: "h3", text: "하면 안 되는 일" },
                { type: "p", text: "혈당을 재지 않고 혈전용해제를 쓰면 안 됩니다. 효과는 없고 출혈 위험만 커집니다." },
                { type: "h3", text: "실제 증례" },
                { type: "p", text: "47세 남자가 당뇨약을 먹고 식사를 거른 뒤 몸의 오른쪽이 마비됐습니다. 뇌졸중을 의심했지만 혈당이 37이었습니다. 포도당을 맞고 15분 만에 회복했습니다." },
                { type: "h3", text: "참고한 논문" },
                {
                    type: "papers",
                    items: [
                        { text: "뇌졸중처럼 보인 저혈당 환자의 증례", journal: "Cureus", year: "2025", pmid: "40525022" },
                        { text: "혈전용해제를 쓰기 전에 반드시 해야 하는 피검사는 혈당이다", journal: "Stroke", year: "2019", pmid: "31662037" },
                    ],
                },
                {
                    type: "figure",
                    images: [
                        { src: "/wiki/divine-resident/cuts/note.webp", width: 1080, height: 1492, alt: "저혈당 회진 노트. 진단 과정과 하면 안 되는 일, 실제 증례가 적혀 있다" },
                    ],
                    caption: "게임의 회진 노트입니다",
                },
                { type: "note", text: "갑자기 말이 어눌해지거나 한쪽 얼굴이 처지면 바로 119에 신고하세요." },
            ],
        },
        {
            type: "fold",
            label: "환자를 살린 뒤",
            body: [
                {
                    type: "figure",
                    images: [
                        { src: "/wiki/divine-resident/patients/kang-taesu-well.webp", width: 640, height: 400, alt: "회복한 강태수" },
                    ],
                },
                {
                    type: "lines",
                    items: [
                        { who: "오늘", text: "도시락은 왜 안 드셨어요" },
                        { who: "강태수", text: "아까워서. 딸이 처음 싸 준 거라" },
                    ],
                },
                { type: "p", text: "딸의 등록금을 벌려고 한 바퀴 더 돌다가 쓰러졌다고 합니다. 이야기하는 동안 무전기에서 강태수를 부르는 소리가 납니다." },
                {
                    type: "lines",
                    items: [
                        { text: "(대장님! 대장님 어디 계십니까!)" },
                        { who: "강태수", text: "...친목회예요, 친목회" },
                    ],
                },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

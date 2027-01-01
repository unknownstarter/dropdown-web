import type { WikiFile } from "../../../../lib/wiki-page";

export default {
    order: 5,
    title: "문재호",
    seoTitle: "문재호 환자 공략",
    summary: "비틀거리며 같은 말만 되풀이하는 배달 기사입니다. 술에 취한 것처럼 보입니다.",
    thumb: { src: "/wiki/divine-resident/patients/moon-jaeho-card.webp", width: 640, height: 400, alt: "붉은 조끼를 입고 헬멧을 든 문재호" },
    info: {
        image: { src: "/wiki/divine-resident/patients/moon-jaeho.webp", width: 640, height: 720, alt: "얼굴이 붉게 달아오른 배달 기사 문재호" },
        rows: [
            { label: "나이", text: "28세" },
            { label: "직업", text: "배달 기사" },
            { label: "첫마디", text: "배달... 왔습니다" },
            { label: "골든타임", text: "8분" },
            { label: "맥박", text: "158회" },
            { label: "산소포화도", text: "95%" },
            { label: "등장", text: "1장 셋째 날" },
        ],
    },
    body: [
        { type: "h2", text: "증상" },
        {
            type: "lines",
            items: [
                { who: "나봄", text: "비틀거리면서 같은 말만 해요" },
                { who: "차도윤", text: "대낮부터 술이네. 재우면 깨" },
            ],
        },
        { type: "h2", text: "병 후보" },
        {
            type: "table",
            head: ["병", "처음 확률"],
            rows: [
                ["급성 알코올 중독", "65%"],
                ["열사병", "14%"],
                ["저혈당", "13%"],
                ["뇌경색", "8%"],
            ],
        },
        { type: "h2", text: "힌트" },
        {
            type: "list",
            items: [
                "소지품에 술병이 있는지 확인하세요",
                "체온은 이마와 몸속이 다를 수 있습니다",
                "물을 얼마나 마셨는지 물어보세요",
            ],
        },
        {
            type: "fold",
            label: "정답 보기",
            body: [
                { type: "p", text: "**열사병**입니다. 몸속 온도가 너무 높아져 뇌와 장기가 상하는 병입니다. 술에 취한 사람처럼 말하고 걷기도 합니다." },
                { type: "h3", text: "검사 결과" },
                {
                    type: "table",
                    head: ["검사", "결과"],
                    rows: [
                        ["체온", "이마는 37.4도, 몸속은 41.6도다"],
                        ["말 걸기", "아침부터 예순 집을 돌았고 물은 아침에 다 마셨다"],
                        ["소지품", "빈 물병만 있고 술은 없다"],
                        ["손끝 피", "혈당이 정상이다"],
                        ["눈 비추기", "두 눈동자가 정상이다"],
                        ["피검사", "알코올이 0이고 근육이 손상됐다"],
                        ["CT", "뇌에 이상이 없다"],
                        ["환자 카드", "콧물약을 먹은 뒤 땀이 나지 않았다"],
                    ],
                },
                { type: "h3", text: "진단 과정" },
                {
                    type: "list",
                    items: [
                        "한낮에 비틀거리고 말이 이상하면 술이나 저혈당을 먼저 의심합니다",
                        "이 환자는 알코올이 0이고 혈당도 정상입니다. 이마는 37.4도지만 몸속은 41.6도입니다",
                        "뇌와 근육이 더 상하기 전에 몸을 식혀야 합니다. 다른 검사보다 먼저 합니다",
                    ],
                },
                { type: "h3", text: "치료" },
                { type: "p", text: "얼음과 찬물로 온몸을 식힙니다." },
                { type: "h3", text: "하면 안 되는 일" },
                { type: "p", text: "해열제를 쓰면 안 됩니다. 열사병의 열을 내리지 못하고 간과 콩팥이 상할 수 있습니다." },
                { type: "h3", text: "실제 증례" },
                { type: "p", text: "20세 남자가 더운 날 30분 넘게 축구를 하다가 의식이 흐려졌습니다. 근육이 손상되고 대장으로 가는 피가 부족했습니다. 수액 치료를 받고 회복했습니다." },
                { type: "h3", text: "참고한 논문" },
                {
                    type: "papers",
                    items: [
                        { text: "축구를 하다가 쓰러진 20세 열사병 환자의 증례", journal: "Korean J Gastroenterol", year: "2019", pmid: "31438663" },
                        { text: "얼음물에 담그는 방법이 가장 빠르고 해열제는 피한다", journal: "Crit Care Med", year: "2025", pmid: "39982186" },
                        { text: "이마 체온계는 체온이 높은 주자 17명 가운데 2명만 찾아냈다", journal: "Med Sci Sports Exerc", year: "2008", pmid: "18614958" },
                        { text: "달리기 대회에서 얼음물로 식힌 환자 454명이 모두 살았다", journal: "J Athl Train", year: "2024", pmid: "37655801" },
                    ],
                },
                { type: "note", text: "더운 날 말이 이상하고 비틀거리는 사람이 있으면 119에 신고하세요. 그늘로 옮기고 찬물과 얼음으로 식혀 주세요. 의식이 흐린 사람에게는 물을 먹이지 마세요." },
            ],
        },
        {
            type: "fold",
            label: "환자를 살린 뒤",
            body: [
                {
                    type: "figure",
                    images: [
                        { src: "/wiki/divine-resident/patients/moon-jaeho-well.webp", width: 640, height: 400, alt: "손가락으로 동그라미를 만들어 보이는 문재호" },
                    ],
                },
                { type: "p", text: "배달이 늦어 별점이 떨어질까 걱정합니다. 그때 떡볶이를 주문한 손님에게서 전화가 옵니다." },
                {
                    type: "lines",
                    items: [
                        { who: "문재호", text: "죄송합니다! 제가 지금 병원이라" },
                        { text: "(그래서 전화했어요. 괜찮으세요?)" },
                    ],
                },
                { type: "p", text: "그 뒤로는 물통을 두 개 챙기고 한 시간에 한 번씩 쉽니다." },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

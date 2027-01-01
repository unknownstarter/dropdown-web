import type { WikiFile } from "../../../../lib/wiki-page";

export default {
    order: 2,
    title: "한지호",
    seoTitle: "한지호 환자 공략",
    summary: "덩크를 하고 내려오다가 쓰러진 대학 농구 선수입니다. 숨을 쉬기 어려워합니다.",
    thumb: { src: "/wiki/divine-resident/patients/han-jiho-card.webp", width: 640, height: 400, alt: "농구 유니폼을 입은 한지호" },
    info: {
        image: { src: "/wiki/divine-resident/patients/han-jiho.webp", width: 640, height: 720, alt: "가슴을 움켜쥐고 숨을 쉬지 못하는 농구 선수 한지호" },
        rows: [
            { label: "나이", text: "21세" },
            { label: "직업", text: "대학 농구 선수" },
            { label: "첫마디", text: "숨이... 안 들어와요" },
            { label: "골든타임", text: "9분" },
            { label: "맥박", text: "138회" },
            { label: "산소포화도", text: "84%" },
            { label: "등장", text: "1장 첫째 날" },
        ],
    },
    body: [
        { type: "h2", text: "증상" },
        {
            type: "lines",
            items: [
                { who: "나봄", text: "덩크하고 내려오다 쓰러졌어요" },
                { who: "차도윤", text: "운동하다 숨차면 천식이지" },
            ],
        },
        { type: "h2", text: "병 후보" },
        {
            type: "table",
            head: ["병", "처음 확률"],
            rows: [
                ["천식", "38%"],
                ["긴장성 기흉", "30%"],
                ["공황 발작", "22%"],
                ["폐색전증", "10%"],
            ],
        },
        { type: "h2", text: "힌트" },
        {
            type: "list",
            items: [
                "이 환자부터 검사 순서를 직접 정합니다",
                "엑스레이는 8분이 걸리고 골든타임은 9분입니다",
                "1분이 걸리는 청진과 살펴보기를 먼저 하세요. 왼쪽과 오른쪽을 비교하면 됩니다",
            ],
        },
        {
            type: "fold",
            label: "정답 보기",
            body: [
                { type: "p", text: "**긴장성 기흉**입니다. 폐에서 새어 나온 공기가 가슴 안에 차서 폐와 심장을 누르는 병입니다." },
                { type: "h3", text: "검사 결과" },
                {
                    type: "table",
                    head: ["검사", "결과"],
                    rows: [
                        ["말 걸기", "왼쪽 가슴에서 뚝 소리가 났다"],
                        ["청진", "왼쪽 폐에서 숨소리가 들리지 않는다"],
                        ["살펴보기", "목의 핏줄이 부풀었다"],
                        ["심전도", "맥박이 빠르지만 모양은 정상이다"],
                        ["엑스레이", "왼쪽 폐가 눌리고 심장이 밀렸다"],
                        ["환자 카드", "작년에도 왼쪽 가슴이 결렸다"],
                    ],
                },
                { type: "h3", text: "진단 과정" },
                {
                    type: "list",
                    items: [
                        "운동하다가 숨이 차면 천식이나 공황 발작으로 생각하기 쉽습니다",
                        "이 환자는 한쪽 폐에서만 숨소리가 들리지 않고 목의 핏줄이 부풀었습니다. 가슴에 찬 공기가 심장으로 돌아오는 피를 막고 있습니다",
                        "스스로 숨을 쉬는 환자는 산소가 먼저 떨어지고 혈압은 나중에 떨어집니다. 혈압이 정상이어도 바로 치료합니다",
                    ],
                },
                { type: "h3", text: "치료" },
                { type: "p", text: "갈비뼈 사이에 굵은 바늘을 넣어 공기를 뺍니다. 그다음 가슴에 관을 넣습니다." },
                { type: "h3", text: "하면 안 되는 일" },
                { type: "p", text: "엑스레이를 찍느라 치료를 미루면 안 됩니다. 사진을 찍는 동안 심장이 멎을 수 있습니다." },
                { type: "h3", text: "실제 증례" },
                { type: "p", text: "21세 남자가 갑자기 왼쪽 가슴이 아파 병원에 왔습니다. 혈압과 목의 핏줄은 정상이었습니다. 가슴에 넣을 관을 기다리는 동안 초음파에서 심장이 밀리고 배 속의 큰 정맥이 부푼 것이 보였습니다." },
                { type: "h3", text: "참고한 논문" },
                {
                    type: "papers",
                    items: [
                        { text: "혈압이 정상이던 21세 긴장성 기흉 환자의 증례", journal: "J Emerg Med", year: "2017", pmid: "28342574" },
                        { text: "스스로 숨 쉬는 환자는 산소가 먼저 떨어지고 혈압은 늦게 떨어진다", journal: "Ann Surg", year: "2015", pmid: "25563887" },
                        { text: "바늘을 넣기에 안전한 갈비뼈 사이의 위치", journal: "World J Emerg Surg", year: "2025", pmid: "40383767" },
                    ],
                },
                { type: "note", text: "갑자기 한쪽 가슴이 아프고 숨이 차면 119에 신고하세요." },
            ],
        },
        {
            type: "fold",
            label: "환자를 살린 뒤",
            body: [
                {
                    type: "figure",
                    images: [
                        { src: "/wiki/divine-resident/patients/han-jiho-well.webp", width: 640, height: 400, alt: "웃으며 손을 든 한지호" },
                    ],
                },
                {
                    type: "lines",
                    items: [
                        { who: "한지호", text: "선생님, 저 언제 뛸 수 있어요?" },
                        { who: "오늘", text: "폐가 다시 붙을 때까지는 금지" },
                        { who: "한지호", text: "덩크만요. 딱 한 번만" },
                    ],
                },
                { type: "p", text: "걱정이 많은 형에게 전화를 겁니다. 형은 한지호보다 키가 2센티미터 더 크고 손도 더 깁니다." },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

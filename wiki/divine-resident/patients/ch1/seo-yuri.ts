import type { WikiFile } from "../../../../lib/wiki-page";

export default {
    order: 3,
    title: "서유리",
    seoTitle: "서유리 환자 공략",
    summary: "언니 결혼식에서 축가를 부르기 직전에 쓰러진 신부 들러리입니다.",
    thumb: { src: "/wiki/divine-resident/patients/seo-yuri-card.webp", width: 640, height: 400, alt: "분홍 드레스를 입고 목을 짚은 서유리" },
    info: {
        image: { src: "/wiki/divine-resident/patients/seo-yuri.webp", width: 640, height: 720, alt: "붉어진 얼굴로 목을 감싸 쥔 서유리" },
        rows: [
            { label: "나이", text: "26세" },
            { label: "직업", text: "유치원 선생님" },
            { label: "첫마디", text: "노래... 해야 하는데" },
            { label: "골든타임", text: "7분" },
            { label: "맥박", text: "132회" },
            { label: "산소포화도", text: "88%" },
            { label: "등장", text: "1장 둘째 날" },
        ],
    },
    body: [
        { type: "h2", text: "증상" },
        {
            type: "lines",
            items: [
                { who: "나봄", text: "수백 명 앞에 서기 직전이었대요" },
                { who: "차도윤", text: "떨려서 숨을 너무 많이 쉰 거야" },
            ],
        },
        { type: "h2", text: "병 후보" },
        {
            type: "table",
            head: ["병", "처음 확률"],
            rows: [
                ["공황 발작", "60%"],
                ["아나필락시스", "20%"],
                ["미주신경성 실신", "12%"],
                ["천식", "8%"],
            ],
        },
        { type: "h2", text: "힌트" },
        {
            type: "list",
            items: [
                "[이의 있어요!](docs:care/objection)가 처음 나오는 환자입니다. 선배의 처방을 잘 확인하세요",
                "살펴보기에서 드레스로 가려진 곳까지 확인하세요",
                "결혼식 전에 무엇을 먹었는지 확인하세요",
            ],
        },
        {
            type: "fold",
            label: "정답 보기",
            body: [
                { type: "p", text: "**아나필락시스**입니다. 온몸에 갑자기 나타나는 심한 알레르기 반응입니다." },
                { type: "h3", text: "검사 결과" },
                {
                    type: "table",
                    head: ["검사", "결과"],
                    rows: [
                        ["말 걸기", "입안이 간질거리다가 목이 조였다"],
                        ["살펴보기", "드레스 밑에 두드러기가 있다"],
                        ["청진", "양쪽 폐에서 쌕쌕거리는 소리가 난다"],
                        ["소지품", "결혼식 전에 새우 꼬치를 먹었다"],
                        ["심전도", "맥박이 빠르지만 모양은 정상이다"],
                        ["엑스레이", "폐에 이상이 없다"],
                        ["환자 카드", "어릴 때도 새우를 먹고 부었다"],
                    ],
                },
                { type: "h3", text: "진단 과정" },
                {
                    type: "list",
                    items: [
                        "노래하기 직전에 숨이 막히면 긴장해서 그렇다고 생각하기 쉽습니다",
                        "심한 알레르기 반응이 일어나면 혈관이 늘어나고 기도가 좁아집니다. 두드러기와 쌕쌕거리는 숨소리가 함께 나타납니다",
                        "피부와 호흡에 함께 이상이 생기면 에피네프린을 가장 먼저 주사합니다",
                    ],
                },
                { type: "h3", text: "치료" },
                { type: "p", text: "허벅지 바깥쪽 근육에 에피네프린을 주사합니다. 다리를 올리고 수액을 빠르게 넣습니다." },
                { type: "h3", text: "이의 있어요!" },
                { type: "p", text: "선배는 종이봉투를 입에 대고 숨을 쉬게 하자고 합니다. 숨이 찬 사람에게 종이봉투를 쓰면 산소가 더 부족해집니다. 잘못 사용해서 세 명이 숨졌다는 보고가 있습니다." },
                { type: "h3", text: "하면 안 되는 일" },
                { type: "p", text: "항히스타민제를 먼저 쓰느라 에피네프린 주사를 미루면 안 됩니다." },
                { type: "h3", text: "실제 증례" },
                { type: "p", text: "새우와 바닷가재를 만지기만 해도 두드러기가 나는 여성이 있었습니다. 방금 새우를 먹은 남자친구와 입을 맞춘 직후 아나필락시스가 나타나 응급실에 왔습니다." },
                { type: "h3", text: "참고한 논문" },
                {
                    type: "papers",
                    items: [
                        { text: "입맞춤으로 새우 알레르기가 나타난 환자의 증례", journal: "Mayo Clin Proc", year: "2003", pmid: "12583533" },
                        { text: "가장 먼저 쓰는 약은 근육에 주사하는 에피네프린이다", journal: "World Allergy Organ J", year: "2020", pmid: "33204386" },
                        { text: "팔보다 허벅지에 주사할 때 약의 혈중 농도가 높다", journal: "J Allergy Clin Immunol", year: "2001", pmid: "11692118" },
                        { text: "음식 때문에 생긴 아나필락시스에서 심장이 멎기까지의 중앙값은 30분이다", journal: "Clin Exp Allergy", year: "2000", pmid: "10931122" },
                        { text: "숨이 찬 환자에게 종이봉투를 쓰면 산소가 부족해질 수 있다", journal: "Ann Emerg Med", year: "1989", pmid: "2499228" },
                    ],
                },
                { type: "note", text: "음식을 먹은 뒤 숨이 차고 두드러기가 나면 119에 신고하세요. 처방받은 자가 주사기가 있으면 바로 사용하세요." },
            ],
        },
        {
            type: "fold",
            label: "환자를 살린 뒤",
            body: [
                {
                    type: "figure",
                    images: [
                        { src: "/wiki/divine-resident/patients/seo-yuri-well.webp", width: 640, height: 400, alt: "마이크를 들고 노래하는 서유리" },
                    ],
                },
                { type: "p", text: "결혼식을 망쳤다고 속상해할 때 언니에게서 전화가 옵니다. 언니는 식을 멈추고 기다리고 있습니다." },
                {
                    type: "lines",
                    items: [
                        { text: "(야, 축가 안 들으면 나 입장 안 해)" },
                        { who: "서유리", text: "언니, 나 목소리 다 쉬었어" },
                        { text: "(쉰 목소리로 불러. 그게 더 웃겨)" },
                    ],
                },
                { type: "p", text: "서유리는 응급실 전화기로 축가를 부릅니다. 그 뒤로는 가방에 자가 주사기를 넣고 다닙니다." },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

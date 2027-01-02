import type { WikiFile } from "../../../../lib/wiki-page";

export default {
    order: 3,
    title: "전지우",
    seoTitle: "전지우 환자 공략",
    summary: "9장에서 만나는 어린이부 막내 부원입니다. 환자 카드에는 \"밥을 못 삼키고 침만 흘린다\"라고 적혀 있습니다.",
    thumb: { src: "/wiki/divine-resident/patients/jeon-jiu-card.webp", width: 640, height: 400, alt: "어린이부 막내 부원 전지우" },
    info: {
        image: { src: "/wiki/divine-resident/patients/jeon-jiu.webp", width: 640, height: 720, alt: "진료를 받으러 온 어린이부 막내 부원 전지우" },
        rows: [
            { label: "나이", text: "3세" },
            { label: "직업", text: "어린이부 막내 부원" },
            { label: "첫마디", text: "밥... 안 들어가" },
            { label: "골든타임", text: "9분" },
            { label: "맥박", text: "130회" },
            { label: "산소포화도", text: "97%" },
            { label: "등장", text: "9장 그림으로 말하는 아이" },
        ],
    },
    body: [
        { type: "h2", text: "병원에 온 상황" },
        {
            type: "lines",
            items: [
                { text: "(점심시간에 어린이부 부장이 내 가운을 잡아당겼다)" },
                { who: "이하나", text: "언니, 지우가 이상해. 밥을 안 먹어" },
                { text: "(지우는 침대에 얌전히 앉아 있었다. 울지도 않고)" },
                { who: "아빠", text: "목감기인가 봐요. 죽도 안 넘어간대요" },
                { text: "(지우 아빠는 마술사였다. 빈손에서 동전을 꺼냈다)" },
                { who: "아빠", text: "이러면 꼭 웃는데... 안 웃네" },
            ],
        },
        { type: "h2", text: "다른 사람들의 판단" },
        {
            type: "lines",
            items: [
                { who: "차도윤", text: "목이 부었네. 편도염이야" },
                { who: "아빠", text: "동전이면... 저절로 나오죠?" },
            ],
        },
        { type: "h2", text: "병 후보" },
        {
            type: "table",
            head: ["병", "처음 확률"],
            rows: [
                ["편도염", "80%"],
                ["단추 전지 삼킴", "11%"],
                ["동전 삼킴", "7%"],
                ["크루프", "2%"],
            ],
        },
        { type: "h2", text: "힌트" },
        {
            type: "list",
            items: [
                "병을 가르는 단서는 말 걸기, 소지품, 엑스레이에서 나옵니다",
                "골든타임은 9분인데 검사를 모두 하면 14분이 걸립니다. 먼저 할 검사를 골라야 합니다",
                "처음에 확률이 가장 높은 병은 정답이 아닙니다",
                "환자 카드에서 지난 병력을 꼭 확인하세요",
            ],
        },
        {
            type: "fold",
            label: "정답 보기",
            body: [
                { type: "p", text: "**단추 전지 삼킴**입니다. 걸린 전지의 전류가 식도를 태웁니다." },
                { type: "h3", text: "검사 결과" },
                {
                    type: "table",
                    head: ["검사", "결과"],
                    rows: [
                        ["말 걸기", "동전은 한 개도 안 사라졌다"],
                        ["소지품", "장난감에서 전지만 사라졌다"],
                        ["엑스레이", "동그란 그림자, 테두리가 두 겹"],
                        ["체온", "목은 아픈데 열은 없다"],
                        ["하나 통역", "가슴 한가운데를 자꾸 친다"],
                        ["피검사", "백혈구만 조금 올라 있다"],
                        ["환자 카드", "뚜껑이란 뚜껑은 다 연다"],
                    ],
                },
                { type: "h3", text: "진단 과정" },
                {
                    type: "list",
                    items: [
                        "침을 흘리고 죽도 안 넘어가면 목이 아니라 식도를 봅니다",
                        "전지가 식도에 닿으면 전기가 흘러 살을 녹입니다",
                        "테두리가 두 겹이면 동전이 아닙니다. 두 시간 안에 꺼냅니다",
                        "어린아이가 삼킨 전지 열에 여섯은 물건 뚜껑을 열고 제 손으로 꺼낸 것입니다",
                    ],
                },
                { type: "h3", text: "게임 속 치료" },
                { type: "p", text: "꿀을 먹이며 내시경으로 응급 제거입니다." },
                { type: "h3", text: "하면 안 되는 일" },
                { type: "p", text: "토하게 하면 안 됩니다. 올라오다 숨길로 넘어갑니다." },
                { type: "h3", text: "실제 증례" },
                { type: "p", text: "17개월 아기가 단추 전지를 삼켰습니다. 열도 없고 멀쩡해 보였지만 식도에 걸린 전지는 바로 꺼내야 하는 응급이라 내시경으로 꺼냈습니다." },
                { type: "h3", text: "참고한 논문" },
                {
                    type: "papers",
                    items: [
                        { text: "단추 전지 삼킴 환자의 실제 증례", journal: "J Pediatr Health Care", year: "2022", pmid: "35843853" },
                        { text: "식도에 걸렸으면 두 시간 안에 꺼내고 12시간 안이면 꿀을 준다", journal: "J Pediatr Gastroenterol Nutr", year: "2021", pmid: "33555169" },
                        { text: "꿀은 돌 지난 아이에게만, 내시경을 미루지 않는 선에서", journal: "Front Pediatr", year: "2023", pmid: "37842023" },
                    ],
                },
                { type: "p", text: "[단추 전지 삼킴 설명 더 보기](docs:medicine/child#단추-전지-삼킴)" },
            ],
        },
        {
            type: "fold",
            label: "환자를 살린 뒤",
            body: [
                {
                    type: "lines",
                    items: [
                        { text: "(전지는 까맣게 타 있었다. 1시간 40분, 늦지 않았다)" },
                        { text: "(아빠가 지우 귀 뒤에서 동전을 꺼냈다. 지우가 웃었다)" },
                        { who: "전지우", text: "또!" },
                        { who: "아빠", text: "이건 먹으면 안 돼. 사라지는 거야" },
                        { who: "전지우", text: "반짝반짝 사탕도 맛없어" },
                        { who: "노아", text: "저는 글자만 먹습니다" },
                        { who: "이하나", text: "오빠도 꼭꼭 씹어 먹어" },
                    ],
                },
                { type: "p", text: "뭐든 입 말고 아빠 손에 줍니다. 그러면 사라지니까." },
            ],
        },
    ],
    published: "2027-01-02",
    updated: "2027-01-02",
} satisfies WikiFile;

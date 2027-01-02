import type { WikiFile } from "../../../../lib/wiki-page";

export default {
    order: 5,
    title: "유하늘",
    seoTitle: "유하늘 환자 공략",
    summary: "9장에서 만나는 쌍둥이네 막내입니다. 환자 카드에는 \"울다가 입술이 파래졌다\"라고 적혀 있습니다.",
    thumb: { src: "/wiki/divine-resident/patients/yu-haneul-card.webp", width: 640, height: 400, alt: "쌍둥이네 막내 유하늘" },
    info: {
        image: { src: "/wiki/divine-resident/patients/yu-haneul.webp", width: 640, height: 720, alt: "진료를 받으러 온 쌍둥이네 막내 유하늘" },
        rows: [
            { label: "나이", text: "1세" },
            { label: "직업", text: "쌍둥이네 막내" },
            { label: "첫마디", text: "으아앙... 으..." },
            { label: "골든타임", text: "6분" },
            { label: "맥박", text: "168회" },
            { label: "산소포화도", text: "68%" },
            { label: "등장", text: "9장 사탕인 줄 알고" },
        ],
    },
    body: [
        { type: "h2", text: "병원에 온 상황" },
        {
            type: "lines",
            items: [
                { who: "형", text: "선생님! 하늘이가요!" },
                { who: "아우", text: "또 파래졌어요!" },
                { text: "(똑같이 생긴 남자애 둘이 엄마 손을 끌고 들어왔다)" },
                { text: "(엄마는 선글라스를 두 개 겹쳐 쓰고 있었다)" },
                { who: "형", text: "우리 동생이고요, 이름은 유" },
                { who: "아우", text: "하늘이에요!" },
            ],
        },
        { type: "h2", text: "다른 사람들의 판단" },
        {
            type: "lines",
            items: [
                { who: "엄마", text: "어제 미열이 있었어요. 열 경기죠?" },
                { who: "차도윤", text: "울다 숨 참는 거야. 그치면 돌아와" },
            ],
        },
        { type: "h2", text: "병 후보" },
        {
            type: "table",
            head: ["병", "처음 확률"],
            rows: [
                ["열성 경련", "81%"],
                ["팔로사징", "11%"],
                ["숨 참기 발작", "7%"],
                ["폐렴", "2%"],
            ],
        },
        { type: "h2", text: "힌트" },
        {
            type: "list",
            items: [
                "병을 가르는 단서는 청진, 말 걸기, 소지품, 초음파에서 나옵니다",
                "골든타임은 6분인데 검사를 모두 하면 13분이 걸립니다. 먼저 할 검사를 골라야 합니다",
                "처음에 확률이 가장 높은 병은 정답이 아닙니다",
                "환자 카드에서 지난 병력을 꼭 확인하세요",
            ],
        },
        {
            type: "fold",
            label: "정답 보기",
            body: [
                { type: "p", text: "**팔로사징**입니다. 좁은 폐동맥 탓에 산소 없는 피가 돕니다." },
                { type: "h3", text: "검사 결과" },
                {
                    type: "table",
                    head: ["검사", "결과"],
                    rows: [
                        ["청진", "쉬익 소리가 울 때만 작아진다"],
                        ["말 걸기", "쪼그려 앉으면 색이 돌아온다"],
                        ["소지품", "지난달에만 파란 칸이 아홉 개"],
                        ["초음파", "두 방 사이에 구멍이 나 있다"],
                        ["체온", "이마가 서늘하다. 36.8도"],
                        ["살펴보기", "입술도 혀도 포도색이다"],
                        ["피검사", "피가 진하다. 오래 참은 피다"],
                        ["환자 카드", "아빠 가슴에 수술 자국이 있다"],
                    ],
                },
                { type: "h3", text: "진단 과정" },
                {
                    type: "list",
                    items: [
                        "울다 새파래지고 쪼그려 앉는 아이는 심장을 봅니다",
                        "우심실 나가는 길이 좁아 파란 피가 구멍으로 샙니다",
                        "잡음이 사라지는 게 나빠진 것입니다. 무릎을 가슴에 붙입니다",
                        "부모가 타고난 심장병을 고쳤으면 아이에게도 심장병이 올 확률이 여러 배로 뜁니다",
                    ],
                },
                { type: "h3", text: "게임 속 치료" },
                { type: "p", text: "무릎 가슴 자세와 100% 산소입니다." },
                { type: "h3", text: "하면 안 되는 일" },
                { type: "p", text: "울리면서 검사하면 더 파래집니다. 달래는 것이 치료입니다." },
                { type: "h3", text: "실제 증례" },
                { type: "p", text: "생후 3개월 여아가 숨이 넘어갈 만큼 새파래진 발작으로 실려 왔습니다. 팔로사징이었고, 무릎을 접어 올리고 배 대동맥을 눌러 전신 저항을 올리는 방법까지 써서 살렸습니다." },
                { type: "h3", text: "참고한 논문" },
                {
                    type: "papers",
                    items: [
                        { text: "팔로사징 환자의 실제 증례", journal: "Ann Emerg Med", year: "1995", pmid: "7832359" },
                        { text: "증상이 없으면 생후 3에서 6개월에 완전교정을 한다", journal: "J Thorac Cardiovasc Surg", year: "2023", pmid: "36522807" },
                    ],
                },
                { type: "p", text: "[팔로사징 설명 더 보기](docs:medicine/child#팔로사징)" },
            ],
        },
        {
            type: "fold",
            label: "환자를 살린 뒤",
            body: [
                {
                    type: "lines",
                    items: [
                        { text: "(엄마가 무릎을 가슴에 붙여 안았다. 입술이 분홍이 됐다)" },
                        { who: "유하늘", text: "오빠!" },
                        { who: "형", text: "나 부른 거야" },
                        { who: "아우", text: "나거든!" },
                        { who: "엄마", text: "달력요... 저는 애들이 하늘을 그린 줄 알았어요" },
                        { text: "(파란 칸은 전부 하늘이가 파래진 날이었다)" },
                        { who: "오늘", text: "웬만한 의사 차트보다 나아요" },
                    ],
                },
                { type: "p", text: "달력이 한 달 내내 분홍입니다. 칠은 둘이 반씩 합니다." },
            ],
        },
    ],
    published: "2027-01-02",
    updated: "2027-01-02",
} satisfies WikiFile;

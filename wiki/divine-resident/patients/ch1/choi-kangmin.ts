import type { WikiFile } from "../../../../lib/wiki-page";

export default {
    order: 8,
    title: "최강민",
    seoTitle: "최강민 환자 공략",
    summary: "친구가 던진 야구공에 맞고 쓰러진 고교 투수입니다. 1장에서 골든타임이 가장 짧습니다.",
    thumb: { src: "/wiki/divine-resident/patients/choi-kangmin-card.webp", width: 640, height: 400, alt: "야구 유니폼을 입은 최강민" },
    info: {
        image: { src: "/wiki/divine-resident/patients/choi-kangmin.webp", width: 640, height: 720, alt: "눈을 감은 채 쓰러진 고교 투수 최강민" },
        rows: [
            { label: "나이", text: "17세" },
            { label: "직업", text: "고교 투수" },
            { label: "첫마디", text: "......" },
            { label: "골든타임", text: "5분" },
            { label: "맥박", text: "잡히지 않음" },
            { label: "산소포화도", text: "71%" },
            { label: "등장", text: "1장 넷째 날" },
        ],
    },
    body: [
        { type: "h2", text: "증상" },
        {
            type: "lines",
            items: [
                { text: "(장난이었어요. 진짜 살살 던졌는데)" },
                { text: "(실신이에요. 다리부터 들면 돼요)" },
                { who: "나봄", text: "맥이 안 만져져요! 제가 시간 잴게요!" },
            ],
        },
        { type: "h2", text: "병 후보" },
        {
            type: "table",
            head: ["병", "처음 확률"],
            rows: [
                ["미주신경성 실신", "65%"],
                ["갈비뼈 골절", "20%"],
                ["뇌전증 발작", "11%"],
                ["심장진탕", "4%"],
            ],
        },
        { type: "h2", text: "힌트" },
        {
            type: "list",
            items: [
                "심전도에 1분이 걸립니다. 다른 환자보다 빠릅니다",
                "공을 맞은 자리를 확인하세요",
                "엑스레이는 4분, CT는 6분이 걸립니다. 골든타임이 5분이므로 찍을 시간이 없습니다",
            ],
        },
        {
            type: "fold",
            label: "정답 보기",
            body: [
                { type: "p", text: "**심장진탕**입니다. 심장이 다음 박동을 준비하는 짧은 순간에 가슴을 맞아 심장이 멎는 것입니다. 약한 공에 맞아도 생길 수 있습니다." },
                { type: "h3", text: "검사 결과" },
                {
                    type: "table",
                    head: ["검사", "결과"],
                    rows: [
                        ["심전도", "심장이 떨기만 하고 제대로 뛰지 않는다"],
                        ["살펴보기", "심장 바로 위에 공 자국이 있다"],
                        ["말 걸기", "친구가 대답한다. 공을 맞고 두 걸음 걷다가 쓰러졌다"],
                        ["청진", "심장 소리가 들리지 않는다"],
                        ["엑스레이", "갈비뼈가 정상이다"],
                        ["CT", "뇌에 이상이 없다"],
                        ["환자 카드", "심장이나 머리에 병을 앓은 적이 없다"],
                    ],
                },
                { type: "h3", text: "진단 과정" },
                {
                    type: "list",
                    items: [
                        "가슴에 공을 맞고 쓰러지면 갈비뼈 골절이나 기절로 생각하기 쉽습니다",
                        "이 환자는 심장 바로 위를 맞았고 맥박과 심장 소리가 없습니다",
                        "심전도를 보면 심장이 떨고 있습니다. 사진을 찍지 않고 바로 심장충격기를 씁니다",
                    ],
                },
                { type: "h3", text: "치료" },
                { type: "p", text: "가슴을 누르고 심장충격기로 충격을 줍니다. 충격을 준 다음에는 바로 다시 가슴을 누릅니다." },
                {
                    type: "figure",
                    images: [
                        { src: "/wiki/divine-resident/cuts/cpr.webp", width: 520, height: 554, alt: "두 손을 포개 가슴을 누르는 화면" },
                        { src: "/wiki/divine-resident/cuts/shock.webp", width: 520, height: 515, alt: "심장충격기 패드를 붙일 자리가 점선으로 그려진 화면" },
                    ],
                },
                { type: "h3", text: "하면 안 되는 일" },
                { type: "p", text: "구급차가 올 때까지 지켜보기만 하면 안 됩니다. 바로 가슴을 눌러야 합니다." },
                { type: "h3", text: "실제 증례" },
                { type: "p", text: "야구공에 가슴을 맞은 아이의 심장이 멎었습니다. 곁에 있던 사람이 바로 가슴을 누르고 자동심장충격기를 써서 살렸습니다." },
                { type: "h3", text: "참고한 논문" },
                {
                    type: "papers",
                    items: [
                        { text: "야구공에 맞아 심장이 멎은 아이를 곁에 있던 사람이 살린 증례", journal: "J Pediatr", year: "2005", pmid: "16356450" },
                        { text: "3분 안에 소생술을 시작하면 40%, 3분을 넘기면 5%가 살았다", journal: "Heart Rhythm", year: "2013", pmid: "23107651" },
                        { text: "돼지 실험. 특정한 순간에 맞으면 열 번 가운데 아홉 번 심장이 떨렸다", journal: "N Engl J Med", year: "1998", pmid: "9632447" },
                        { text: "돼지 실험. 1분 안에 충격을 주면 모두 살았고 4분이면 절반이 살았다", journal: "Sports Med", year: "2023", pmid: "37382827" },
                    ],
                },
                { type: "note", text: "쓰러진 사람이 반응이 없고 숨을 제대로 쉬지 않으면 119에 신고하고 바로 가슴을 누르세요. 주변 사람에게 자동심장충격기를 가져와 달라고 하세요." },
            ],
        },
        {
            type: "fold",
            label: "환자를 살린 뒤",
            body: [
                {
                    type: "figure",
                    images: [
                        { src: "/wiki/divine-resident/patients/choi-kangmin-well.webp", width: 640, height: 400, alt: "야구공을 들어 보이는 최강민" },
                    ],
                },
                {
                    type: "lines",
                    items: [
                        { who: "최강민", text: "가슴에 트럭이 지나갔어요" },
                        { who: "오늘", text: "제가 세게 눌러서 그래요. 며칠 아플 거예요" },
                        { text: "(미안해... 진짜 미안해)" },
                        { who: "최강민", text: "너 앞으로 던지지 마. 받기만 해" },
                    ],
                },
                { type: "p", text: "노아가 심장충격기로 처음 충격을 준 환자입니다." },
                {
                    type: "lines",
                    items: [
                        { who: "노아", text: "제 첫 충격이었습니다. 9년 만입니다" },
                    ],
                },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

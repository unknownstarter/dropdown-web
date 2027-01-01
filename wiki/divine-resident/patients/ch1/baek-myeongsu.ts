import type { WikiFile } from "../../../../lib/wiki-page";

export default {
    order: 6,
    title: "백명수",
    seoTitle: "백명수 환자 공략",
    summary: "일어서면 비틀거리고 바닥이 움직인다고 말하는 전직 용접공입니다.",
    thumb: { src: "/wiki/divine-resident/patients/baek-myeongsu-card.webp", width: 640, height: 400, alt: "용접 안경을 목에 건 백명수" },
    info: {
        image: { src: "/wiki/divine-resident/patients/baek-myeongsu.webp", width: 640, height: 720, alt: "용접 안경을 목에 걸고 휘청이는 백명수" },
        rows: [
            { label: "나이", text: "48세" },
            { label: "직업", text: "전직 용접공" },
            { label: "첫마디", text: "바닥이... 움직여요" },
            { label: "골든타임", text: "7분" },
            { label: "맥박", text: "104회" },
            { label: "산소포화도", text: "96%" },
            { label: "등장", text: "1장 셋째 날" },
        ],
    },
    body: [
        { type: "h2", text: "증상" },
        {
            type: "lines",
            items: [
                { who: "나봄", text: "일어서면 배 탄 사람처럼 흔들려요" },
                { who: "차도윤", text: "재우고 해장국 먹이면 끝이야" },
            ],
        },
        { type: "h2", text: "병 후보" },
        {
            type: "table",
            head: ["병", "처음 확률"],
            rows: [
                ["급성 알코올 중독", "70%"],
                ["뇌경색", "15%"],
                ["베르니케 뇌병증", "9%"],
                ["뇌출혈", "5%"],
            ],
        },
        { type: "h2", text: "힌트" },
        {
            type: "list",
            items: [
                "소지품에 있는 수첩의 동그라미가 무엇을 뜻하는지 확인하세요",
                "눈에 불빛을 비추고 눈이 따라오는지 보세요",
                "술 말고 끊긴 것이 더 있는지 물어보세요",
            ],
        },
        {
            type: "fold",
            label: "정답 보기",
            body: [
                { type: "p", text: "**베르니케 뇌병증**입니다. 비타민 B1이 부족해서 생기는 뇌의 병입니다. 눈의 움직임, 걸음, 의식에 이상이 나타납니다." },
                { type: "h3", text: "검사 결과" },
                {
                    type: "table",
                    head: ["검사", "결과"],
                    rows: [
                        ["말 걸기", "술을 끊은 뒤 열흘 동안 밥을 먹지 못했다"],
                        ["눈 비추기", "눈이 불빛을 따라가지 못한다"],
                        ["소지품", "금주 수첩에 동그라미가 열 개 있다"],
                        ["손끝 피", "혈당이 정상이다"],
                        ["피검사", "알코올이 0이고 영양이 부족하다"],
                        ["CT", "뇌에 이상이 없다"],
                        ["환자 카드", "위를 절반 잘라 내는 수술을 받았다"],
                    ],
                },
                { type: "h3", text: "진단 과정" },
                {
                    type: "list",
                    items: [
                        "비틀거리고 말이 흐리면 술에 취했다고 생각하기 쉽습니다",
                        "이 환자는 열흘 전에 술을 끊었고 밥도 먹지 못했습니다. 눈은 불빛을 따라가지 못합니다",
                        "비타민 B1이 없으면 뇌가 당을 에너지로 쓰지 못합니다. 마그네슘이 부족하면 약이 잘 듣지 않으므로 함께 보충합니다",
                    ],
                },
                { type: "h3", text: "치료" },
                { type: "p", text: "비타민 B1을 정맥에 주사합니다. 포도당보다 먼저 넣습니다." },
                { type: "h3", text: "하면 안 되는 일" },
                { type: "p", text: "비타민 B1 없이 포도당만 계속 넣으면 안 됩니다. 몸에 남아 있던 비타민 B1까지 써 버립니다." },
                { type: "h3", text: "실제 증례" },
                { type: "p", text: "42세 남자가 암 치료를 받지 않고 물만 마시며 단식하다가 53일째에 의식을 잃고 병원에 왔습니다. 비타민 B1을 맞고 곧 의식과 호흡이 돌아왔습니다." },
                { type: "h3", text: "참고한 논문" },
                {
                    type: "papers",
                    items: [
                        { text: "물만 마시며 53일 동안 단식한 환자의 증례", journal: "J Emerg Med", year: "2015", pmid: "26104844" },
                        { text: "탄수화물보다 비타민 B1을 먼저 준다", journal: "Eur J Neurol", year: "2010", pmid: "20642790" },
                        { text: "마그네슘이 부족하면 비타민 B1이 잘 듣지 않는다", journal: "J Neurol Neurosurg Psychiatry", year: "1974", pmid: "4420329" },
                        { text: "비타민 B1의 세 가지 용량을 비교했지만 뚜렷한 차이가 없었다", journal: "Alcohol Clin Exp Res", year: "2022", pmid: "35428992" },
                    ],
                },
                { type: "note", text: "며칠 동안 먹지 못한 사람이 비틀거리고 말이 흐려지면 병원에 데려가세요." },
            ],
        },
        {
            type: "fold",
            label: "환자를 살린 뒤",
            body: [
                {
                    type: "figure",
                    images: [
                        { src: "/wiki/divine-resident/patients/baek-myeongsu-well.webp", width: 640, height: 400, alt: "표정이 풀린 백명수" },
                    ],
                },
                {
                    type: "lines",
                    items: [
                        { who: "백명수", text: "딸 졸업식, 열 시인데" },
                        { who: "차도윤", text: "...택시 불러 놨어요. 10분 뒤에 와요" },
                        { who: "오늘", text: "선배가요?" },
                        { who: "차도윤", text: "침대가 모자라서 그래" },
                    ],
                },
                { type: "p", text: "백명수를 태우러 온 택시의 기사는 [강태수](docs:patients/ch1/kang-taesu)입니다. 백명수는 졸업 사진 맨 뒷줄에 서서 활짝 웃습니다." },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

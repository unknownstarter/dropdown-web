import type { WikiFile } from "../../../../lib/wiki-page";

export default {
    order: 4,
    title: "한지석",
    seoTitle: "한지석 환자 공략",
    summary: "동생의 병문안을 왔다가 가슴이 아파 쓰러진 환자입니다.",
    thumb: { src: "/wiki/divine-resident/patients/han-jiseok-card.webp", width: 640, height: 400, alt: "남색 운동복을 입은 한지석" },
    info: {
        image: { src: "/wiki/divine-resident/patients/han-jiseok.webp", width: 640, height: 720, alt: "두 손으로 가슴을 누른 한지석" },
        rows: [
            { label: "나이", text: "34세" },
            { label: "직업", text: "게임 회사 직원" },
            { label: "첫마디", text: "가슴이... 으윽" },
            { label: "골든타임", text: "11분" },
            { label: "맥박", text: "104회" },
            { label: "산소포화도", text: "95%" },
            { label: "등장", text: "1장 둘째 날" },
        ],
    },
    body: [
        { type: "h2", text: "증상" },
        {
            type: "lines",
            items: [
                { who: "나봄", text: "병문안 왔다가 갑자기 쓰러졌어요" },
                { who: "차도윤", text: "심전도 봐. 심근경색 맞네" },
            ],
        },
        { type: "h2", text: "병 후보" },
        {
            type: "table",
            head: ["병", "처음 확률"],
            rows: [
                ["급성 심근경색", "73%"],
                ["심낭염", "11%"],
                ["역류성 식도염", "8%"],
                ["대동맥 박리", "8%"],
            ],
        },
        { type: "h2", text: "힌트" },
        {
            type: "list",
            items: [
                "어제 만난 동생 [한지호](docs:patients/ch1/han-jiho)와 닮은 곳을 찾으세요",
                "혈압은 두 팔에서 모두 재세요",
                "선배가 위험한 처방을 내립니다. 단서를 모아 막으세요",
            ],
        },
        {
            type: "fold",
            label: "정답 보기",
            body: [
                { type: "p", text: "**대동맥 박리**입니다. 대동맥의 안쪽 벽이 찢어지는 병입니다. 찢어진 벽이 심장 혈관의 입구를 막아 심근경색처럼 보였습니다." },
                { type: "h3", text: "검사 결과" },
                {
                    type: "table",
                    head: ["검사", "결과"],
                    rows: [
                        ["말 걸기", "등까지 찢어지듯 아프다"],
                        ["살펴보기", "동생처럼 손가락이 길다"],
                        ["양팔 혈압", "오른팔 혈압이 왼팔보다 54 낮다"],
                        ["청진", "심장에서 나간 피가 되돌아오는 소리가 난다"],
                        ["심전도", "심근경색 모양이다"],
                        ["엑스레이", "가슴 가운데 그림자가 넓다"],
                        ["CT", "대동맥 벽이 찢어졌다"],
                        ["환자 카드", "아버지도 등이 찢어진다고 하다가 마흔에 세상을 떠났다"],
                    ],
                },
                { type: "h3", text: "진단 과정" },
                {
                    type: "list",
                    items: [
                        "가슴이 아프고 심전도가 심근경색 모양이면 심장 혈관이 막혔다고 생각하기 쉽습니다",
                        "이 환자는 등까지 아프고 두 팔의 혈압이 크게 다릅니다. 심장에서 나간 피가 되돌아오는 소리도 들립니다",
                        "대동맥이 찢어졌을 때 나타나는 증상입니다. 피를 묽게 하는 약을 쓰기 전에 CT로 확인합니다",
                    ],
                },
                { type: "h3", text: "치료" },
                { type: "p", text: "약으로 맥박과 혈압을 낮춥니다. 그다음 흉부외과에서 찢어진 대동맥을 인조혈관으로 바꿉니다." },
                {
                    type: "figure",
                    images: [
                        { src: "/wiki/divine-resident/cuts/heart.webp", width: 1080, height: 900, alt: "3D로 만든 심장. 대동맥에 자를 자리가 점선으로 그려져 있다" },
                    ],
                },
                { type: "h3", text: "이의 있어요!" },
                { type: "p", text: "선배는 혈전용해제부터 쓰자고 합니다. 대동맥이 찢어진 환자에게 이 약을 쓰면 큰 출혈이 생길 수 있습니다." },
                { type: "h3", text: "가족 검사" },
                { type: "p", text: "긴 손가락은 마르판 증후군에서 흔히 나타나는 특징입니다. 혈관 벽이 약해지는 유전병이므로 가족도 검사를 받아야 합니다." },
                { type: "h3", text: "실제 증례" },
                { type: "p", text: "28세 남자의 심전도가 심근경색 모양이었습니다. 심장 혈관의 입구에 관이 잘 들어가지 않아 확인해 보니 대동맥이 찢어져 있었습니다. 기흉을 앓은 적이 있는 마르판 증후군 환자였습니다. 수술을 받고 13일 만에 퇴원했습니다." },
                { type: "h3", text: "참고한 논문" },
                {
                    type: "papers",
                    items: [
                        { text: "심근경색으로 보인 마르판 증후군 환자의 대동맥 박리 증례", journal: "World J Clin Cases", year: "2021", pmid: "33585646" },
                        { text: "수술 전에 맥박과 혈압을 먼저 낮춘다", journal: "Intern Emerg Med", year: "2021", pmid: "32358680" },
                        { text: "오른팔 혈압이 20 넘게 낮은 환자는 모두 심장에 가까운 대동맥이 찢어져 있었다", journal: "J Nippon Med Sch", year: "2021", pmid: "33692296" },
                        { text: "심근경색으로 진단해 혈전용해제를 쓴 환자가 숨진 증례", journal: "J Cardiothorac Surg", year: "2011", pmid: "21864356" },
                        { text: "대동맥 박리 환자에게 혈전용해제를 쓰면 큰 출혈이 생길 수 있다", journal: "Am J Cardiol", year: "2007", pmid: "17350381" },
                    ],
                },
                { type: "note", text: "가슴이나 등이 찢어지듯 아프면 119에 신고하세요." },
            ],
        },
        {
            type: "fold",
            label: "환자를 살린 뒤",
            body: [
                {
                    type: "figure",
                    images: [
                        { src: "/wiki/divine-resident/patients/han-jiseok-well.webp", width: 640, height: 400, alt: "웃으며 손가락을 들어 보이는 한지석" },
                    ],
                },
                {
                    type: "lines",
                    items: [
                        { who: "오늘", text: "둘 다 유전자 검사를 받으셔야 해요" },
                        { who: "한지호", text: "그럼 저도 형처럼 쓰러질 뻔했어요?" },
                        { who: "노아", text: "형이 쓰러진 덕분에 동생도 미리 알았습니다" },
                        { who: "한지석", text: "와, 나 태어나서 처음 쓸모 있었네" },
                    ],
                },
                { type: "p", text: "형제는 함께 유전자 검사를 받습니다." },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

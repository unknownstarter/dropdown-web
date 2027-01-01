import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 1,
    title: "첫날 따라 하기",
    summary: "첫 출근부터 두 번째 환자까지 첫날에 하는 일을 순서대로 적었습니다.",
    thumb: { src: "/wiki/divine-resident/cards/first-day.webp", width: 640, height: 400, alt: "노아를 보고 놀란 주인공 오늘" },
    body: [
        { type: "h2", text: "1. 출근" },
        { type: "p", text: "월요일 아침 8시에 시작합니다. 내과 과장 고만석이 지각한 주인공에게 이름을 묻습니다." },
        {
            type: "lines",
            items: [
                { who: "고만석", text: "이름이 뭐야" },
                { who: "오늘", text: "오늘이요" },
                { who: "고만석", text: "누가 날짜 물었어! 이름!" },
                { who: "오늘", text: "...그게 이름이에요" },
            ],
        },
        { type: "p", text: "주인공의 이름은 오늘입니다. 성이 오, 이름이 늘입니다." },
        { type: "h2", text: "2. 첫 환자" },
        { type: "p", text: "말이 어눌해진 택시 기사가 들어옵니다. 선배 차도윤이 뇌 사진부터 찍으라고 합니다. 그대로 하면 환자를 놓칩니다." },
        { type: "note", text: "첫 환자는 누구나 한 번 놓치게 되어 있습니다. 잘못 누른 것이 아닙니다." },
        { type: "p", text: "환자를 놓친 주인공은 복도에서 미끄러져 벽에 걸린 심장충격기에 머리를 부딪칩니다." },
        { type: "h2", text: "3. 다시 그날 아침" },
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/shots/edi.webp", width: 640, height: 1387, alt: "노아가 인사하고 주인공이 놀라는 장면" },
                { src: "/wiki/divine-resident/shots/first.webp", width: 640, height: 1387, alt: "환자 둘레에 검사 버튼이 있고 아래에 병 후보 네 개의 확률이 있는 진료 화면" },
            ],
            caption: "왼쪽은 노아를 처음 만나는 장면입니다. 오른쪽은 진료 화면입니다. 환자 둘레의 버튼이 검사이고 맨 아래 네 칸이 병 후보입니다",
        },
        { type: "p", text: "같은 날 아침 8시로 돌아옵니다. 이때부터 심장충격기 [노아](docs:people/noah)가 보입니다." },
        {
            type: "lines",
            items: [
                { who: "노아", text: "처음 뵙겠습니다. 심장충격기 노아입니다" },
                { who: "오늘", text: "꼬마야, 엄마 어디 계셔?" },
                { who: "노아", text: "꼬마가 아닙니다. 휴대용입니다" },
            ],
        },
        { type: "p", text: "노아는 주인공에게만 보입니다. 진료 중에 막히면 힌트를 줍니다." },
        { type: "h2", text: "4. 첫 환자 다시 진료하기" },
        {
            type: "list",
            items: [
                "말 걸기를 누르고 환자의 대답에서 단서를 고릅니다",
                "소지품을 열고 이상한 물건을 고릅니다",
                "단서가 붙으면 병 카드의 확률이 바뀝니다",
                "답이라고 생각하는 병 카드를 누릅니다",
                "화면의 안내에 따라 치료합니다",
            ],
        },
        { type: "p", text: "시간은 검사할 때만 줄어듭니다. 글을 읽는 동안에는 줄지 않습니다." },
        { type: "h2", text: "5. 두 번째 환자" },
        { type: "p", text: "[한지호](docs:patients/ch1/han-jiho)부터는 검사 순서를 직접 정합니다. 1분짜리 검사부터 하면 시간을 아낄 수 있습니다. 두 명을 살리면 첫날이 끝나고 세계 순위가 나옵니다." },
        {
            type: "lines",
            items: [
                { who: "노아", text: "1,280만 명 중 1,280만 등" },
                { who: "오늘", text: "꼴등이잖아!" },
                { who: "노아", text: "아침까지는요. 오늘 두 명 살리셨습니다" },
                { who: "노아", text: "지금은 922만 등. 358만 명을 제치셨습니다" },
            ],
        },
        { type: "h2", text: "이후에 열리는 기능" },
        {
            type: "table",
            head: ["언제", "기능"],
            rows: [
                ["환자 두 명을 살린 뒤", "[밥](docs:hospital/meals)과 [당직](docs:hospital/duty)"],
                ["둘째 날 아침", "[오늘의 짝](docs:hospital/allies)"],
                ["환자 네 명을 살린 뒤", "[꿀잠](docs:hospital/meals)"],
                ["1장이 끝난 뒤", "[승진 심사](docs:hospital/rank)"],
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

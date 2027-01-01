import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 1,
    title: "하루의 흐름",
    summary: "출근부터 퇴근까지의 순서와 홈에서 할 수 있는 일을 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/cards/day.webp", width: 640, height: 400, alt: "당직실의 오늘과 노아" },
    body: [
        { type: "p", text: "이야기는 게임 속 47일 동안 이어집니다. 하루에 환자가 한 명에서 세 명 나옵니다. 하루를 마치는 데 13분쯤 걸립니다. 환자 한 명을 끝낼 때마다 저장됩니다." },
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/shots/home.webp", width: 640, height: 1387, alt: "홈 화면인 당직실" },
                { src: "/wiki/divine-resident/shots/next.webp", width: 640, height: 1387, alt: "다음 환자의 그림자가 나오는 화면" },
            ],
            caption: "왼쪽은 홈 화면이고 오른쪽은 하루를 마칠 때 나오는 다음 환자입니다",
        },
        { type: "h2", text: "하루의 순서" },
        {
            type: "table",
            head: ["순서", "하는 일"],
            rows: [
                ["1. 출근", "그날의 이야기를 봅니다"],
                ["2. 짝 고르기", "둘째 날부터 명함 세 장 가운데 하나를 골라 [오늘의 짝](docs:hospital/allies)을 정합니다"],
                ["3. 진료", "환자를 차례로 진료합니다"],
                ["4. 퇴근", "세계 순위를 확인하고 맥박을 받습니다. 다음 환자의 그림자가 나옵니다"],
            ],
        },
        { type: "h2", text: "홈에서 하는 일" },
        {
            type: "table",
            head: ["기능", "설명"],
            rows: [
                ["밥상과 베개", "[밥을 먹고 꿀잠을 잡니다](docs:hospital/meals)"],
                ["당직", "[가장 급한 환자를 고릅니다](docs:hospital/duty)"],
                ["전화", "[다른 과에서 온 전화를 받습니다](docs:care/consult)"],
                ["환자 수첩", "살린 환자를 다시 진료해 별을 더 받습니다"],
                ["상장 벽", "[받은 상장](docs:hospital/certificates)을 봅니다"],
                ["공부", "맥박으로 능력을 올립니다"],
            ],
        },
        { type: "h2", text: "맥박과 공부" },
        { type: "p", text: "맥박은 환자를 살리면 받습니다. 밥을 먹거나 당직을 마쳐도 받습니다. 맥박으로 다음 능력을 올릴 수 있습니다." },
        {
            type: "table",
            head: ["공부", "효과"],
            rows: [
                ["노아의 책장", "모을 수 있는 힌트가 세 개에서 다섯 개까지 늘어납니다"],
                ["복습 속도", "힌트가 차는 시간이 45분에서 30분까지 줄어듭니다"],
                ["골든타임", "환자마다 시간이 최대 3분 늘어납니다"],
                ["손 떨림 보정", "치료 판정이 넉넉해집니다"],
                ["심장 공명", "받는 맥박이 늘어납니다"],
            ],
        },
        { type: "p", text: "시간이 모자라면 골든타임을 먼저 올리고, 치료에 자주 실패하면 손 떨림 보정을 먼저 올리는 것이 좋습니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

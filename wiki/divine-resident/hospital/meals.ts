import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 4,
    title: "밥과 꿀잠",
    summary: "홈에서 먹을 수 있는 음식 29가지와 꿈 12가지를 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/cards/meals.webp", width: 640, height: 400, alt: "후라이드 치킨" },
    body: [
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/shots/menu.webp", width: 640, height: 1387, alt: "음식 세 가지 가운데 하나를 고르는 화면" },
                { src: "/wiki/divine-resident/shots/meal.webp", width: 640, height: 1387, alt: "신도희와 후라이드 치킨을 먹는 화면" },
                { src: "/wiki/divine-resident/shots/sleep.webp", width: 640, height: 1387, alt: "숨을 고르며 잠드는 화면" },
            ],
            caption: "왼쪽부터 음식 고르기, 먹기, 잠들기입니다",
        },
        { type: "h2", text: "밥" },
        { type: "p", text: "환자 두 명을 살리면 홈에 밥상이 생깁니다. 음식 세 가지 가운데 하나를 고릅니다. 하루를 마치거나 네 시간이 지나면 다시 먹을 수 있습니다. 처음 먹은 음식은 맛 수첩에 기록되고 맥박을 더 받습니다." },
        { type: "p", text: "음식마다 함께 먹는 사람이 정해져 있습니다." },
        {
            type: "table",
            head: ["음식", "함께 먹는 사람", "처음 나오는 장"],
            rows: [
                ["라면", "노아", "1장"],
                ["컵라면", "차도윤", "1장"],
                ["김밥", "아빠", "1장"],
                ["떡볶이", "아빠", "1장"],
                ["구내식당 밥", "차도윤", "1장"],
                ["커피와 단팥빵", "노아", "1장"],
                ["삼각김밥", "나봄", "2장"],
                ["후라이드 치킨", "신도희", "2장"],
                ["짜장면", "윤세라", "2장"],
                ["도시락", "신도희", "3장"],
            ],
        },
        { type: "p", text: "5장부터 10장 사이에는 잔치국수, 사과, 미역국, 왕돈가스, 제육볶음, 군고구마, 팥빙수가 차례로 나옵니다. 스시 오마카세는 6장, 호텔 뷔페는 8장, 스테이크는 9장에 나옵니다." },
        { type: "p", text: "살린 환자가 가져오는 음식도 있습니다. 회덮밥, 어묵, 배, 산나물 비빔밥, 공룡 주먹밥, 햄버거, 수박, 송이밥, 찐빵입니다." },
        { type: "p", text: "라면을 먹을 때는 이런 대화가 나옵니다." },
        {
            type: "lines",
            items: [
                { who: "오늘", text: "당직실 라면은 못 참지" },
                { who: "노아", text: "나트륨이 하루치에 가깝습니다" },
                { who: "오늘", text: "그런 건 다 먹고 말해 줘" },
                { who: "노아", text: "저장했습니다. 면 먼저, 잔소리 나중" },
            ],
        },
        { type: "h2", text: "꿀잠" },
        { type: "p", text: "환자 네 명을 살리면 홈에 베개가 생깁니다. 노아의 안내에 맞춰 숨을 세 번 고르면 잠듭니다. 박자를 맞추지 못해도 잠들 수 있습니다. 자고 나면 힌트를 하나 받습니다. 여덟 시간이 지나면 다시 잘 수 있습니다." },
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/shots/dream.webp", width: 640, height: 1387, alt: "떡볶이 온천 꿈" },
            ],
        },
        { type: "p", text: "꿈은 12가지입니다. 떡볶이 온천, 펭귄 환자, 우주 당직 같은 꿈이 있습니다. 깨어나면 노아가 잠에 관한 연구를 한 가지 알려 줍니다. 발이 따뜻하면 더 빨리 잠든다는 연구가 그중 하나입니다." },
        {
            type: "papers",
            items: [
                { text: "손발이 따뜻하면 잠이 빨리 든다는 연구", journal: "Nature", year: "1999", pmid: "10485703" },
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

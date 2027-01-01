import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 2,
    title: "오늘의 짝",
    summary: "아침마다 함께 일할 사람을 고릅니다. 사람마다 능력이 다릅니다.",
    thumb: { src: "/wiki/divine-resident/cards/allies.webp", width: 640, height: 400, alt: "윤세라의 명함" },
    body: [
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/cuts/ally.webp", width: 1080, height: 1120, alt: "윤세라와 나봄의 명함" },
            ],
        },
        { type: "p", text: "둘째 날부터 아침마다 명함 세 장이 나옵니다. 한 명을 고르면 그날 하루 그 사람의 능력을 쓸 수 있습니다. 광고를 보면 한 명을 더 고를 수 있습니다." },
        { type: "h2", text: "짝의 능력" },
        {
            type: "table",
            head: ["이름", "능력", "처음 나오는 장"],
            rows: [
                ["[윤세라](docs:people/sera)", "촉. 진짜 병의 확률이 더 높게 시작합니다", "1장"],
                ["[나봄](docs:people/nabom)", "나봄의 준비. 피검사에 시간이 들지 않습니다", "1장"],
                ["[차도윤](docs:people/doyun)", "소거법. 틀린 병 하나가 지워진 채로 시작합니다", "1장"],
                ["[고만석](docs:people/goman)", "침착. 골든타임이 3분 늘어납니다", "1장"],
                ["[신도희](docs:people/dohee)", "요약 수첩. 그날 첫 힌트가 무료입니다", "2장"],
                ["[배일등](docs:people/bae)", "두근두근. 맥박을 1.5배로 받습니다", "2장"],
                ["[오정석](docs:people/dad)", "배짱. 확신이 낮아도 바로 치료합니다", "3장"],
                ["[한수위](docs:people/suwi)", "빠른 손. 모든 검사가 1분 빨라집니다", "3장"],
                ["[서강재](docs:people/seo)", "손끝 감각. 치료 판정이 넉넉해집니다", "5장"],
            ],
        },
        { type: "h2", text: "추천" },
        {
            type: "list",
            items: [
                "병을 고르기 어려우면 윤세라나 차도윤을 고르세요",
                "시간이 모자라면 고만석이나 한수위를 고르세요",
                "치료에 자주 실패하면 서강재를 고르세요",
            ],
        },
        { type: "h2", text: "기연" },
        { type: "p", text: "살린 환자 가운데 13명은 떠난 자리에 단서를 남깁니다. \"무전기가 '대장님' 하고 불렀다\" 같은 글입니다. 며칠 뒤 그 환자가 다시 찾아와 정체를 밝히고, 그날부터 오늘의 짝으로 고를 수 있습니다." },
        { type: "p", text: "문을 열기 전에 누구인지 맞혀 볼 수 있습니다. 틀려도 문은 열립니다. 누구인지는 이 위키에 적지 않았습니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

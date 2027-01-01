import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 1,
    title: "단서와 확률",
    summary: "병 후보의 확률이 바뀌는 방식과 치료를 시작하는 때를 설명합니다.",
    thumb: { src: "/wiki/divine-resident/cards/clues.webp", width: 640, height: 400, alt: "환자 카드의 네 칸" },
    body: [
        {
            type: "figure",
            images: [
                { src: "/wiki/divine-resident/shots/first.webp", width: 640, height: 1387, alt: "배달 기사 환자의 진료 화면. 급성 알코올 중독의 확률이 65%로 나온다" },
                { src: "/wiki/divine-resident/shots/past.webp", width: 640, height: 1387, alt: "같은 환자의 환자 카드. 앓던 병, 먹는 약, 생활, 최근 일을 물을 수 있다" },
            ],
            caption: "왼쪽은 환자가 막 들어왔을 때의 확률입니다. 오른쪽은 같은 환자의 환자 카드입니다",
        },
        { type: "h2", text: "확률" },
        { type: "p", text: "처음 나오는 확률은 겉모습만 보고 계산한 값입니다. 검사를 하기 전이므로 틀릴 수 있습니다. 단서가 붙을 때마다 확률이 바뀝니다. 단서에 맞는 병은 오르고 맞지 않는 병은 내려갑니다." },
        { type: "h2", text: "치료를 시작하는 때" },
        { type: "p", text: "고른 병의 확률을 확신이라고 합니다. 확신이 80% 이상이면 바로 치료합니다. 80%보다 낮으면 준비 시간이 듭니다." },
        {
            type: "table",
            head: ["확신", "준비 시간"],
            rows: [
                ["80% 이상", "없음"],
                ["60%", "1분"],
                ["40%", "2분"],
                ["20%", "3분"],
            ],
        },
        { type: "h2", text: "환자 카드" },
        { type: "p", text: "앓던 병, 먹는 약, 가족, 하는 일, 생활, 최근 일 가운데 네 칸이 나옵니다. 그중 한 칸에 단서가 있습니다. 한 번 물을 때마다 1분이 듭니다. 두 번 틀리면 맞는 칸이 빛납니다." },
        { type: "h2", text: "힌트" },
        { type: "p", text: "금색 버튼을 누르면 노아가 지금 필요한 검사를 알려 줍니다. 병 이름은 알려 주지 않습니다. 힌트는 세 개로 시작하고 45분마다 하나씩 찹니다. 홈에서 맥박과 바꾸거나 광고를 보고 받을 수도 있습니다." },
        { type: "h2", text: "요령" },
        {
            type: "list",
            items: [
                "살펴보기, 소지품, 체온처럼 1분짜리 검사부터 합니다",
                "검사 결과가 정상이어도 단서가 됩니다. 틀린 병의 확률이 내려갑니다",
                "환자가 하는 일과 쓰러진 장소를 확인합니다",
            ],
        },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

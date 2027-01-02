import type { WikiFile } from "../../../lib/wiki-page";

export default {
    order: 22,
    title: "논문 317편",
    summary: "회진 노트에 실린 논문의 발표 시기와 학술지를 정리했습니다.",
    thumb: { src: "/wiki/divine-resident/cards/papers.webp", width: 640, height: 400, alt: "책을 펼쳐 든 노아" },
    body: [
        { type: "p", text: "환자를 살리면 회진 노트가 열립니다. 진단 과정, 하면 안 되는 일, 실제 증례, 참고한 논문이 적혀 있습니다. \"논문 보기\"를 누르면 PubMed에서 그 논문이 열립니다." },
        { type: "p", text: "회진 노트에 실린 논문은 모두 317편입니다. PubMed에서 실제로 있는 논문인지, 철회되지 않았는지 한 편씩 확인했습니다." },
        { type: "h2", text: "발표 시기" },
        {
            type: "table",
            head: ["시기", "편수"],
            rows: [
                ["2020년 이후", "153편"],
                ["2015년부터 2019년", "65편"],
                ["2000년부터 2014년", "79편"],
                ["1999년 이전", "20편"],
            ],
        },
        { type: "p", text: "가장 오래된 논문은 1974년에 나왔습니다." },
        { type: "h2", text: "학술지" },
        { type: "p", text: "학술지는 모두 212종입니다. 많이 실린 순서는 다음과 같습니다." },
        {
            type: "table",
            head: ["학술지", "편수"],
            rows: [
                ["Cureus", "20편"],
                ["N Engl J Med", "13편"],
                ["World J Emerg Surg", "6편"],
                ["J Emerg Med", "5편"],
                ["Lancet", "5편"],
                ["Am J Emerg Med", "4편"],
            ],
        },
        { type: "h2", text: "회진 노트 밖에서 참고한 자료" },
        { type: "p", text: "[이의 있어요!](docs:care/objection), [걸려 오는 전화](docs:care/consult), [당직](docs:hospital/duty), [꿀잠](docs:hospital/meals)을 만들 때도 의학 자료와 연구를 참고했습니다. 이 자료는 317편에 넣지 않았습니다." },
    ],
    published: "2026-12-31",
    updated: "2026-12-31",
} satisfies WikiFile;

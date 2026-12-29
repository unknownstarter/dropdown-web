import type { PostFile, PostImage, PostLang } from "../lib/post";

const cover = { src: "/journal/dear-gestures.jpg", width: 1200, height: 630 };

function screens(lang: PostLang, rain: string, wind: string, night: string): PostImage[] {
    return [
        { src: `/journal/dear-rain-${lang}.webp`, width: 405, height: 680, alt: rain },
        { src: `/journal/dear-wind-${lang}.webp`, width: 405, height: 680, alt: wind },
        { src: `/journal/dear-night-${lang}.webp`, width: 405, height: 680, alt: night },
    ];
}

const post: PostFile = {
    date: "2026-12-30",
    order: 3,
    game: "dear",
    en: {
        title: "How to look after your fawn in Dear",
        summary: "In Dear your finger is the weather. Here is every gesture and the day you learn it, what the little bubble over the fawn's head means, and how a day on the island goes.",
        cover: { ...cover, alt: "A baby fawn looks up from the garden, next to its round straw bed" },
        body: [
            { type: "p", text: "You never hand the fawn anything to eat in Dear. You rub the ground, it rains there, a sprout comes up, and the fawn walks over and eats by itself. The whole island works that way. Your finger is the weather, and everyone else gets on with their day." },
            { type: "h2", text: "How a day goes" },
            { type: "list", items: [
                "In the morning a few dry sprouts are waiting. Each one grows as soon as it gets the weather it wants.",
                "The fawn eats what has grown, and dew drifts from there to a lamp by the shore.",
                "When enough dew has gathered, you tap the lamp to light it. Mama's island comes one step closer across the sea, and new land rises out of the water on your side.",
                "Once nothing is left to grow, the sun goes down on its own.",
                "At night there is one small thing to do together, such as joining up stars or answering Mama's light with a lamp.",
                "Pat the fawn to sleep, and it's morning.",
            ] },
            { type: "p", text: "A day on the island has nothing to do with the date on your phone. Play one and stop, or play three in a row." },
            { type: "h2", text: "The six gestures" },
            { type: "p", text: "Each place on the island teaches you one, and you keep all the ones you know." },
            {
                type: "table",
                head: ["Gesture", "What it brings", "You learn it"],
                rows: [
                    ["Rub the ground", "Rain", "Day 1, in the garden"],
                    ["Draw a circle", "Sunshine", "Day 5, on the first shore"],
                    ["Swipe sideways", "Wind", "Day 9, in the woods by the spring"],
                    ["Press and hold", "Mist", "Day 13, on the beach"],
                    ["Tap at night", "Lamplight", "Day 17, on the hill"],
                    ["Swipe down from the sky", "Star rain", "Day 21, in the night garden"],
                ],
            },
            { type: "figure", images: screens(
                "en",
                "A hand shows how to rub a garden bed to bring rain while the fawn watches",
                "A hand swipes sideways over sprouts in the woods to send wind",
                "Two fawns at night among lit lamps, and a hand pointing at the ground",
            ), caption: "Rain, wind, and a night on the hill. The small hand shows the movement in the place where it's needed." },
            { type: "p", text: "Most sprouts just want rain. In the second, third and fourth place, the first sprout of the morning asks for that place's own weather. From the hill on, it asks for sunshine, wind or mist in turn." },
            { type: "p", text: "If you're not sure what to do, look for the small hand. It makes the movement right where it is needed, and the line at the top of the screen says the same thing in words." },
            { type: "h2", text: "What the fawn is telling you" },
            { type: "p", text: "There is often a little bubble over its head with a picture inside. There are only three of them." },
            {
                type: "table",
                head: ["Picture", "What it means"],
                rows: [
                    ["A leaf", "There is something to grow or to eat"],
                    ["A hand", "It would like to be petted"],
                    ["A moon", "It is ready for the night. Tap the moon and the sun sets, or the fawn falls asleep"],
                ],
            },
            { type: "p", text: "Every sprout it eats fills one of the six marks at the top. So does the first time you pet it each day, so don't skip that. When all six are full, the fawn grows a little." },
            { type: "h2", text: "Six places and who you meet there" },
            {
                type: "table",
                head: ["Place", "Days", "Who turns up"],
                rows: [
                    ["The garden", "1 to 4", "A sparrow"],
                    ["The first shore", "5 to 8", "A hedgehog"],
                    ["The woods by the spring", "9 to 12", "A squirrel"],
                    ["The beach", "13 to 16", "A hermit crab"],
                    ["The hill", "17 to 20", "Another young deer, then an owl"],
                    ["The night garden", "21 to 23", "A cloud of fireflies"],
                ],
            },
            { type: "p", text: "There are 18 lamps along the way, three in each place. The last day in each of the first five places has no lamp. Something else happens instead: a sudden shower, a friend up to mischief, a present from Mama, a game of hide-and-seek, a rainbow." },
            { type: "h2", text: "Looking around" },
            { type: "list", items: [
                "Spread two fingers to see closer, or pinch them to see farther.",
                "Twist two fingers to turn the island.",
                "Slide two fingers to look to the side.",
            ] },
            { type: "p", text: "One finger never moves the view, so you can rub, circle and swipe as much as you like without losing your place." },
            { type: "h2", text: "You can't get it wrong" },
            { type: "p", text: "There is no way to fail a day. Sprouts don't die, the fawn doesn't go hungry behind your back, and nothing happens to the island while your phone is off. We wrote about why in [Why Dear has no timers, ads or daily streaks](/journal/dear-no-timers)." },
            { type: "figure", images: [{ src: "/journal/dear-islets.webp", width: 1248, height: 702, alt: "The home island seen from above with small islands and a sailing boat around it" }], caption: "The story goes on after the 18th lamp, on the small islands across the sea." },
        ],
    },
    ko: {
        title: "디어에서 아기 사슴을 돌보는 법",
        summary: "디어에서는 손가락이 날씨예요. 손짓 여섯 가지를 언제 배우는지, 사슴 머리 위의 작은 그림은 무슨 뜻인지, 섬의 하루는 어떻게 흘러가는지 적었어요.",
        cover: { ...cover, alt: "동그란 짚 자리 옆에서 이쪽을 올려다보는 아기 사슴" },
        body: [
            { type: "p", text: "디어에서는 사슴에게 먹이를 직접 주지 않아요. 땅을 문지르면 그 자리에 비가 내리고, 싹이 올라오고, 사슴이 알아서 걸어와 먹어요. 섬의 모든 일이 그래요. 내 손가락은 날씨이고, 나머지는 다들 자기 하루를 보내요." },
            { type: "h2", text: "섬의 하루" },
            { type: "list", items: [
                "아침이면 시든 싹 몇 개가 기다리고 있어요. 싹이 바라는 날씨를 주면 그 자리에서 자라요.",
                "사슴이 다 자란 싹을 먹으면 이슬이 생겨 바닷가 등불로 날아가요.",
                "이슬이 모이면 등불을 톡 눌러 불을 켜요. 바다 건너 엄마 섬이 한 걸음 가까워지고, 이쪽에서는 새 땅이 물 위로 솟아요.",
                "더 키울 것이 없으면 해가 저절로 져요.",
                "밤에는 함께 할 일이 하나 있어요. 별을 잇기도 하고, 엄마 불빛에 등불로 대답하기도 해요.",
                "토닥여 재우면 다시 아침이에요.",
            ] },
            { type: "p", text: "섬의 하루는 달력의 하루와 상관없어요. 하루만 하고 꺼도 되고, 사흘을 이어서 해도 돼요." },
            { type: "h2", text: "손짓 여섯 가지" },
            { type: "p", text: "새로운 곳에 갈 때마다 하나씩 배우고, 한번 배운 손짓은 계속 써요." },
            {
                type: "table",
                head: ["손짓", "일어나는 일", "배우는 때"],
                rows: [
                    ["땅 문지르기", "비", "1일, 정원"],
                    ["동그라미 그리기", "볕", "5일, 첫 물가"],
                    ["옆으로 길게 쓸기", "바람", "9일, 샘이 있는 숲"],
                    ["꾹 누르고 있기", "안개", "13일, 해변"],
                    ["밤에 톡 누르기", "등불", "17일, 언덕"],
                    ["하늘에서 아래로 쓸기", "별비", "21일, 밤 정원"],
                ],
            },
            { type: "figure", images: screens(
                "ko",
                "사슴이 보는 앞에서 밭을 문질러 비를 내리는 법을 손 그림이 보여 주는 장면",
                "숲의 싹 위를 옆으로 쓸어 바람을 보내는 법을 손 그림이 보여 주는 장면",
                "등불이 켜진 밤 언덕에 사슴 둘이 서 있고 손 그림이 땅을 가리키는 장면",
            ), caption: "비, 바람, 그리고 언덕의 밤이에요. 작은 손이 필요한 자리에서 움직임을 보여 줘요." },
            { type: "p", text: "싹은 대부분 비를 바라요. 둘째, 셋째, 넷째 곳에서는 아침의 첫 싹이 그곳에서 새로 배운 날씨를 바라고, 언덕부터는 볕, 바람, 안개를 번갈아 바라요." },
            { type: "p", text: "무엇을 해야 할지 모르겠으면 작은 손을 찾아보세요. 필요한 자리에서 움직임을 그대로 보여 주고, 화면 위에도 같은 말이 한 줄로 나와요." },
            { type: "h2", text: "사슴이 하는 말" },
            { type: "p", text: "사슴 머리 위에 작은 동그라미가 뜨고 그 안에 그림이 있을 때가 많아요. 그림은 세 가지뿐이에요." },
            {
                type: "table",
                head: ["그림", "뜻"],
                rows: [
                    ["잎", "키울 것이나 먹을 것이 있어요"],
                    ["손", "쓰다듬어 달라는 뜻이에요"],
                    ["달", "밤을 맞을 준비가 됐어요. 달을 누르면 해가 지거나 사슴이 잠들어요"],
                ],
            },
            { type: "p", text: "사슴이 싹을 하나 먹을 때마다 화면 위의 여섯 칸 중 하나가 차요. 하루에 처음 쓰다듬을 때도 한 칸이 차니 잊지 마세요. 여섯 칸이 다 차면 사슴이 한 뼘 자라요." },
            { type: "h2", text: "여섯 곳에서 만나는 친구" },
            {
                type: "table",
                head: ["곳", "날", "찾아오는 친구"],
                rows: [
                    ["정원", "1일에서 4일", "참새"],
                    ["첫 물가", "5일에서 8일", "고슴도치"],
                    ["샘이 있는 숲", "9일에서 12일", "다람쥐"],
                    ["해변", "13일에서 16일", "소라게"],
                    ["언덕", "17일에서 20일", "또래 사슴, 그다음 날에는 올빼미"],
                    ["밤 정원", "21일에서 23일", "반딧불이 무리"],
                ],
            },
            { type: "p", text: "등불은 한 곳에 셋씩 모두 열여덟이에요. 앞의 다섯 곳에서는 마지막 날에 등불이 없고 다른 일이 생겨요. 소나기가 오거나, 친구가 말썽을 부리거나, 엄마의 선물이 오거나, 숨바꼭질을 하거나, 무지개가 떠요." },
            { type: "h2", text: "둘러보기" },
            { type: "list", items: [
                "두 손가락을 벌리면 크게, 오므리면 멀리 보여요.",
                "두 손가락을 돌리면 섬이 돌아요.",
                "두 손가락으로 밀면 옆이 보여요.",
            ] },
            { type: "p", text: "한 손가락으로는 화면이 움직이지 않아요. 마음껏 문지르고 그리고 쓸어도 보던 자리를 잃지 않아요." },
            { type: "h2", text: "잘못하는 일은 없어요" },
            { type: "p", text: "하루를 망칠 방법이 없어요. 싹은 죽지 않고, 안 보는 사이에 사슴이 굶는 일도 없고, 전화기를 꺼 둔 동안 섬에는 아무 일도 일어나지 않아요. 왜 그렇게 만들었는지는 [디어에는 왜 기다림도 광고도 출석도 없을까](/ko/journal/dear-no-timers)에 적었어요." },
            { type: "figure", images: [{ src: "/journal/dear-islets.webp", width: 1248, height: 702, alt: "위에서 내려다본 섬과 둘레의 작은 섬들, 돛단배" }], caption: "열여덟 번째 등불을 켠 뒤에도 바다 건너 작은 섬들에서 이야기가 이어져요." },
        ],
    },
};

export default post;

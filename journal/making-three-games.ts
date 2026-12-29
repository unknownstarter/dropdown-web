import type { PostFile } from "../lib/post";

const cover = { src: "/journal/making-three-games.jpg", width: 1200, height: 630 };
const crowd = { src: "/journal/tiltdown-crowd.webp", width: 1248, height: 535 };

const post: PostFile = {
    date: "2026-12-30",
    order: 8,
    en: {
        title: "How we made three games that have almost nothing in common",
        summary: "A race for a hundred jellies, a commute gone wrong in Seoul, and a fawn on an island. The one thing each game had to get right, and what we got wrong first.",
        cover: { ...cover, alt: "Three pictures side by side: the fawn from Dear, red jellies from TILTDOWN, and lightning striking a Seoul street in BREAK ZERO" },
        body: [
            { type: "p", text: "[TILTDOWN](/game/tiltdown/en), [BREAK ZERO](/game/breakzero/en) and [Dear](/game/dear/en) are made with the same two programs. Unity runs them, and Blender is where the shapes come from. A lot of those shapes are built by scripts, so when a hat turns out too big we change a number and build it again." },
            { type: "p", text: "After that they go their own ways. Here is one thing each game had to get right, along with something we got wrong on the way there." },
            { type: "h2", text: "TILTDOWN: the same race on every phone" },
            { type: "p", text: "A hundred jellies push each other downhill for about a minute, and a race can turn on a single shove. So the rules are kept away from the pictures. They are plain code that runs without Unity and moves the whole race forward in steps of a sixtieth of a second. The screen only draws the result, and a shove works the same on an old phone as on a new one." },
            { type: "p", text: "**What we got wrong:** the dash. An early version began to lose speed the moment it started, and it carried you 2.7 meters. Now the first quarter of a second loses nothing." },
            { type: "figure", images: [{ ...crowd, alt: "Red, pink, orange, yellow and blue jellies crowding down a blue track, one of them wearing a hat with a propeller" }], caption: "Somebody in here is about to dash." },
            { type: "h2", text: "BREAK ZERO: real streets, then monsters" },
            { type: "p", text: "The Seoul places in BREAK ZERO started out as maps. We took building outlines from [OpenStreetMap](https://www.openstreetmap.org/copyright), and a script raised the walls, hung the signs and put up the utility poles." },
            { type: "p", text: "Then came 104 kinds of monsters and bosses. For the Korean ones we kept a page of notes on what to draw and what to leave out. A dokkaebi gets messy hair, a crooked topknot and a big friendly grin. It doesn't get horns or a tiger-skin skirt. The bosses have [a post of their own](/journal/breakzero-bosses)." },
            { type: "p", text: "**What we got wrong:** where the monsters stood. The first ones used to appear so far away that a run opened with ten seconds of empty street. When they did arrive, they pressed in so close that you couldn't see your own character. And the big ones walked into buildings, because the game only checked whether the middle of a body was clear of the wall. We let the computer play and counted: bosses were spending 27 percent of their time partly inside a wall." },
            { type: "p", text: "Now the first group starts where you can see it, everybody stops a step short of you, and bodies stay outside the buildings. There is one exception. If a monster is too big for an alley and gets stuck, it may squeeze through for two seconds, because the other choice was a boss waiting at the corner forever." },
            { type: "h2", text: "Dear: guessing what a finger means" },
            { type: "p", text: "In Dear you rub the ground for rain, draw a circle for sunshine and swipe for wind. So the game has to look at a line on the screen and decide which one you meant." },
            { type: "p", text: "**What we got wrong:** waiting to be sure. It used to call something a rub only after a sharp turn, or once the finger had lifted. Real fingers turn in curves, so the rain came late. Now any stroke near a thirsty sprout brings rain as soon as it has gone a little way. And if you draw a circle where nobody wants sun, it rains along the circle instead." },
            { type: "p", text: "The ship on the horizon was another one. It was a flat picture stuck to the screen, and it never matched the island in size or light. We took it out and put a real ship on the real sea, under the same sun as everything else." },
            { type: "p", text: "The sound was made much like the shapes. A script works out all seven pieces of music and 34 of the sounds, with nothing recorded. If you have a piano nearby, the daytime tune starts E, G, A, G, E, D, C, A." },
            { type: "h2", text: "What they share after all" },
            { type: "p", text: "All three are held upright and can be played with one finger. All three speak Korean, English, Japanese and Chinese. And in each of them, most of what we fixed was something you would only notice when it was wrong." },
            { type: "p", text: "If you'd like the details of one game, start with [all 12 TILTDOWN courses](/journal/tiltdown-courses), [the magic evolutions in BREAK ZERO](/journal/breakzero-evolutions) or [how to look after your fawn](/journal/dear-gestures)." },
        ],
    },
    ko: {
        title: "닮은 데가 거의 없는 게임 셋을 만든 이야기",
        summary: "말랑이 100명의 달리기, 서울 출근길에 터진 난리, 작은 섬의 아기 사슴. 게임마다 꼭 맞춰야 했던 것 하나와 처음에 틀렸던 것을 적었어요.",
        cover: { ...cover, alt: "나란히 놓인 그림 셋. 디어의 아기 사슴, 틸트다운의 빨간 말랑이들, 브레이크 제로의 서울 거리에 떨어지는 번개" },
        body: [
            { type: "p", text: "[틸트다운](/game/tiltdown), [브레이크 제로](/game/breakzero), [디어](/game/dear)는 같은 프로그램 두 개로 만들었어요. 게임은 유니티로 돌리고, 모양은 블렌더로 만들어요. 모양을 스크립트로 짓는 것이 많아서, 모자가 너무 크면 숫자 하나를 바꾸고 다시 지으면 돼요." },
            { type: "p", text: "그다음부터는 셋이 완전히 달라요. 게임마다 꼭 맞춰야 했던 것 하나와, 거기까지 가면서 틀렸던 것을 하나씩 적어 볼게요." },
            { type: "h2", text: "틸트다운: 어느 전화기에서나 같은 경기" },
            { type: "p", text: "말랑이 100명이 일 분쯤 서로 밀치며 내려가요. 한 번 밀린 것으로 판이 갈리기도 하고요. 그래서 규칙을 그림과 떼어 놓았어요. 규칙은 유니티 없이도 도는 코드이고, 1초를 60으로 나눈 만큼씩 경기 전체를 앞으로 옮겨요. 화면은 그 결과를 그리기만 해요. 오래된 전화기에서도 새 전화기에서도 똑같이 밀려요." },
            { type: "p", text: "**처음에 틀렸던 것**은 돌진이에요. 예전에는 돌진하자마자 속도가 줄어서 2.7m밖에 못 나갔어요. 지금은 처음 0.25초 동안 속도가 조금도 줄지 않아요." },
            { type: "figure", images: [{ ...crowd, alt: "파란 길을 가득 메우고 내려오는 빨강, 분홍, 주황, 노랑, 파랑 말랑이들. 하나는 프로펠러 모자를 썼어요" }], caption: "이 안에 곧 돌진할 말랑이가 있어요." },
            { type: "h2", text: "브레이크 제로: 진짜 거리에 마물을" },
            { type: "p", text: "브레이크 제로의 서울은 지도에서 시작했어요. [오픈스트리트맵](https://www.openstreetmap.org/copyright)에서 건물 윤곽을 가져오면 스크립트가 벽을 세우고 간판을 달고 전봇대를 꽂아요." },
            { type: "p", text: "그다음이 마물과 보스 104종이에요. 우리나라 마물은 무엇을 그리고 무엇을 그리지 않을지 따로 적어 두고 만들었어요. 도깨비는 더벅머리에 삐딱한 상투를 틀고 사람 좋게 웃어요. 뿔과 호랑이 가죽 치마는 없어요. 보스 이야기는 [따로 한 편](/ko/journal/breakzero-bosses)으로 썼어요." },
            { type: "p", text: "**처음에 틀렸던 것**은 마물이 서는 자리예요. 예전에는 첫 마물이 너무 멀리서 나와서, 판이 시작되고 10초 동안 거리가 텅 비어 있었어요. 다가온 뒤에는 또 너무 바짝 붙어서 내 캐릭터가 안 보였고요. 몸집이 큰 마물은 건물 속으로 들어가기도 했어요. 몸 한가운데만 벽에 안 닿으면 지나가게 해 두었거든요. 컴퓨터에게 게임을 시키고 세어 보니, 보스는 27%의 시간을 벽에 몸이 박힌 채로 보내고 있었어요." },
            { type: "p", text: "지금은 첫 무리가 보이는 거리에서 나오고, 모두 한 걸음 앞에서 멈추고, 몸이 건물 밖에 머물러요. 예외가 하나 있어요. 골목보다 큰 마물이 끼어서 못 움직이면 2초 동안은 비집고 지나갈 수 있어요. 안 그러면 보스가 골목 앞에서 영영 서 있더라고요." },
            { type: "h2", text: "디어: 손가락이 무슨 뜻인지 알아듣기" },
            { type: "p", text: "디어에서는 땅을 문지르면 비, 동그라미를 그리면 볕, 옆으로 쓸면 바람이에요. 그러니 게임은 화면에 그어진 선 하나를 보고 무슨 뜻인지 알아맞혀야 해요." },
            { type: "p", text: "**처음에 틀렸던 것**은 확실해질 때까지 기다린 거예요. 예전에는 손가락이 뾰족하게 꺾이거나 화면에서 떨어져야 문지른 것으로 쳤어요. 그런데 진짜 손가락은 둥글게 꺾이니까 비가 늦게 왔어요. 지금은 목마른 싹 근처를 조금만 그어도 바로 비가 와요. 볕을 바라는 싹이 없는 곳에 동그라미를 그리면, 그 동그라미를 따라 비가 내려요." },
            { type: "p", text: "수평선의 배도 그랬어요. 처음에는 화면에 붙인 납작한 그림이었는데, 크기도 빛도 섬과 도무지 맞지 않았어요. 그래서 빼 버리고 진짜 바다에 진짜 배를 띄웠어요. 섬과 같은 햇빛을 받는 배예요." },
            { type: "p", text: "소리도 모양처럼 만들었어요. 음악 일곱 곡과 효과음 서른네 개는 녹음한 것 없이 스크립트가 음 하나하나를 계산해요. 가까이에 피아노가 있으면 눌러 보세요. 낮 음악은 미 솔 라 솔, 미 레 도 라로 시작해요." },
            { type: "h2", text: "그래도 닮은 것" },
            { type: "p", text: "셋 다 전화기를 세로로 들고 손가락 하나로 할 수 있어요. 셋 다 한국어, 영어, 일본어, 중국어로 할 수 있고요. 그리고 셋 다, 우리가 고친 것은 대부분 틀렸을 때만 눈에 띄는 것이었어요." },
            { type: "p", text: "게임 하나를 더 자세히 알고 싶다면 [틸트다운 코스 12개](/ko/journal/tiltdown-courses), [브레이크 제로 마법 진화](/ko/journal/breakzero-evolutions), [아기 사슴을 돌보는 법](/ko/journal/dear-gestures)부터 읽어 보세요." },
        ],
    },
};

export default post;

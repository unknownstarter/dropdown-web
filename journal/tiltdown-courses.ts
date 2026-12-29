import type { Block, PostFile, PostLang, StripKind, StripRow } from "../lib/post";

// Zone lengths in meters and the order of zones, as they are in the game (0.0.12).
const ZONES = {
    start: { kind: "plain", size: 20, en: "Start Line", ko: "출발선" },
    bumpers: { kind: "obstacle", size: 36, en: "Bouncy Bumpers", ko: "통통 범퍼" },
    slide: { kind: "floor", size: 36, en: "Slippy Slide", ko: "미끌미끌 슬라이드" },
    jump: { kind: "gap", size: 38, en: "Jump Zone", ko: "점프 구간" },
    bars: { kind: "obstacle", size: 40, en: "Spin Bars", ko: "빙글빙글 막대" },
    balls: { kind: "obstacle", size: 38, en: "Rolling Balls", ko: "데굴데굴 공" },
    bridge: { kind: "gap", size: 34, en: "Narrow Bridge", ko: "좁은 다리" },
    party: { kind: "obstacle", size: 36, en: "Bumper Party", ko: "범퍼 파티" },
    zigzag: { kind: "obstacle", size: 34, en: "Zigzag", ko: "지그재그" },
    wobble: { kind: "floor", size: 36, en: "Wobble Road", ko: "꿀렁꿀렁 길" },
    rush: { kind: "obstacle", size: 38, en: "Ball Rush", ko: "쏟아지는 공" },
    trampolines: { kind: "gap", size: 38, en: "Trampolines", ko: "방방 트램펄린" },
    wind: { kind: "floor", size: 36, en: "Wind Tunnel", ko: "슝슝 바람길" },
    jelly: { kind: "floor", size: 34, en: "Sticky Jelly", ko: "끈적끈적 젤리" },
    punchers: { kind: "obstacle", size: 36, en: "Punchers", ko: "쾅쾅 펀치" },
    discs: { kind: "obstacle", size: 36, en: "Spin Discs", ko: "빙글 원판" },
    launch: { kind: "plain", size: 14, en: "Launch Pad", ko: "발사대" },
} satisfies Record<string, { kind: StripKind; size: number } & Record<PostLang, string>>;

type Zone = keyof typeof ZONES;

const COURSES: { en: string; ko: string; zones: Zone[]; tip: Record<PostLang, string> }[] = [
    {
        en: "Jelly Run", ko: "말랑 코스", zones: ["bumpers", "slide", "jump", "bars", "balls", "bridge"],
        tip: {
            en: "Your very first round is played here. It has a bit of everything, and the narrow part waits until the end.",
            ko: "누구나 첫 판을 여기서 해요. 골고루 한 번씩 나오고, 좁은 길은 맨 끝에 있어요.",
        },
    },
    {
        en: "Bumper Party", ko: "범퍼 파티", zones: ["party", "zigzag", "wobble", "balls", "party", "bridge"],
        tip: {
            en: "The bumper field from the start comes back right before the bridge, with nearly twice as many bumpers.",
            ko: "처음에 지나온 범퍼 밭이 다리 바로 앞에 또 나와요. 그때는 범퍼가 거의 두 배예요.",
        },
    },
    {
        en: "Sky Bridge", ko: "하늘 다리", zones: ["jump", "wobble", "bridge", "bars", "jump", "bridge"],
        tip: {
            en: "Four of the six zones have holes or thin roads. Keep one bolt ready for the next jump at all times.",
            ko: "여섯 구간 중 넷이 틈이거나 좁은 길이에요. 다음 점프에 쓸 번개를 늘 한 칸 남겨 두세요.",
        },
    },
    {
        en: "Avalanche", ko: "눈사태", zones: ["rush", "zigzag", "slide", "jump", "rush", "bars"],
        tip: {
            en: "Balls come at you right off the start line. The second wave has more of them, and they roll faster.",
            ko: "출발하자마자 공이 쏟아져요. 뒤에 한 번 더 나올 때는 공이 더 많고 더 빨라요.",
        },
    },
    {
        en: "Spin Factory", ko: "빙글빙글 공장", zones: ["bars", "zigzag", "party", "wobble", "bars", "jump"],
        tip: {
            en: "The second set of bars leads straight into the Jump Zone, so don't spend your last bolt on a bar.",
            ko: "두 번째 막대를 지나면 바로 점프 구간이에요. 막대를 넘느라 번개를 다 쓰지 마세요.",
        },
    },
    {
        en: "Bounce Park", ko: "방방 파크", zones: ["trampolines", "bumpers", "discs", "trampolines", "balls", "bridge"],
        tip: {
            en: "The first row of trampolines comes while the pack is still thick. Pick one early and stay lined up with it.",
            ko: "첫 트램펄린은 다들 몰려 있을 때 나와요. 밟을 것을 미리 골라 그 줄로 달리세요.",
        },
    },
    {
        en: "Windy Hill", ko: "바람의 언덕", zones: ["wind", "zigzag", "trampolines", "wind", "bars", "jump"],
        tip: {
            en: "Two wind zones, and the second blows a little harder. The course ends on a jump.",
            ko: "바람길이 두 번 나오고 뒤쪽이 조금 더 세요. 끝은 점프 구간이에요.",
        },
    },
    {
        en: "Jelly Factory", ko: "젤리 공장", zones: ["jelly", "punchers", "discs", "jelly", "punchers", "bridge"],
        tip: {
            en: "The shortest course. Both jelly zones lead into punchers, and you can't jump over those.",
            ko: "가장 짧은 코스예요. 젤리를 지나면 두 번 다 펀치가 나오는데, 펀치는 뛰어넘을 수 없어요.",
        },
    },
    {
        en: "Candy Falls", ko: "사탕 폭포", zones: ["slide", "jelly", "trampolines", "wobble", "balls", "jump"],
        tip: {
            en: "Along with Jelly Run, the only course where no zone repeats.",
            ko: "말랑 코스와 함께, 같은 구간이 두 번 나오지 않는 코스예요.",
        },
    },
    {
        en: "Storm Front", ko: "폭풍 전야", zones: ["wind", "bars", "punchers", "wind", "zigzag", "bridge"],
        tip: {
            en: "The wind pushes you around in the open, and then a 4.6 m bridge asks you to hold one line.",
            ko: "넓은 길에서 바람에 밀리다가, 끝에는 폭 4.6m 다리를 똑바로 건너야 해요.",
        },
    },
    {
        en: "Pinball Kingdom", ko: "핀볼 왕국", zones: ["party", "discs", "bumpers", "party", "rush", "bridge"],
        tip: {
            en: "Five zones in a row that hit you. If you like shoving people off, this is your course.",
            ko: "다섯 구간 내내 무언가에 부딪혀요. 남을 밀어내는 재미로 하는 분께 맞는 코스예요.",
        },
    },
    {
        en: "Rainbow Bridge", ko: "무지개 다리", zones: ["bridge", "trampolines", "jump", "wobble", "discs", "bridge"],
        tip: {
            en: "It opens on a bridge with everyone still in the race. That one is about 6 m wide. The last one is 4.6 m.",
            ko: "모두가 살아 있는 채로 다리부터 건너요. 첫 다리는 폭이 6m쯤이고, 마지막 다리는 4.6m예요.",
        },
    },
];

function rows(lang: PostLang): StripRow[] {
    return COURSES.map((course) => {
        const parts = (["start", ...course.zones, "launch"] as Zone[]).map((name) => ({ kind: ZONES[name].kind, size: ZONES[name].size, label: ZONES[name][lang] }));
        return {
            title: course[lang],
            meta: `${parts.reduce((sum, part) => sum + part.size, 0)} m`,
            note: `${parts.slice(1, -1).map((part) => part.label).join(", ")}. ${course.tip[lang]}`,
            parts,
        };
    });
}

/** The heading of a zone, with its color from the strips above. */
function zone(name: Zone, lang: PostLang, text: string): Block[] {
    const { kind, size } = ZONES[name];
    return [
        { type: "h3", kind, text: `${ZONES[name][lang]}, ${size} m` },
        { type: "p", text },
    ];
}

const post: PostFile = {
    date: "2026-12-30",
    order: 1,
    game: "tiltdown",
    en: {
        title: "All 12 TILTDOWN courses, zone by zone",
        summary: "Every course has a fixed order of zones. Here is the full list, what each zone does to you, and how to get through it.",
        cover: { src: "/journal/tiltdown-courses-en.jpg", width: 1200, height: 630, alt: "Three TILTDOWN courses side by side: sticky jelly, bumpers, and two jellies crashing into each other" },
        body: [
            { type: "p", text: "A round of TILTDOWN puts 100 jellies on one road going downhill. The road has a start line, six zones and a launch pad, and whoever is left finishes the round on a tilting plate. The game has 15 kinds of zones and 12 courses, and each course uses its six zones in an order that never changes." },
            { type: "p", text: "What does change is where things stand. Bumpers, walls and balls land in different spots every round, so you can't learn a course step by step. You can learn what comes next, though, and be on the right side of the road before everyone else gets there." },
            { type: "h2", text: "How the next course is picked" },
            { type: "p", text: "Normal rounds go through the list below in order, one course per round, and start over after the twelfth. The lobby shows which one is next, right under the title." },
            { type: "figure", images: [{ src: "/journal/tiltdown-lobby-en.webp", width: 1248, height: 300, alt: "The TILTDOWN lobby title with the words Next map, Rainbow Bridge under it" }], caption: "The lobby tells you the next course before you press Play." },
            { type: "p", text: "Time Attack works differently. Everyone gets the same course for the day, and it changes at midnight in Korea (3 p.m. UTC)." },
            { type: "h2", text: "The 12 courses" },
            { type: "p", text: "Each strip is one course from start to finish, drawn to length. The color tells you how a zone tries to get rid of you. On screen the start line counts as Zone 1, so the six zones here are Zones 2 to 7." },
            {
                type: "strips",
                legend: [
                    { kind: "gap", label: "Holes and thin roads" },
                    { kind: "obstacle", label: "Something hits you" },
                    { kind: "floor", label: "The floor or wind moves you" },
                    { kind: "plain", label: "Start line and launch pad" },
                ],
                rows: rows("en"),
            },
            { type: "p", text: "Length hardly matters. The longest courses, Avalanche and Spin Factory, are only 14 m longer than the shortest one. Orange matters more: Sky Bridge and Rainbow Bridge have four orange zones each and Bounce Park has three, and in an orange zone one missed landing ends your round." },
            { type: "h2", text: "What each zone does" },
            { type: "figure", images: [
                { src: "/journal/tiltdown-bumpers-en.webp", width: 616, height: 720, alt: "A crowd of jellies pushing through round pink bumpers" },
                { src: "/journal/tiltdown-jelly-en.webp", width: 616, height: 720, alt: "Jellies reaching a yellow boost pad after a band of sticky jelly" },
            ], caption: "Bouncy Bumpers on the left. On the right, the yellow boost pad at the end of Sticky Jelly." },
            ...zone("jump", "en", "Three gaps. The first has a bridge in the middle, and the second has one off to the left or right. The third has no bridge at all, but there is a yellow boost pad just before it. Ride the pad, then jump."),
            ...zone("trampolines", "en", "Two wide gaps, each with a row of five trampolines in front. Land on one and you fly over. Slip between two of them and you have to jump the gap yourself, so aim for the middle of a trampoline and ignore the spaces."),
            ...zone("bridge", "en", "The road shrinks to 4.6 m, about a quarter of the start line, and one big ball swings across it. Watch the ball for a moment and cross behind it. When a bridge comes early in a course it is about 6 m wide, because the crowd is still thick."),
            ...zone("bumpers", "en", "Around a dozen round bumpers that throw back whatever touches them. They are most dangerous near the edge, where one bounce is enough. You can hop over a bumper if you see it coming."),
            ...zone("party", "en", "The packed version, with two big balls swinging through the bumpers. There is a boost pad halfway. Take it only if the road behind it looks clear, because it adds a lot of speed."),
            ...zone("bars", "en", "The longest zone: four spinning bars, three low walls between them and two swinging balls. The bars turn in the middle and leave about 4 m free on each side. Bars and walls can also be jumped. The balls can't, so look for them first."),
            ...zone("zigzag", "en", "Four low walls stick out from the left and right in turn. Go around the open end or jump straight over. Jumping is faster, and going around saves a bolt."),
            ...zone("balls", "en", "Big balls roll up the road toward you, each in its own lane, and they are too tall to jump. The lane a ball has just left is the safest one, so move in behind it. Be careful with the boost pad in the middle, which can carry you straight into the next ball."),
            ...zone("rush", "en", "These balls also come from the front, but no two have the same size or speed. There is no safe lane here. Look for the next opening and move into it."),
            ...zone("punchers", "en", "Six punchers shoot out from the sides, left and right in turn, each with its own steady beat. You can't jump them, but each one only reaches the middle of the road. Weave along the opposite side and most of them never touch you."),
            ...zone("discs", "en", "Three big turntables, set to one side and then the other. A disc carries you around and flings you outward. The other half of the road is plain ground each time, so weave from side to side and stay off them."),
            ...zone("slide", "en", "Three slopes that pull you sideways, first one way, then the other, then back. Start each slope from the uphill side. If you are already sliding, drag hard the opposite way: turning back grips better than you would expect."),
            ...zone("wobble", "en", "The road rolls like a wave. It slows you on the way up, throws you forward on the way down, and rocks you left and right as well. It is narrower than most zones, so stay in the middle until the boost pad near the end."),
            ...zone("wind", "en", "Wind blows across the road and keeps switching sides, and the second half blows opposite to the first. Two big balls swing through it. You can't be blown while you are in the air, so a jump buys you half a second of calm."),
            ...zone("jelly", "en", "Four bands of jelly that cut your speed by about half, which is why the crowd bunches up here. Jump over a band and it can't hold you. Two big balls swing over the crowd that got stuck."),
            { type: "h2", text: "What changes as you climb" },
            { type: "p", text: "In higher leagues the road gets a little narrower, the gaps a little longer, and most zones gain an obstacle. The order of zones stays the same in every league, so this page works from Bronze to Diamond." },
            { type: "p", text: "After the launch pad, everyone still in the race flies to a round plate, and that plays by its own rules. We wrote about it in [How to last longer in TILTDOWN](/journal/tiltdown-survival)." },
        ],
    },
    ko: {
        title: "틸트다운 코스 12개, 구간별로 보기",
        summary: "코스마다 구간이 나오는 차례가 정해져 있어요. 열두 코스의 차례와 구간마다 무엇이 기다리는지, 어떻게 지나가면 되는지 모두 적었어요.",
        cover: { src: "/journal/tiltdown-courses-ko.jpg", width: 1200, height: 630, alt: "틸트다운의 세 코스. 끈적끈적 젤리, 쏟아지는 공, 통통 범퍼" },
        body: [
            { type: "p", text: "틸트다운 한 판에는 말랑이 100명이 내리막길 하나를 함께 달려요. 길은 출발선, 구간 여섯, 발사대로 되어 있고, 끝까지 남은 말랑이들은 기우는 원판에서 승부를 내요. 구간은 모두 열다섯 가지, 코스는 열둘이에요. 코스마다 여섯 구간이 나오는 차례는 늘 같아요." },
            { type: "p", text: "바뀌는 건 장애물이 서는 자리예요. 범퍼, 벽, 공은 판마다 다른 곳에 놓여서 길을 통째로 외울 수는 없어요. 그래도 다음에 무엇이 나오는지는 알 수 있어요. 남들보다 먼저 좋은 자리로 옮겨 갈 수 있다는 뜻이죠." },
            { type: "h2", text: "다음 코스는 어떻게 정해질까" },
            { type: "p", text: "보통 판은 아래 목록 차례대로 한 판에 한 코스씩 돌고, 열두 번째가 끝나면 처음으로 돌아가요. 다음에 할 코스는 로비의 제목 바로 아래에 나와요." },
            { type: "figure", images: [{ src: "/journal/tiltdown-lobby-ko.webp", width: 1248, height: 300, alt: "틸트다운 로비 제목 아래에 다음 맵 바람의 언덕이라고 적힌 화면" }], caption: "게임 시작을 누르기 전에 로비에서 다음 코스를 볼 수 있어요." },
            { type: "p", text: "타임어택은 달라요. 그날은 모두가 같은 코스를 달리고, 한국 시간으로 자정에 다음 코스로 바뀌어요." },
            { type: "h2", text: "열두 코스" },
            { type: "p", text: "띠 하나가 코스 하나예요. 왼쪽이 출발선이고, 길이는 실제 비율대로 그렸어요. 색은 그 구간에서 무엇 때문에 떨어지는지를 나타내요. 게임 화면에서는 출발선이 1구간이라, 여기 적은 여섯 구간은 2구간부터 7구간까지예요." },
            {
                type: "strips",
                legend: [
                    { kind: "gap", label: "틈과 좁은 길" },
                    { kind: "obstacle", label: "부딪히는 것" },
                    { kind: "floor", label: "바닥이나 바람에 밀리는 곳" },
                    { kind: "plain", label: "출발선과 발사대" },
                ],
                rows: rows("ko"),
            },
            { type: "p", text: "길이는 거의 차이가 없어요. 가장 긴 눈사태와 빙글빙글 공장도 가장 짧은 젤리 공장보다 14m 길 뿐이에요. 그보다 주황색을 보세요. 하늘 다리와 무지개 다리에는 주황 구간이 넷, 방방 파크에는 셋 있어요. 주황 구간에서는 한 번만 잘못 디뎌도 그 판이 끝나요." },
            { type: "h2", text: "구간마다 기다리는 것" },
            { type: "figure", images: [
                { src: "/journal/tiltdown-bumpers-ko.webp", width: 616, height: 720, alt: "분홍색 범퍼 사이로 몰려가는 말랑이들" },
                { src: "/journal/tiltdown-jelly-ko.webp", width: 616, height: 720, alt: "끈적한 젤리 띠를 지나 노란 가속 발판에 닿은 말랑이들" },
            ], caption: "왼쪽은 통통 범퍼, 오른쪽은 끈적끈적 젤리 끝에 있는 노란 가속 발판이에요." },
            ...zone("jump", "ko", "틈이 셋 있어요. 첫 틈은 가운데에 다리가 있고, 둘째 틈은 왼쪽이나 오른쪽에 다리가 있어요. 마지막 틈에는 다리가 없는 대신 바로 앞에 노란 가속 발판이 있어요. 발판을 밟고 뛰면 돼요."),
            ...zone("trampolines", "ko", "넓은 틈 둘 앞에 트램펄린이 다섯 개씩 한 줄로 놓여 있어요. 밟으면 훌쩍 넘어가요. 트램펄린 사이로 빠지면 직접 뛰어야 하니, 하나를 골라 한가운데를 노리세요."),
            ...zone("bridge", "ko", "길이 폭 4.6m까지 좁아져요. 출발선의 4분의 1쯤이에요. 그 위로 커다란 공 하나가 좌우로 오가니, 잠깐 지켜보다가 공이 지나간 뒤에 건너세요. 코스 앞쪽에 나오는 다리는 아직 사람이 많아서 폭이 6m쯤으로 넉넉해요."),
            ...zone("bumpers", "ko", "둥근 범퍼가 열 개 남짓 서 있고, 닿으면 튕겨 나가요. 길 가장자리에 있는 범퍼가 가장 무서워요. 한 번만 튕겨도 떨어지거든요. 앞에 보이면 톡 쳐서 뛰어넘어도 돼요."),
            ...zone("party", "ko", "범퍼가 빽빽하고 그 사이로 커다란 공 둘이 오가요. 가운데에 가속 발판이 있는데, 속도가 확 붙으니 앞이 비어 있을 때만 밟으세요."),
            ...zone("bars", "ko", "가장 긴 구간이에요. 돌아가는 막대 넷, 그 사이의 낮은 벽 셋, 좌우로 오가는 공 둘이 있어요. 막대는 길 가운데에서 돌고 양옆으로 4m쯤 비어 있어요. 막대와 벽은 뛰어넘어도 되지만 공은 못 넘으니, 공이 어디 있는지부터 보세요."),
            ...zone("zigzag", "ko", "낮은 벽 넷이 왼쪽과 오른쪽에서 번갈아 나와 있어요. 트인 쪽으로 돌아가도 되고 그냥 뛰어넘어도 돼요. 뛰면 빠르고, 돌아가면 번개를 아껴요."),
            ...zone("balls", "ko", "커다란 공이 저마다 정해진 줄로 길을 거슬러 굴러와요. 키가 커서 뛰어넘을 수 없어요. 방금 공이 지나간 줄이 가장 안전하니 그 뒤로 들어가세요. 가운데 가속 발판을 밟으면 다음 공까지 순식간이라 조심해야 해요."),
            ...zone("rush", "ko", "여기 공도 앞에서 오는데, 크기와 빠르기가 다 달라요. 안전한 줄이 따로 없으니 빈틈이 보일 때마다 그리로 옮겨 가야 해요."),
            ...zone("punchers", "ko", "양옆에서 펀치 여섯 개가 번갈아 튀어나와요. 저마다 박자가 일정하고, 뛰어넘을 수는 없어요. 대신 길 가운데까지만 나와요. 펀치가 없는 쪽으로 지그재그로 지나가면 거의 안 맞아요."),
            ...zone("discs", "ko", "큰 원판 셋이 한쪽씩 번갈아 놓여 있어요. 올라타면 빙 돌다가 바깥으로 튕겨 나가요. 나머지 절반은 늘 평평한 길이니 지그재그로 피해 가세요."),
            ...zone("slide", "ko", "비탈 셋이 한쪽, 반대쪽, 다시 처음 쪽으로 번갈아 흘러내려요. 비탈마다 높은 쪽에 미리 붙어서 들어가세요. 이미 미끄러지고 있다면 반대쪽으로 힘껏 끄세요. 가던 방향과 반대로 꺾을 때 더 세게 먹어요."),
            ...zone("wobble", "ko", "길이 파도처럼 출렁여요. 오르막에서는 느려지고 내리막에서는 앞으로 쏠리고, 좌우로도 흔들려요. 다른 구간보다 길이 좁으니 끝쪽 가속 발판이 나올 때까지 가운데를 지키세요."),
            ...zone("wind", "ko", "옆바람이 이쪽저쪽으로 바뀌어 불고, 앞쪽 절반과 뒤쪽 절반은 서로 반대로 불어요. 커다란 공 둘도 오가요. 공중에 떠 있을 때는 바람에 밀리지 않아서, 한 번 뛰면 0.5초쯤 숨을 돌릴 수 있어요."),
            ...zone("jelly", "ko", "젤리 띠가 넷 있어요. 밟으면 속도가 절반쯤으로 떨어져서 말랑이들이 여기서 뭉쳐요. 띠를 뛰어넘으면 안 걸려요. 느려진 무리 위로 커다란 공 둘이 지나다니니 오래 붙잡혀 있지 마세요."),
            { type: "h2", text: "리그가 오르면 달라지는 것" },
            { type: "p", text: "위 리그로 갈수록 길은 조금 좁아지고, 틈은 조금 길어지고, 구간마다 장애물이 하나쯤 늘어요. 구간이 나오는 차례는 어느 리그에서나 같으니, 이 표는 브론즈부터 다이아까지 그대로 쓸 수 있어요." },
            { type: "p", text: "발사대를 지나면 남은 말랑이들이 둥근 원판으로 날아가요. 거기서는 버티는 법이 또 달라서 [틸트다운에서 오래 버티는 법](/ko/journal/tiltdown-survival)에 따로 적었어요." },
        ],
    },
};

export default post;

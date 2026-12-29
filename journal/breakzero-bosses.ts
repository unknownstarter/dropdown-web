import type { PostFile, PostImage } from "../lib/post";

const cover = { src: "/journal/breakzero-bosses.jpg", width: 1200, height: 630 };

// The Encyclopedia of Korean Culture, article by article.
const EK = "https://encykorea.aks.ac.kr/Article/";
const THRONE_HALL = "https://khs.go.kr/newsBbz/selectNewsBbzView.do?newsItemId=155702306&sectionId=b_sec_1&mn=NS_01_02_01";

function first(yeomra: string, gamtu: string, imugi: string): PostImage[] {
    return [
        { src: "/journal/breakzero-yeomra.webp", width: 405, height: 620, alt: yeomra },
        { src: "/journal/breakzero-gamtu.webp", width: 405, height: 620, alt: gamtu },
        { src: "/journal/breakzero-imugi.webp", width: 405, height: 620, alt: imugi },
    ];
}

function pair(a: string, altA: string, b: string, altB: string): PostImage[] {
    return [
        { src: `/journal/breakzero-${a}.webp`, width: 616, height: 760, alt: altA },
        { src: `/journal/breakzero-${b}.webp`, width: 616, height: 760, alt: altB },
    ];
}

const post: PostFile = {
    date: "2026-12-30",
    order: 4,
    game: "breakzero",
    en: {
        title: "The old stories behind the bosses of BREAK ZERO",
        summary: "A golden pig who steals wives, a cap that makes you invisible, a snake who never quite became a dragon. Where the bosses come from, in Korea and elsewhere.",
        cover: { ...cover, alt: "Three bosses of BREAK ZERO: King Yeomra, the Nine-Tailed Fox and the Octopus Chief" },
        body: [
            { type: "p", text: "Every run of BREAK ZERO ends with a boss, and there are 26 of them, one for each place. Thirteen live in Korea. Koreans have usually met them before, in a bedtime story or on a palace ceiling. If you grew up somewhere else, here is who has been hitting you." },
            { type: "h2", text: "Thirteen from Korea" },
            { type: "h3", text: "King Yeomra, Gwanghwamun Square" },
            { type: "p", text: "Ten kings judge the dead, and Yeomra is the fifth of them and by far the best known. His name goes back to Yama in Sanskrit, and he came to Korea with Buddhism. He is said to have a mirror that shows what a person did in life. That is the big round plate behind his head." },
            { type: "h3", text: "Director Gamtu, Cheonggyecheon Stream" },
            { type: "p", text: "A gamtu is the black cap officials used to wear, and \"putting on a gamtu\" is still a way to say somebody got an important post. In the folk tale the cap belongs to a dokkaebi and makes you invisible. A man gets hold of one and goes stealing at the market, until a spark from somebody's pipe burns a hole in it. His wife patches the hole with red cloth. Before long people notice that things vanish wherever a red scrap floats by." },
            { type: "p", text: "Ours has the cap and an office job. His attack is called Request Denied." },
            { type: "h3", text: "Landlord Gold Pig, Gangnam Station" },
            { type: "p", text: "In an old novel about the scholar Choe Chiwon, one new magistrate after another loses his wife. The next man to take the post ties a silk thread to his wife's wrist. When she disappears he follows the thread into a crack in the rocks behind the town, and there sits a golden pig. In Gangnam the pig owns the building, and he has come for the rent." },
            { type: "figure", images: first(
                "King Yeomra in black robes with a round bronze mirror behind his head",
                "Director Gamtu in a pinstriped suit and a tall black cap with a blue flame on top",
                "The Imugi, a huge blue snake with a white belly, rearing up against a purple sky",
            ), caption: "King Yeomra, Director Gamtu and the Imugi." },
            { type: "h3", text: "Serpent Bride, Myeongdong" },
            { type: "p", text: "A scholar saves some magpies by killing the snake that was after them. That night he finds a lonely house, and the woman who lets him in turns out to be the snake's wife. She will let him live only if the bell behind the temple rings three times. It does, because the magpies fly into it. In some versions the birds are pheasants." },
            { type: "p", text: "Myeongdong is where Seoul goes for cosmetics, so this one fights with perfume." },
            { type: "h3", text: "Seven-Claw Dragon, Gyeongbokgung Palace" },
            { type: "p", text: "You can see the original. In the ceiling of the throne hall, Geunjeongjeon, two golden dragons play with a magic pearl among the clouds, and each foot has seven claws. In the game the pearl throws lightning." },
            { type: "h3", text: "Grim Reaper, Bukchon Hanok Village" },
            { type: "p", text: "The pale man in a black coat and a wide black hat is younger than he looks. A television drama made him look that way. In shaman rites the messenger from the underworld is dressed like a common soldier, and he is grumpy and a bit slow. We kept the hat, gave him a list of names and let him ride a black tiger." },
            { type: "h3", text: "Rockstar Dokkaebi, Hongdae" },
            { type: "p", text: "Dokkaebi are Korean goblins who love singing and wrestling and are easy to fool. In one tale they give an old man a magic club in exchange for the lump on his neck, because they think that is where his voice comes from. Hongdae is full of music at night, so it was clear who should live there." },
            { type: "p", text: "He has no horns, and that is on purpose. Many picture books draw them, some people say those came from the Japanese oni, and others disagree. We left them off." },
            { type: "figure", images: pair(
                "fox", "The Nine-Tailed Fox in a white and red hanbok with nine white tails spread behind her",
                "rockstar", "The Rockstar Dokkaebi in a black hat, playing a guitar with a blue flame at its head",
            ), caption: "The Nine-Tailed Fox and the Rockstar Dokkaebi." },
            { type: "h3", text: "Imugi, Han River" },
            { type: "p", text: "An imugi is a giant snake that wanted to be a dragon and didn't make it. Some say it can still get there after a thousand years. The one in the Han River has a move called Failed Ascension, so it is probably best not to bring it up." },
            { type: "h3", text: "Three-Legged Crow Queen, Seokchon Lake" },
            { type: "p", text: "Fifteen hundred years ago, painters in the kingdom of Goguryeo drew the sun on the walls of tombs and put a crow with three legs inside it." },
            { type: "h3", text: "Nine-Tailed Fox, Korean Folk Village" },
            { type: "p", text: "The fox who longs to become human does turn up in old books, but not often. Television is what made her famous. In most of the older tales she is simply dangerous, and that is the one you get." },
            { type: "h3", text: "Dragon King, Haeundae Beach" },
            { type: "p", text: "He rules the sea. Fishing villages hold rites for him, asking for safe trips and full nets. Nobody asked him to bring a tsunami to the beach." },
            { type: "h3", text: "Grandma Seolmundae, Jeju Island" },
            { type: "p", text: "A goddess so large that she carried the island in her skirt. The earth that spilled on the way became the 360 or so small volcanic hills Jeju is known for, and the last load became Hallasan, the mountain in the middle." },
            { type: "h3", text: "Bonghwang Phoenix, Incheon Airport" },
            { type: "p", text: "A bird that shows itself when all is well in the world. Two of them face each other on the seal of South Korea's president. The one at the airport is in a hurry, and its attack is called Emergency Takeoff." },
            { type: "h2", text: "Thirteen from elsewhere" },
            { type: "p", text: "Outside Korea we stayed with what each place is known for." },
            { type: "figure", images: pair(
                "octopus", "The Octopus Chief, a huge red octopus with a rope tied around its head",
                "tower", "The Iron Tower Queen, whose white dress opens onto a skirt of iron girders",
            ), caption: "The Octopus Chief in Dotonbori and the Iron Tower Queen in Paris." },
            {
                type: "table",
                head: ["Boss", "Where", "The story"],
                rows: [
                    ["Thunder God", "Tokyo", "Raijin makes thunder by beating a ring of drums"],
                    ["Octopus Chief", "Dotonbori", "Takoyaki, balls of batter with octopus inside, were first sold in Osaka in 1935"],
                    ["Yuki-onna", "Sapporo", "The snow woman, best known from Lafcadio Hearn's Kwaidan of 1904"],
                    ["Red Oni Chief", "Fukuoka", "Every February people throw roasted beans to chase oni away. He throws noodles, because tonkotsu ramen comes from here"],
                    ["Sphinx", "Giza", "The riddle belongs to another sphinx, the Greek one at Thebes"],
                    ["Iron Tower Queen", "Paris", "The Eiffel Tower is nicknamed the Iron Lady"],
                    ["Clock Tower Knight", "London", "Big Ben was first the name of the bell. The tower is officially the Elizabeth Tower"],
                    ["Amaru", "Machu Picchu", "A great serpent of the Andes, often with two heads, linked to water and rainbows"],
                    ["Ifrit", "Petra", "A powerful jinn of smoke and fire in Arab tales"],
                    ["Seven-Headed Naga", "Angkor Wat", "Stone snakes with seven heads line the road to the temple"],
                    ["Moai King", "Easter Island", "The red blocks some statues wear are thought to be hair tied in a topknot"],
                ],
            },
            { type: "p", text: "That leaves the Phantom Shogun at Osaka Castle and the Gorilla King in Times Square. Those two have no old tale to go with them." },
            { type: "h2", text: "Where we checked" },
            { type: "p", text: `For the Korean stories we used the Encyclopedia of Korean Culture, which is online and in Korean: [the cap](${EK}E0015528), [the golden pig](${EK}E0057190), [the magpies and the bell](${EK}E0011217), [the reaper](${EK}E0072772), [dokkaebi](${EK}E0015527), [dragons and imugi](${EK}E0039355) and [Seolmundae](${EK}E0028698). The palace dragons are described by the [Korea Heritage Service](${THRONE_HALL}). Folk tales come in many versions, so the one you know may go differently.` },
            { type: "p", text: "If you would rather know how to beat them, start with [the magic evolutions](/journal/breakzero-evolutions)." },
        ],
    },
    ko: {
        title: "브레이크 제로 보스에 얽힌 옛이야기",
        summary: "아내를 훔쳐 가는 금돼지, 쓰면 안 보이는 감투, 끝내 용이 되지 못한 뱀. 브레이크 제로의 보스들이 어디서 왔는지 나라 안과 밖으로 나눠 적었어요.",
        cover: { ...cover, alt: "브레이크 제로의 보스 셋. 염라대왕, 구미호, 문어 대장" },
        body: [
            { type: "p", text: "브레이크 제로는 한 판이 끝날 때마다 보스가 나와요. 지역마다 하나씩 모두 스물여섯이고, 그중 열셋은 우리나라에 있어요. 어디서 들어 본 이름이 많을 거예요. 원래 이야기를 알고 나면 보스들이 쓰는 기술 이름이 왜 그런지도 보여요." },
            { type: "h2", text: "우리나라의 보스 열셋" },
            { type: "h3", text: "광화문광장의 염라대왕" },
            { type: "p", text: "저승에서 죽은 사람을 심판하는 왕은 열이에요. 염라대왕은 그중 다섯째이고 가장 유명해요. 이름은 산스크리트 말 야마에서 왔고 불교와 함께 들어왔어요. 염라대왕 앞에는 살아 있을 때 한 일을 비추는 거울이 있다고 해요. 게임에서 머리 뒤에 달고 나오는 둥근 판이 그 거울이에요." },
            { type: "h3", text: "청계천의 감투 쓴 부장님" },
            { type: "p", text: "도깨비감투는 쓰면 모습이 안 보이는 모자예요. 옛이야기에서는 어떤 사람이 이걸 얻어 시장에서 물건을 훔치고 다녀요. 그러다 지나가던 사람의 담뱃불에 감투가 타서 구멍이 나고, 아내가 빨간 헝겊을 대어 기워 줘요. 그 뒤로 사람들은 빨간 헝겊 조각이 왔다 갔다 하면 물건이 없어진다는 걸 알아차려요." },
            { type: "p", text: "벼슬자리에 오르는 것을 두고도 감투를 쓴다고 하죠. 청계천의 부장님은 두 가지 뜻으로 다 감투를 썼어요. 기술 이름은 결재 반려예요." },
            { type: "h3", text: "강남역의 건물주 금돼지" },
            { type: "p", text: "고전소설 최고운전에는 새로 부임한 현령마다 아내가 사라지는 고을이 나와요. 다음 현령은 미리 아내의 손목에 명주실을 묶어 둬요. 아내가 사라지자 실을 따라 뒷산 바위틈으로 들어가 보니 거기에 금돼지가 있었어요. 강남역의 금돼지는 건물주예요. 임대료를 받으러 왔어요." },
            { type: "figure", images: first(
                "검은 옷을 입고 머리 뒤에 둥근 거울을 단 염라대왕",
                "줄무늬 양복에 푸른 불꽃이 달린 검은 감투를 쓴 부장님",
                "보라색 하늘 아래 몸을 세운 푸른 이무기",
            ), caption: "염라대왕, 감투 쓴 부장님, 이무기예요." },
            { type: "h3", text: "명동의 구렁이 각시" },
            { type: "p", text: "한 선비가 까치를 구하려고 뱀을 죽여요. 그날 밤 묵은 집의 여인은 알고 보니 그 뱀의 아내였어요. 절 뒤의 종이 세 번 울리면 살려 주겠다고 하는데, 정말로 종이 세 번 울려요. 까치들이 몸을 던져 울린 거예요. 까치 대신 꿩이 나오는 이야기도 있어요." },
            { type: "p", text: "명동은 화장품 가게가 많은 동네라, 이 각시는 독 향수로 싸워요." },
            { type: "h3", text: "경복궁의 칠조룡" },
            { type: "p", text: "이 보스는 직접 보러 갈 수 있어요. 근정전 천장 한가운데에 구름 사이로 여의주를 희롱하는 황룡 한 쌍이 있는데, 발톱을 세어 보면 일곱이에요. 게임에서는 여의주에서 벼락이 떨어져요." },
            { type: "h3", text: "북촌 한옥마을의 저승사자" },
            { type: "p", text: "검은 갓에 검은 두루마기, 하얀 얼굴. 우리가 아는 이 모습은 드라마 전설의 고향이 굳힌 거예요. 굿에 나오는 저승사자는 군졸 차림이고, 심술궂고 조금 어수룩해요. 게임에서는 익숙한 갓을 그대로 씌우고, 이름이 적힌 명부를 들려서 검은 호랑이에 태웠어요." },
            { type: "h3", text: "홍대의 도깨비 록스타" },
            { type: "p", text: "도깨비는 노래와 씨름을 좋아하고 잘 속아요. 혹부리 영감의 노래가 혹에서 나오는 줄 알고 보물 방망이와 혹을 바꾼 이야기가 유명하죠. 밤마다 음악이 들리는 홍대에 누가 살아야 하는지는 고민할 것도 없었어요." },
            { type: "p", text: "이 도깨비에게는 뿔이 없어요. 그림책에는 뿔 달린 도깨비가 많지만 그 뿔이 일본 오니와 섞인 것이라는 말도 있고 아니라는 말도 있어서, 우리는 빼고 그렸어요." },
            { type: "figure", images: pair(
                "fox", "하얀 저고리와 붉은 치마를 입고 꼬리 아홉을 펼친 구미호",
                "rockstar", "검은 갓을 쓰고 끝에 푸른 불꽃이 달린 기타를 치는 도깨비 록스타",
            ), caption: "구미호와 도깨비 록스타예요." },
            { type: "h3", text: "한강의 이무기" },
            { type: "p", text: "용이 되려다 못 된 큰 구렁이예요. 천 년을 묵으면 용이 되어 하늘에 오른다고도 해요. 한강의 이무기가 쓰는 기술 이름은 승천 실패예요. 앞에서 그 얘기는 꺼내지 않는 게 좋겠어요." },
            { type: "h3", text: "석촌호수의 삼족오 여왕" },
            { type: "p", text: "삼족오는 해 속에 산다는 세 발 까마귀예요. 천오백 년쯤 전 고구려 사람들이 무덤 벽에 해를 그리고 그 안에 그려 넣었어요." },
            { type: "h3", text: "한국민속촌의 구미호" },
            { type: "p", text: "사람이 되고 싶어 하는 구미호는 옛 소설에도 나오지만 드물어요. 지금 우리가 떠올리는 모습은 텔레비전이 만들었어요. 더 오래된 이야기 속의 여우는 대개 그냥 무서워요. 민속촌에 있는 쪽도 그렇고요." },
            { type: "h3", text: "해운대의 용왕" },
            { type: "p", text: "바다를 다스려요. 어촌에서는 물길이 무사하고 고기가 많이 잡히게 해 달라고 용왕에게 굿을 올려요. 해수욕장에 해일을 몰고 와 달라고 빈 사람은 없을 거예요." },
            { type: "h3", text: "제주의 설문대할망" },
            { type: "p", text: "치마에 흙을 담아 날라 제주도를 만든 여신이에요. 나르는 동안 치마폭에서 흘러나온 흙이 쌓여 360여 개의 오름이 되고, 마지막에 쏟아부은 흙이 한라산이 되었대요." },
            { type: "h3", text: "인천국제공항의 봉황" },
            { type: "p", text: "세상이 평안할 때 나타난다는 새예요. 우리나라 대통령 표장에도 두 마리가 마주 보고 있어요. 공항에 나타난 봉황은 마음이 급한지, 기술 이름이 긴급 이륙이에요." },
            { type: "h2", text: "다른 나라의 보스 열셋" },
            { type: "p", text: "나라 밖에서는 그 고장에서 이름난 것을 그대로 따랐어요." },
            { type: "figure", images: pair(
                "octopus", "머리에 굵은 밧줄을 두른 커다란 붉은 문어 대장",
                "tower", "하얀 드레스 자락이 철골로 이어진 철탑 여왕",
            ), caption: "도톤보리의 문어 대장과 에펠탑의 철탑 여왕이에요." },
            {
                type: "table",
                head: ["보스", "있는 곳", "얽힌 이야기"],
                rows: [
                    ["뇌신", "도쿄", "일본의 천둥 신 라이진은 북을 둘러메고 두드려 천둥을 쳐요"],
                    ["문어 대장", "도톤보리", "다코야키는 1935년에 오사카에서 처음 팔았다고 해요"],
                    ["설녀", "삿포로", "눈 내리는 밤에 나타나는 여인이에요. 고이즈미 야쿠모의 괴담(1904년)으로 널리 알려졌어요"],
                    ["붉은 오니 대장", "후쿠오카", "일본에서는 해마다 2월이면 볶은 콩을 던져 오니를 쫓아요. 이 대장은 면발을 던져요. 돈코쓰 라멘의 고장이거든요"],
                    ["스핑크스", "기자", "수수께끼를 낸 건 이집트가 아니라 그리스 테베의 스핑크스예요"],
                    ["철탑 여왕", "파리", "에펠탑의 별명이 철의 여인이에요"],
                    ["시계탑 흑기사", "런던", "빅벤은 원래 종의 별명이에요. 탑의 정식 이름은 엘리자베스 타워예요"],
                    ["아마루", "마추픽추", "안데스의 큰 뱀이에요. 흔히 머리가 둘이고 물과 무지개에 얽혀 있어요"],
                    ["이프리트", "페트라", "아랍 이야기에 나오는, 연기와 불로 된 힘센 정령이에요"],
                    ["일곱 머리 나가", "앙코르와트", "사원으로 들어가는 길 난간에 머리 일곱 달린 뱀이 새겨져 있어요"],
                    ["모아이 왕", "이스터섬", "몇몇 석상이 쓴 붉은 돌은 모자가 아니라 틀어 올린 머리로 보는 쪽이 많아요"],
                ],
            },
            { type: "p", text: "남은 둘은 오사카성의 망령 쇼군과 타임스 스퀘어의 고릴라 왕이에요. 이 둘에는 따로 전해지는 옛이야기가 없어요." },
            { type: "h2", text: "어디서 확인했나" },
            { type: "p", text: `우리나라 이야기는 한국민족문화대백과사전에서 확인했어요. [도깨비감투](${EK}E0015528), [최고운전](${EK}E0057190), [까치의 보은](${EK}E0011217), [저승사자](${EK}E0072772), [도깨비](${EK}E0015527), [용과 이무기](${EK}E0039355), [설문대할망](${EK}E0028698) 항목이에요. 근정전의 칠조룡은 [국가유산청](${THRONE_HALL})의 설명을 봤어요. 옛이야기는 고장마다 조금씩 달라서, 알고 계신 이야기와 다를 수 있어요.` },
            { type: "p", text: "이기는 법이 더 궁금하다면 [마법 진화 12가지](/ko/journal/breakzero-evolutions)부터 보세요." },
        ],
    },
};

export default post;

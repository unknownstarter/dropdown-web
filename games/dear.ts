import type { GameFile } from "../lib/game";

const game: GameFile = {
    order: 1,
    origin: "https://dear-island.vercel.app",
    langs: {
        ko: "",
        en: "/en",
        ja: "/ja",
        "zh-Hans": "/zh-hans",
        "zh-Hant": "/zh-hant",
    },
    card: {
        title: "Dear (Game)",
        desc: "Raise a baby fawn on a little island.",
        icon: "Sprout",
    },
    about: "A quiet game about raising a baby fawn that washed up on a small island after a storm. Rub the ground and it rains there, sprouts come up, and the fawn eats them and grows. Lanterns light up along the shore one by one until its mother's light is close. You buy it once: there are no ads, no extra purchases, no timers and no login, and it works offline.",
    footerLabel: "Dear",
    llms: {
        title: "Dear: Little Fawn Island",
        path: "/en",
        summary: "a quiet game about raising a baby fawn on a tiny island.",
    },
};

export default game;

import type { GameFile } from "../lib/game";

const game: GameFile = {
    order: 2,
    origin: "https://tiltdown.vercel.app",
    langs: {
        ko: "",
        en: "/en",
        ja: "/ja",
        "zh-Hans": "/zh",
        "zh-Hant": "/zh-tw",
    },
    card: {
        title: "TILTDOWN (Game)",
        desc: "100 jellies, one start line.",
        icon: "Gamepad2",
    },
    about: "A free party game for iPhone and Android. 100 jellies race down one obstacle course, bounce off bumpers and shove each other off narrow bridges until the last ones are left. A round takes about one minute and you play with one thumb. There are 12 courses, and one invite link opens a friends-only match for 2 to 12 players.",
    footerLabel: "TILTDOWN",
    llms: {
        title: "TILTDOWN",
        path: "/en",
        summary:
            "free party game for iPhone and Android. 100 jellies race down one obstacle course and shove each other off. Rounds take about one minute. Friends-only matches for 2 to 12 players with one invite link.",
    },
};

export default game;

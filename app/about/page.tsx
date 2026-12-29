import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Inline from "@/components/journal/Inline";
import { SITE } from "@/lib/games";

const INTRO = "Dropdown is a small independent company in Seoul, South Korea. We make mobile games and small apps, and we run them ourselves after they ship.";

export const metadata: Metadata = {
    title: "About | Dropdown",
    description: INTRO,
    alternates: { canonical: `${SITE}/about` },
};

const SECTIONS = [
    {
        id: "make",
        title: "What we make",
        text: [
            "[Dear](/game/dear/en) is a quiet game about raising a baby fawn on a small island. [TILTDOWN](/game/tiltdown/en) is a one-minute race for a hundred jellies. [BREAK ZERO](/game/breakzero/en) is an action game where a crack opens in the sky over Seoul and people who were on their way to work fight what comes out. They are on the App Store and Google Play, and the [games page](/games) has more on each.",
            "We also make apps. [milkyway](https://apps.apple.com/kr/app/id6741465148) keeps the thoughts a book leaves you with. [momo](https://fatemomo.xyz) reads your saju, the Korean reading based on your birth date and time, and listens to your love stories. [Vibe Semantic](https://www.vibesemantic.xyz/) is a data analysis agent, and [Growth Career](https://growthcareer.xyz) helps people from other countries work in Korea.",
        ],
    },
    {
        id: "journal",
        title: "Why there is a journal",
        text: [
            "How a course is put together, which item evolves which spell, why an island game has no timers: the answers are all in the games, but they are hard to see while you are playing. So we write them down in the [journal](/journal), in English and [Korean](/ko/journal).",
            "When a post gives a number, we took it from the game's own code or data on the day we wrote it. Updates change games, so a number in an older post may have moved since.",
        ],
    },
    {
        id: "contact",
        title: "Contact",
        text: [
            "Write to [hello@dropdown.xyz](mailto:hello@dropdown.xyz). Korean and English are both fine.",
            "If something broke in a game or an app, tell us which one, what phone you use, and what you were doing when it happened. A screenshot helps a lot. For questions about personal data, the [privacy policy](/privacy) says what we keep and how to have it removed.",
            "Our registered business name, number and address are at the bottom of every page.",
        ],
    },
];

export default function AboutPage() {
    return (
        <PageShell current="/about">
            <h1 className="mb-4 text-3xl font-semibold tracking-tight text-white">About Dropdown</h1>
            <p className="text-lg leading-relaxed text-white/70">{INTRO}</p>
            {SECTIONS.map(({ id, title, text }) => (
                <section key={id} id={id} className="scroll-mt-8 pt-14">
                    <h2 className="mb-4 text-[22px] font-semibold tracking-tight text-white">{title}</h2>
                    <div className="space-y-5 leading-[1.75] text-white/75">
                        {text.map((paragraph) => <p key={paragraph}><Inline text={paragraph} /></p>)}
                    </div>
                </section>
            ))}
        </PageShell>
    );
}

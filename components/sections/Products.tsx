import { games } from "@/lib/games";

// Always in the HTML, unlike the collapsed list above, so visitors and reviewers can read what each product is.
const apps = [
    {
        title: "milkyway",
        href: "https://apps.apple.com/kr/app/id6741465148",
        about: "A reading memo app for iPhone and Android. When a sentence in a book makes you stop, you write down the thought it left you with. Your books, memos and reading days build up into a record of your own, and you can read what other people wrote about the same book.",
    },
    {
        title: "momo",
        href: "https://fatemomo.xyz",
        about: "An AI friend that listens to your love stories and reads your saju, the traditional Korean reading based on your birth date and time, along with face reading. The web version lets you start a conversation without logging in.",
    },
    {
        title: "Vibe Semantic",
        href: "https://www.vibesemantic.xyz/",
        about: "A data analysis AI agent. It gives each project its own data mart and offers agents for different kinds of analysis.",
    },
    {
        title: "Growth Career",
        href: "https://growthcareer.xyz",
        about: "A career platform for internationals in Korea. It starts with Fan to Pro, a hands-on training program for the Korean entertainment industry, and gathers information on visas, jobs and daily life from official sources in one place.",
    },
];

export default function Products() {
    return (
        <section id="products" className="py-24 px-8 bg-[#121212]">
            <h2 className="text-2xl font-light text-white/90 mb-4">What we make</h2>
            <p className="text-sm leading-relaxed text-white/60 mb-12">
                Dropdown makes mobile games and apps in Seoul. Everything below is available today.
            </p>

            <h3 className="text-sm uppercase tracking-[0.2em] text-white/40 mb-6">Games</h3>
            <div className="space-y-10 mb-16">
                {games.map((game) => (
                    <Item key={game.name} title={game.llms.title} href={`/game/${game.name}${game.llms.path}`} about={game.about ?? game.llms.summary ?? game.card.desc} />
                ))}
            </div>

            <h3 className="text-sm uppercase tracking-[0.2em] text-white/40 mb-6">Apps and services</h3>
            <div className="space-y-10">
                {apps.map((app) => (
                    <Item key={app.title} {...app} />
                ))}
            </div>
        </section>
    );
}

function Item({ title, href, about }: { title: string; href: string; about: string }) {
    return (
        <article>
            <h4 className="text-base font-medium text-white mb-2">{title}</h4>
            <p className="text-sm leading-relaxed text-white/60 mb-2">{about}</p>
            <a href={href} className="text-sm text-white/80 underline underline-offset-4 hover:text-white">
                More about {title}
            </a>
        </article>
    );
}

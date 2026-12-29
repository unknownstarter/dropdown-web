import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { games, SITE } from "@/lib/games";
import { journalPath, posts } from "@/lib/journal";

const INTRO = "Our mobile games, made in Seoul. Each one is on the App Store and Google Play, and below it are the guides we wrote for it.";

export const metadata: Metadata = {
    title: "Games | Dropdown",
    description: INTRO,
    alternates: { canonical: `${SITE}/games` },
};

export default function GamesPage() {
    return (
        <PageShell current="/games">
            <h1 className="mb-3 text-3xl font-semibold tracking-tight text-white">Games</h1>
            <p className="mb-14 leading-relaxed text-white/60">{INTRO}</p>
            <div className="space-y-20">
                {games.map((game) => {
                    const guides = posts.filter((post) => post.game === game.name);
                    const cover = guides[0]?.en.cover;
                    return (
                        <article key={game.name} id={game.name} className="scroll-mt-8">
                            {cover && <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} unoptimized className="mb-6 h-auto w-full rounded-xl" />}
                            <h2 className="mb-3 text-[22px] font-semibold tracking-tight text-white">{game.llms.title}</h2>
                            <p className="mb-6 leading-relaxed text-white/75">{game.about ?? game.llms.summary ?? game.card.desc}</p>
                            <a
                                href={`/game/${game.name}${game.llms.path}`}
                                className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-105 active:scale-95"
                            >
                                Get {game.footerLabel}
                            </a>
                            {guides.length > 0 && (
                                <>
                                    <h3 className="mb-3 mt-8 text-sm text-white/50">Guides and stories</h3>
                                    <ul className="space-y-2.5">
                                        {guides.map((post) => (
                                            <li key={post.slug}>
                                                <Link href={journalPath("en", post.slug)} className="text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-white hover:decoration-white">
                                                    {post.en.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </>
                            )}
                        </article>
                    );
                })}
            </div>
        </PageShell>
    );
}

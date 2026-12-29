import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { gameOf, journalPath, journalUrl, posts } from "@/lib/journal";
import { SITE } from "@/lib/games";
import type { Post, PostLang } from "@/lib/post";
import PostBody from "./PostBody";
import PostList, { topicOf } from "./PostList";

const LABELS: Record<PostLang, { other: string; get: (name: string) => string; games: string; more: string }> = {
    en: { other: "한국어로 읽기", get: (name) => `Get ${name}`, games: "See our games", more: "More from the journal" },
    ko: { other: "Read in English", get: (name) => `${name} 받기`, games: "우리 게임 보기", more: "다른 글" },
};

function day(date: string, lang: PostLang): string {
    return new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-US", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
}

/** Posts about the same game first, then the rest in order. */
function related(post: Post): Post[] {
    const others = posts.filter((other) => other.slug !== post.slug);
    return [...others.filter((other) => other.game === post.game), ...others.filter((other) => other.game !== post.game)].slice(0, 2);
}

export default function Article({ post, lang }: { post: Post; lang: PostLang }) {
    const { title, summary, cover, body } = post[lang];
    const game = gameOf(post);
    const labels = LABELS[lang];
    const other = lang === "en" ? "ko" : "en";
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title,
        description: summary,
        image: SITE + cover.src,
        datePublished: post.date,
        inLanguage: lang,
        mainEntityOfPage: journalUrl(lang, post.slug),
        author: { "@type": "Organization", name: "Dropdown", url: SITE },
        publisher: { "@type": "Organization", name: "Dropdown", url: SITE, logo: `${SITE}/logo.png` },
    };

    return (
        <PageShell current="/journal" lang={lang}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
            <article>
                <header className="mb-10">
                    <p className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-white/50">
                        <span>{topicOf(post)}</span>
                        <time dateTime={post.date}>{day(post.date, lang)}</time>
                        <Link href={journalPath(other, post.slug)} hrefLang={other} lang={other} className="text-white/80 underline underline-offset-4 hover:text-white">
                            {labels.other}
                        </Link>
                    </p>
                    <h1 className="mb-4 text-balance text-[30px] font-semibold leading-tight tracking-tight text-white sm:text-4xl sm:leading-tight">{title}</h1>
                    <p className="text-pretty text-lg leading-relaxed text-white/60">{summary}</p>
                </header>
                <Image src={cover.src} width={cover.width} height={cover.height} alt={cover.alt} unoptimized priority className="mb-10 h-auto w-full rounded-xl" />
                <PostBody blocks={body} />
                <p className="mt-14">
                    <a
                        href={game ? `/game/${game.name}${game.langs[lang] ?? ""}` : "/games"}
                        className="inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-transform hover:scale-105 active:scale-95"
                    >
                        {game ? labels.get(game.footerLabel) : labels.games}
                    </a>
                </p>
            </article>
            <aside className="mt-20 border-t border-white/10 pt-10">
                <h2 className="mb-8 text-sm uppercase tracking-[0.2em] text-white/50">{labels.more}</h2>
                <PostList posts={related(post)} lang={lang} />
            </aside>
        </PageShell>
    );
}
